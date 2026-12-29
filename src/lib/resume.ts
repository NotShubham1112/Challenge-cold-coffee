import type { GithubAnalysis, GitHubRepository, SkillEvidence } from './github'

export type ResumeTemplate = 'classic' | 'modern' | 'technical'
export type ResumeSection = 'summary' | 'skills' | 'projects' | 'experience' | 'education' | 'certifications'
export type FactKind = 'experience' | 'education' | 'certification'

export type UserFact = {
  id: string
  kind: FactKind
  title: string
  organization: string
  dates: string
  location: string
  bullets: string[]
}

export type ProjectDraft = {
  id: string
  repoName: string
  url: string
  description: string
  language: string
  bullets: string[]
  evidenceLabel: string
}

export type ResumeDraft = {
  headline: string
  summary: string
  skills: string[]
  projects: ProjectDraft[]
  facts: UserFact[]
}

export type WorkspaceData = {
  template: ResumeTemplate
  draft: ResumeDraft
  targetRole: string
  customRole: string
  jobDescription: string
  selectedRepoNames: string[]
  visibleSections: Record<ResumeSection, boolean>
  repositoryFilter: string
  repositoryLanguage: string
  repositorySort: 'updated' | 'stars' | 'name'
  showForks: boolean
}

export const ROLE_OPTIONS = [
  'Software Engineer', 'Frontend Developer', 'Backend Developer', 'Full-stack Developer',
  'Mobile Developer', 'AI / Machine Learning Engineer', 'Data Scientist', 'DevOps Engineer',
  'Open-source Developer', 'Other / custom role',
]

export const DEFAULT_VISIBLE_SECTIONS: Record<ResumeSection, boolean> = {
  summary: true, skills: true, projects: true, experience: true, education: true, certifications: true,
}

export function makeId(): string {
  return globalThis.crypto?.randomUUID?.() ?? `id-${Date.now()}-${Math.random().toString(36).slice(2)}`
}

export function displayDate(value: string | null | undefined): string {
  if (!value) return ''
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? value : new Intl.DateTimeFormat('en', { month: 'short', year: 'numeric' }).format(date)
}

function repoResumeBullets(repo: GitHubRepository): string[] {
  const bullets: string[] = []
  if (repo.description?.trim()) bullets.push(repo.description.trim())
  const languages = Object.entries(repo.languages).sort((a, b) => b[1] - a[1]).map(([name]) => name).slice(0, 4)
  if (languages.length > 0) bullets.push(`GitHub language data: ${languages.join(', ')}.`)
  if (repo.topics.length > 0) bullets.push(`GitHub topics: ${repo.topics.slice(0, 5).join(', ')}.`)
  if (repo.stargazers_count > 0) bullets.push(`Public repository with ${repo.stargazers_count} GitHub star${repo.stargazers_count === 1 ? '' : 's'} at time of analysis.`)
  if (bullets.length === 0) bullets.push(`Public GitHub repository${repo.language ? ` primarily written in ${repo.language}` : ''}.`)
  return bullets
}

export function buildResumeDraft(
  analysis: GithubAnalysis,
  role: string,
  selectedRepoNames: string[],
  userFacts: UserFact[] = [],
  jobDescription = '',
): ResumeDraft {
  const featured = analysis.repositories.filter((repo) => selectedRepoNames.includes(repo.name))
  const jobKeywords = jobDescription.toLowerCase()
  const selectedSkills = analysis.skills
    .slice()
    .sort((a, b) => {
      const aMatch = jobKeywords && jobKeywords.includes(a.name.toLowerCase()) ? 1 : 0
      const bMatch = jobKeywords && jobKeywords.includes(b.name.toLowerCase()) ? 1 : 0
      return bMatch - aMatch || b.score - a.score
    })
    .slice(0, 12)
    .map((skill) => skill.name)
  const readableRole = role.trim() || 'Software Engineer'
  const sources = selectedSkills.slice(0, 5)
  const bio = analysis.profile.bio?.trim()
  const profileLine = bio ? `GitHub profile bio: “${bio}”` : ''
  const repoLine = featured.length
    ? `Selected public repositories: ${featured.slice(0, 3).map((repo) => repo.name).join(', ')}${featured.length > 3 ? `, and ${featured.length - 3} more` : ''}.`
    : 'Select the public projects you want a recruiter to see.'
  const skillsLine = sources.length ? `GitHub evidence includes ${sources.join(', ')}.` : 'Add skills you can verify from your work.'

  return {
    headline: readableRole,
    summary: [
      `Candidate for ${readableRole}, with a portfolio of public GitHub work.`,
      profileLine,
      skillsLine,
      repoLine,
    ].filter(Boolean).join(' '),
    skills: selectedSkills,
    projects: featured.map((repo) => ({
      id: makeId(),
      repoName: repo.name,
      url: repo.html_url,
      description: repo.description ?? '',
      language: repo.language ?? '',
      bullets: repoResumeBullets(repo),
      evidenceLabel: 'GitHub evidence',
    })),
    facts: userFacts.map((fact) => ({ ...fact, bullets: [...fact.bullets] })),
  }
}

export function skillEvidenceByName(skills: SkillEvidence[], name: string): SkillEvidence | undefined {
  return skills.find((skill) => skill.name.toLowerCase() === name.toLowerCase())
}

export function workspaceStorageKey(username: string): string {
  return `cold-coffee:workspace:${username.trim().toLowerCase()}`
}

export function loadWorkspace(username: string): Partial<WorkspaceData> | null {
  try {
    const saved = localStorage.getItem(workspaceStorageKey(username))
    if (!saved) return null
    const parsed = JSON.parse(saved) as Partial<WorkspaceData>
    if (!parsed || typeof parsed !== 'object') return null
    return parsed
  } catch {
    return null
  }
}

export function saveWorkspace(username: string, data: WorkspaceData): boolean {
  try {
    localStorage.setItem(workspaceStorageKey(username), JSON.stringify(data))
    return true
  } catch {
    return false
  }
}
