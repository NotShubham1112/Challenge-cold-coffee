export type GitHubProfile = {
  login: string
  name: string | null
  avatar_url: string
  html_url: string
  bio: string | null
  location: string | null
  company: string | null
  blog: string | null
  public_repos: number
  followers: number
  following: number
  created_at: string
}

export type GitHubRepository = {
  id: number
  name: string
  full_name: string
  html_url: string
  description: string | null
  language: string | null
  topics: string[]
  stargazers_count: number
  forks_count: number
  fork: boolean
  archived: boolean
  updated_at: string
  homepage: string | null
  languages_url: string
  languages: Record<string, number>
  readmeText: string
  enrichment: 'complete' | 'partial' | 'unavailable'
}

export type SkillEvidence = {
  name: string
  sources: string[]
  repoCount: number
  score: number
}

export type GithubAnalysis = {
  profile: GitHubProfile
  repositories: GitHubRepository[]
  skills: SkillEvidence[]
  languageTotals: Record<string, number>
  enrichedCount: number
  readmeFailures: number
  rateLimitReset: string | null
}

export class GitHubApiError extends Error {
  status: number
  rateLimitReset: string | null

  constructor(message: string, status: number, rateLimitReset: string | null = null) {
    super(message)
    this.name = 'GitHubApiError'
    this.status = status
    this.rateLimitReset = rateLimitReset
  }
}

const API = 'https://api.github.com'
const ACCEPT = 'application/vnd.github+json'

export function isValidGithubUsername(value: string): boolean {
  const username = value.trim()
  return username.length > 0
    && username.length <= 39
    && /^[A-Za-z0-9-]+$/.test(username)
    && !username.startsWith('-')
    && !username.endsWith('-')
    && !username.includes('--')
}

export function normalizeUsername(value: string): string {
  return value.trim()
}

async function readApiJson<T>(url: string, signal?: AbortSignal): Promise<T> {
  let response: Response
  try {
    response = await fetch(url, {
      headers: { Accept: ACCEPT, 'X-GitHub-Api-Version': '2022-11-28' },
      signal,
    })
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') throw error
    throw new GitHubApiError('GitHub could not be reached. Check your connection and try again.', 0)
  }

  if (!response.ok) {
    const remaining = response.headers.get('x-ratelimit-remaining')
    const resetValue = response.headers.get('x-ratelimit-reset')
    const isLimit = response.status === 429 || (response.status === 403 && remaining === '0')
    const reset = resetValue ? new Date(Number(resetValue) * 1000).toISOString() : null
    if (isLimit) {
      throw new GitHubApiError('GitHub’s public API rate limit has been reached.', 429, reset)
    }
    if (response.status === 404) {
      throw new GitHubApiError('That public GitHub user was not found.', 404)
    }
    if (response.status === 403) {
      throw new GitHubApiError('GitHub declined this request. Try again shortly or after signing in to GitHub in a future version.', 403, reset)
    }
    throw new GitHubApiError(`GitHub returned an error (${response.status}). Please try again.`, response.status)
  }
  return response.json() as Promise<T>
}

function decodeReadmeContent(body: unknown): string {
  if (typeof body === 'string') {
    try {
      const parsed = JSON.parse(body) as { content?: string; encoding?: string }
      if (parsed.content && parsed.encoding === 'base64') {
        const binary = atob(parsed.content.replace(/\s/g, ''))
        const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0))
        return new TextDecoder().decode(bytes)
      }
      return body
    } catch {
      return body
    }
  }
  if (body && typeof body === 'object' && 'content' in body) {
    const data = body as { content?: string; encoding?: string }
    if (data.content && data.encoding === 'base64') {
      const binary = atob(data.content.replace(/\s/g, ''))
      return new TextDecoder().decode(Uint8Array.from(binary, (char) => char.charCodeAt(0)))
    }
  }
  return ''
}

