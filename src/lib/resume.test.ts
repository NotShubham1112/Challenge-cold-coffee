import { describe, expect, it } from 'vitest'
import { buildResumeDraft } from './resume'
import type { GithubAnalysis } from './github'

const analysis: GithubAnalysis = {
  profile: {
    login: 'sample-owner', name: 'Sample Owner', avatar_url: '', html_url: 'https://github.com/sample-owner',
    bio: 'Developer exploring web projects.', location: null, company: null, blog: null,
    public_repos: 2, followers: 0, following: 0, created_at: '2020-01-01T00:00:00Z',
  },
  repositories: [
    {
      id: 1, name: 'tiny-dashboard', full_name: 'sample-owner/tiny-dashboard',
      html_url: 'https://github.com/sample-owner/tiny-dashboard', description: 'A dashboard prototype.',
      language: 'TypeScript', topics: ['react'], stargazers_count: 0, forks_count: 0, fork: false,
      archived: false, updated_at: '2026-01-01T00:00:00Z', homepage: null,
      languages_url: 'https://api.github.com/repos/sample-owner/tiny-dashboard/languages',
      languages: { TypeScript: 600, CSS: 100 }, readmeText: 'A prototype using React.', enrichment: 'complete',
    },
    {
      id: 2, name: 'unselected-lab', full_name: 'sample-owner/unselected-lab',
      html_url: 'https://github.com/sample-owner/unselected-lab', description: 'Not selected.',
      language: 'Python', topics: [], stargazers_count: 0, forks_count: 0, fork: false,
      archived: false, updated_at: '2025-01-01T00:00:00Z', homepage: null,
      languages_url: 'https://api.github.com/repos/sample-owner/unselected-lab/languages',
      languages: { Python: 500 }, readmeText: '', enrichment: 'partial',
    },
  ],
  skills: [
    { name: 'TypeScript', sources: ['3 repositories · language data'], repoCount: 1, score: 2 },
    { name: 'React', sources: ['GitHub topic · tiny-dashboard'], repoCount: 1, score: 1 },
    { name: 'Python', sources: ['1 repository · language data'], repoCount: 1, score: 1 },
  ],
  languageTotals: { TypeScript: 600, CSS: 100, Python: 500 }, enrichedCount: 2,
  readmeFailures: 0, rateLimitReset: null,
}

describe('local resume draft', () => {
  it('includes only repositories explicitly selected for the draft', () => {
    const draft = buildResumeDraft(analysis, 'Frontend Developer', ['tiny-dashboard'])
    expect(draft.projects.map((project) => project.repoName)).toEqual(['tiny-dashboard'])
    expect(draft.summary).toContain('tiny-dashboard')
    expect(draft.summary).not.toContain('GitHub profile bio')
    expect(draft.summary).not.toContain('Developer exploring web projects.')
    expect(draft.summary).not.toContain('unselected-lab')
  })

  it('uses repository metadata as literal evidence rather than inventing achievements', () => {
    const draft = buildResumeDraft(analysis, 'Frontend Developer', ['tiny-dashboard'])
    expect(draft.projects[0].description).toBe('A dashboard prototype.')
    expect(draft.projects[0].bullets).toContain('Technologies detected in GitHub language data: TypeScript, CSS.')
    expect(draft.projects[0].bullets).not.toContain(draft.projects[0].description)
    expect(draft.projects[0].bullets.some((bullet) => /\b\d+%\b|increased|reduced|improved|led a team/i.test(bullet))).toBe(false)
    expect(draft.projects[0].bullets.some((bullet) => bullet.includes('GitHub star'))).toBe(false)
    expect(draft.projects[0].bullets).not.toContain('A dashboard prototype.')
  })

  it('does not add job-description keywords that lack repository evidence', () => {
    const draft = buildResumeDraft(analysis, 'Frontend Developer', ['tiny-dashboard'], [], 'Kubernetes Rust infrastructure')
    expect(draft.skills).toEqual(expect.arrayContaining(['TypeScript', 'React']))
    expect(draft.skills).not.toContain('Kubernetes')
    expect(draft.skills).not.toContain('Rust')
  })

  it('keeps user-entered facts separate and unmodified', () => {
    const fact = {
      id: 'fact-1', kind: 'experience' as const, title: 'Intern', organization: 'Example Co.',
      dates: 'Summer 2024', location: '', bullets: ['Maintained internal docs.'],
    }
    const draft = buildResumeDraft(analysis, 'Software Engineer', [], [fact])
    expect(draft.projects).toHaveLength(0)
    expect(draft.facts).toEqual([fact])
  })
})