function cleanReadme(source: string): string {
  return source
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`]*`/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]*>/g, ' ')
    .replace(/^\s{0,3}#{1,6}\s*/gm, '')
    .replace(/[*_~>#|]/g, ' ')
    .replace(/\r/g, '')
    .replace(/\n{3,}/g, '\n\n')
    .replace(/[ \t]{2,}/g, ' ')
    .trim()
    .slice(0, 7000)
}

async function fetchReadme(owner: string, repo: string): Promise<string> {
  const response = await fetch(`${API}/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/readme`, {
    headers: { Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' },
  })
  if (!response.ok) {
    if (response.status === 403 && response.headers.get('x-ratelimit-remaining') === '0') {
      const resetValue = response.headers.get('x-ratelimit-reset')
      throw new GitHubApiError('GitHub’s public API rate limit has been reached.', 429, resetValue ? new Date(Number(resetValue) * 1000).toISOString() : null)
    }
    return ''
  }
  return cleanReadme(decodeReadmeContent(await response.json()))
}

async function fetchTopics(owner: string, repo: string, signal?: AbortSignal): Promise<string[]> {
  const response = await readApiJson<{ names?: string[] }>(
    `${API}/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/topics`, signal,
  )
  return response.names ?? []
}

const TOPICS_TO_LABEL: Record<string, string> = {
  'machine-learning': 'Machine Learning', 'deep-learning': 'Deep Learning', 'computer-vision': 'Computer Vision',
  'natural-language-processing': 'Natural Language Processing', 'data-science': 'Data Science',
  'web-development': 'Web Development', 'full-stack': 'Full Stack Development', 'fullstack': 'Full Stack Development',
  'frontend': 'Frontend Development', 'backend': 'Backend Development', 'open-source': 'Open Source',
  'rest-api': 'REST APIs', 'api': 'API Development', 'cli': 'CLI Development', 'mobile-app': 'Mobile Development',
  'devops': 'DevOps', 'cloud': 'Cloud', 'database': 'Database Design', 'game-development': 'Game Development',
  'data-visualization': 'Data Visualization', 'automation': 'Automation', 'chatbot': 'Conversational AI',
  'llm': 'Large Language Models', 'generative-ai': 'Generative AI',
}

const TECHNOLOGY_TERMS = [
  ['Next.js', /\bnext(?:\.js|js)\b/i], ['React', /\breact\b/i], ['Vue.js', /\bvue(?:\.js)?\b/i],
  ['Angular', /\bangular\b/i], ['Svelte', /\bsvelte\b/i], ['Node.js', /\bnode(?:\.js|js)\b/i],
  ['Express', /\bexpress(?:\.js)?\b/i], ['Vite', /\bvite\b/i], ['Tailwind CSS', /\btailwind(?:\s+css)?\b/i],
  ['FastAPI', /\bfastapi\b/i], ['Flask', /\bflask\b/i], ['Django', /\bdjango\b/i], ['Spring Boot', /\bspring\s+boot\b/i],
  ['.NET', /(?:^|\W)\.net(?:\W|$)/i], ['TensorFlow', /\btensorflow\b/i], ['PyTorch', /\bpytorch\b/i],
  ['scikit-learn', /\bscikit[- ]learn\b/i], ['pandas', /\bpandas\b/i], ['NumPy', /\bnumpy\b/i],
  ['Hugging Face', /\bhugging\s*face\b/i], ['Docker', /\bdocker\b/i], ['Kubernetes', /\bkubernetes\b/i],
  ['PostgreSQL', /\bpostgres(?:ql)?\b/i], ['MongoDB', /\bmongodb\b/i], ['MySQL', /\bmysql\b/i],
  ['Redis', /\bredis\b/i], ['GraphQL', /\bgraphql\b/i], ['REST APIs', /\brest(?:ful)?\s+api(?:s)?\b/i],
  ['Git', /\bgit\b/i], ['GitHub Actions', /\bgithub\s+actions\b/i], ['AWS', /\baws\b|amazon web services/i],
  ['Google Cloud', /\bgoogle cloud\b|\bgcp\b/i], ['Azure', /\bmicrosoft azure\b|\bazure\b/i],
  ['JavaScript', /\bjavascript\b|\bjs\b/i], ['TypeScript', /\btypescript\b|\bts\b/i],
  ['Python', /\bpython\b/i], ['Java', /\bjava\b/i], ['C++', /\bc\+\+\b/i], ['C#', /\bc#\b/i],
  ['Go', /\bgolang\b|\bgo\s+(?:language|module)\b/i], ['Rust', /\brust\b/i], ['Ruby', /\bruby\b/i],
  ['PHP', /\bphp\b/i], ['Kotlin', /\bkotlin\b/i], ['Swift', /\bswift\b/i], ['SQL', /\bsql\b/i],
  ['HTML', /\bhtml5?\b/i], ['CSS', /\bcss3?\b/i],
] as const

function buildSkillEvidence(repositories: GitHubRepository[], languageTotals: Record<string, number>): SkillEvidence[] {
  const evidence = new Map<string, { repos: Set<string>; sources: Set<string>; score: number }>()
  const add = (name: string, repoName: string, source: string, score: number) => {
    const entry = evidence.get(name) ?? { repos: new Set<string>(), sources: new Set<string>(), score: 0 }
    entry.repos.add(repoName)
    entry.sources.add(source)
    entry.score += score
    evidence.set(name, entry)
  }

  for (const [language, bytes] of Object.entries(languageTotals)) {
    const usedBy = repositories.filter((repo) => (repo.languages[language] ?? 0) > 0 || repo.language === language)
    const frequency = usedBy.length
    add(language, usedBy[0]?.name ?? language, `${frequency} repository${frequency === 1 ? '' : 'ies'} · language data`, Math.min(6, frequency) + Math.log2(bytes + 1) / 5)
    for (const repo of usedBy.slice(1)) add(language, repo.name, `${frequency} repositories · language data`, 0)
  }

  for (const repo of repositories) {
    const text = `${repo.name} ${repo.description ?? ''} ${repo.topics.join(' ')} ${repo.readmeText}`
    for (const [name, pattern] of TECHNOLOGY_TERMS) {
      if (pattern.test(text)) add(name, repo.name, repo.readmeText && pattern.test(repo.readmeText) ? `README or metadata · ${repo.name}` : `repository metadata · ${repo.name}`, 0.8)
    }
    for (const topic of repo.topics) {
      const skill = TOPICS_TO_LABEL[topic.toLowerCase()] ?? topic.split(/[-_]/).map((word) => word[0]?.toUpperCase() + word.slice(1)).join(' ')
      if (skill && skill.length < 36) add(skill, repo.name, `GitHub topic · ${repo.name}`, 1.1)
    }
  }

  return [...evidence.entries()]
    .map(([name, item]) => ({ name, sources: [...item.sources].slice(0, 3), repoCount: item.repos.size, score: item.score }))
    .sort((a, b) => b.score - a.score || a.name.localeCompare(b.name))
}

async function mapConcurrent<T>(items: T[], concurrency: number, work: (item: T) => Promise<void>): Promise<void> {
  let next = 0
  await Promise.all(Array.from({ length: Math.min(concurrency, items.length) }, async () => {
    while (next < items.length) {
      const index = next++
      await work(items[index])
    }
  }))
}

export async function analyzeGithubProfile(
  username: string,
  signal?: AbortSignal,
  onProgress?: (status: string) => void,
): Promise<GithubAnalysis> {
  const safeUsername = normalizeUsername(username)
  if (!isValidGithubUsername(safeUsername)) throw new GitHubApiError('Enter a valid GitHub username (up to 39 letters, numbers or single hyphens).', 400)

  onProgress?.('Loading public profile and repository list…')
  const [profile, repositoryRows] = await Promise.all([
    readApiJson<GitHubProfile>(`${API}/users/${encodeURIComponent(safeUsername)}`, signal),
    readApiJson<Array<Omit<GitHubRepository, 'languages' | 'readmeText' | 'enrichment'>>>(
      `${API}/users/${encodeURIComponent(safeUsername)}/repos?type=owner&sort=updated&direction=desc&per_page=100`, signal,
    ),
  ])

  const repositories: GitHubRepository[] = repositoryRows.map((repo) => ({
    ...repo,
    topics: repo.topics ?? [],
    languages: repo.language ? { [repo.language]: 1 } : {},
    readmeText: '',
    enrichment: 'unavailable',
  }))

  let rateLimitReset: string | null = null
  let readmeFailures = 0
  const toEnrich = [...repositories]
    .filter((repo) => !repo.archived && !repo.fork)
    .sort((a, b) => b.stargazers_count - a.stargazers_count || Date.parse(b.updated_at) - Date.parse(a.updated_at))
    .slice(0, 12)
  onProgress?.(`Analyzing public evidence from ${repositories.length} repositories…`)
  const primaryLanguages = new Set(repositories.map((repo) => repo.language).filter((value): value is string => Boolean(value)))
  const languagesOnly = [...repositories.filter((repo) => !repo.archived && !repo.fork && repo.languages_url).slice(0, 16)]
  const details = new Map<number, { languages?: Record<string, number>; readme?: string; topics?: string[]; attemptedReadme: boolean }>()
  const tasks = [...new Set([...toEnrich.map((repo) => repo.id), ...languagesOnly.map((repo) => repo.id)])]
    .map((id) => repositories.find((repo) => repo.id === id)!)
  let stoppedForLimit = false

  await mapConcurrent(tasks, 4, async (repo) => {
    if (stoppedForLimit) return
    const detail: { languages?: Record<string, number>; readme?: string; topics?: string[]; attemptedReadme: boolean } = { attemptedReadme: false }
    const needsReadme = toEnrich.some((candidate) => candidate.id === repo.id)
    const needsTopics = needsReadme
    const needsLanguages = languagesOnly.some((candidate) => candidate.id === repo.id)
    const attempts: Promise<void>[] = []
    if (needsLanguages) attempts.push(readApiJson<Record<string, number>>(repo.languages_url).then((result) => { detail.languages = result }).catch((error: unknown) => {
      if (error instanceof GitHubApiError && error.status === 429) { rateLimitReset = error.rateLimitReset; stoppedForLimit = true }
    }))
    if (needsReadme) attempts.push(fetchReadme(profile.login, repo.name).then((result) => { detail.readme = result; detail.attemptedReadme = true }).catch((error: unknown) => {
      detail.attemptedReadme = true
      readmeFailures += 1
      if (error instanceof GitHubApiError && error.status === 429) { rateLimitReset = error.rateLimitReset; stoppedForLimit = true }
    }))
    if (needsTopics) attempts.push(fetchTopics(profile.login, repo.name, signal).then((result) => { detail.topics = result }).catch((error: unknown) => {
      if (error instanceof GitHubApiError && error.status === 429) { rateLimitReset = error.rateLimitReset; stoppedForLimit = true }
    }))
    await Promise.all(attempts)
    details.set(repo.id, detail)
  })

  for (const repo of repositories) {
    const detail = details.get(repo.id)
    if (!detail) continue
    if (detail.languages) repo.languages = detail.languages
    else if (repo.language && primaryLanguages.has(repo.language)) repo.languages = { [repo.language]: 1 }
    if (detail.readme) repo.readmeText = detail.readme
    if (detail.topics) repo.topics = detail.topics
    repo.enrichment = detail.readme && detail.languages ? 'complete' : detail.readme || detail.languages ? 'partial' : 'unavailable'
  }

  onProgress?.('Finishing the evidence summary…')
  const languageTotals: Record<string, number> = {}
  for (const repo of repositories) {
    for (const [language, bytes] of Object.entries(repo.languages)) {
      languageTotals[language] = (languageTotals[language] ?? 0) + bytes
    }
  }

  return {
    profile,
    repositories,
    skills: buildSkillEvidence(repositories, languageTotals),
    languageTotals,
    enrichedCount: [...details.values()].filter((item) => item.languages || item.readme).length,
    readmeFailures,
    rateLimitReset,
  }
}

export function formatLanguageShare(language: string, totals: Record<string, number>): number {
  const sum = Object.values(totals).reduce((total, value) => total + value, 0)
  return sum > 0 ? Math.round((totals[language] ?? 0) / sum * 100) : 0
}
