import { useMemo, useState } from 'react'
import { ArrowDownUp, Check, ChevronDown, ChevronUp, Code2, ExternalLink, GitFork, Search, Sparkles, Star } from 'lucide-react'
import type { GithubAnalysis, GitHubRepository } from '../lib/github'
import { TechLogo } from './TechLogo'

export type RepoFilters = {
  search: string
  language: string
  sort: 'updated' | 'stars' | 'name'
  showForks: boolean
}

type Props = {
  analysis: GithubAnalysis
  selected: string[]
  filters: RepoFilters
  onSelectedChange: (selected: string[]) => void
  onFiltersChange: (filters: RepoFilters) => void
}

function formatUpdated(date: string): string {
  const time = new Date(date).getTime()
  if (!Number.isFinite(time)) return 'Date unavailable'
  return `Updated ${new Intl.DateTimeFormat('en', { month: 'short', year: 'numeric' }).format(time)}`
}

function matchingRepositories(repositories: GitHubRepository[], filters: RepoFilters): GitHubRepository[] {
  const needle = filters.search.trim().toLowerCase()
  return repositories
    .filter((repo) => filters.showForks || !repo.fork)
    .filter((repo) => !filters.language || repo.language === filters.language)
    .filter((repo) => !needle || [repo.name, repo.description, repo.language, ...repo.topics, repo.readmeText]
      .some((value) => value?.toLowerCase().includes(needle)))
    .sort((a, b) => {
      if (filters.sort === 'stars') return b.stargazers_count - a.stargazers_count || a.name.localeCompare(b.name)
      if (filters.sort === 'name') return a.name.localeCompare(b.name)
      return Date.parse(b.updated_at) - Date.parse(a.updated_at)
    })
}

export default function RepoExplorer({ analysis, selected, filters, onSelectedChange, onFiltersChange }: Props) {
  const [expanded, setExpanded] = useState<number | null>(null)
  const languages = useMemo(() => [...new Set(analysis.repositories.map((repo) => repo.language).filter((value): value is string => Boolean(value)))].sort(), [analysis.repositories])
  const filtered = useMemo(() => matchingRepositories(analysis.repositories, filters), [analysis.repositories, filters])

  const toggleSelected = (name: string) => {
    onSelectedChange(selected.includes(name) ? selected.filter((item) => item !== name) : [...selected, name])
  }

  const update = (patch: Partial<RepoFilters>) => onFiltersChange({ ...filters, ...patch })

  return (
    <section className="repo-explorer" aria-labelledby="repo-heading">
      <div className="section-heading-row">
        <div>
          <p className="eyebrow">PUBLIC REPOSITORIES</p>
          <h2 id="repo-heading">Choose the work worth seeing.</h2>
          <p className="section-intro">Descriptions, languages, topics and README text are used as evidence. Select the projects you want in your draft.</p>
        </div>
        <div className="selection-count" aria-live="polite"><span className="selection-dot" />{selected.length} selected</div>
      </div>

      <div className="repo-filters" role="search" aria-label="Filter repositories">
        <label className="repo-search">
          <Search size={16} aria-hidden="true" />
          <span className="sr-only">Search repositories and README text</span>
          <input value={filters.search} onChange={(event) => update({ search: event.target.value })} placeholder="Search projects, topics or README text" />
          {filters.search && <button className="text-button clear-search" type="button" onClick={() => update({ search: '' })}>Clear</button>}
        </label>
        <label className="filter-select-label">
          <span className="sr-only">Filter by primary language</span>
          <select value={filters.language} onChange={(event) => update({ language: event.target.value })}>
            <option value="">All languages</option>
            {languages.map((language) => <option value={language} key={language}>{language}</option>)}
          </select>
        </label>
        <label className="filter-select-label sort-select">
          <ArrowDownUp size={14} aria-hidden="true" />
          <span className="sr-only">Sort repositories</span>
          <select value={filters.sort} onChange={(event) => update({ sort: event.target.value as RepoFilters['sort'] })}>
            <option value="updated">Recently updated</option>
            <option value="stars">Most stars</option>
            <option value="name">Name A–Z</option>
          </select>
        </label>
        <label className="fork-toggle">
          <input type="checkbox" checked={filters.showForks} onChange={(event) => update({ showForks: event.target.checked })} />
          Include forks
        </label>
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state compact-empty">
          <Search size={20} aria-hidden="true" />
          <h3>{analysis.repositories.length === 0 ? 'No public repositories found' : 'No projects match those filters'}</h3>
          <p>{analysis.repositories.length === 0 ? 'This profile has no public repositories owned by this account.' : 'Try a different search, language, or include forked repositories.'}</p>
          {analysis.repositories.length > 0 && <button className="text-button" type="button" onClick={() => update({ search: '', language: '', showForks: true })}>Clear all filters</button>}
        </div>
      ) : (
        <div className="repo-list">
          {filtered.map((repo) => {
            const isSelected = selected.includes(repo.name)
            const isExpanded = expanded === repo.id
            const languages = Object.entries(repo.languages).sort((a, b) => b[1] - a[1]).slice(0, 4)
            return (
              <article className={`repo-row${isSelected ? ' is-selected' : ''}`} key={repo.id}>
                <button
                  type="button"
                  className={`repo-select ${isSelected ? 'selected' : ''}`}
                  onClick={() => toggleSelected(repo.name)}
                  aria-pressed={isSelected}
                  aria-label={`${isSelected ? 'Remove' : 'Feature'} ${repo.name}${isSelected ? ' from' : ' in'} resume`}
                >
                  {isSelected ? <Check size={15} aria-hidden="true" /> : <span className="selection-empty-ring" aria-hidden="true" />}
                </button>
                <div className="repo-main">
                  <div className="repo-title-line">
                    <Code2 size={15} aria-hidden="true" className="repo-code-icon" />
                    <a href={repo.html_url} target="_blank" rel="noreferrer" className="repo-title">{repo.name}<ExternalLink size={12} aria-hidden="true" /></a>
                    {repo.fork && <span className="mini-tag"><GitFork size={11} aria-hidden="true" />Fork</span>}
                    {repo.archived && <span className="mini-tag archived-tag">Archived</span>}
                  </div>
                  <p className="repo-description">{repo.description || <span className="muted-italic">No description provided.</span>}</p>
                  <div className="repo-meta">
                    {repo.language && <span><TechLogo name={repo.language} size={14} />{repo.language}</span>}
                    <span><Star size={13} aria-hidden="true" />{repo.stargazers_count}</span>
                    <span><GitFork size={13} aria-hidden="true" />{repo.forks_count}</span>
                    <span className="updated-date">{formatUpdated(repo.updated_at)}</span>
                  </div>
                  {(repo.topics.length > 0 || languages.length > 1) && <div className="topic-line">{[...repo.topics.slice(0, 4), ...languages.slice(1, 3).map(([name]) => name)].map((topic) => <span className="topic-chip" key={topic}>{topic}</span>)}</div>}
                  {isExpanded && (
                    <div className="repo-evidence-panel">
                      <div className="evidence-panel-head"><Sparkles size={14} aria-hidden="true" /><span>Public evidence</span><span className="evidence-panel-status">{repo.readmeText ? 'README analyzed' : 'README unavailable'}</span></div>
                      {repo.readmeText ? <p className="readme-preview">{repo.readmeText.slice(0, 900)}{repo.readmeText.length > 900 ? '…' : ''}</p> : <p className="readme-preview muted-italic">No readable README was returned for this repository. Its description, language, topics and star count remain available.</p>}
                      {languages.length > 0 && <p className="language-breakdown">Languages by GitHub code bytes: {languages.map(([name, bytes]) => `${name} (${Math.round((bytes / Object.values(repo.languages).reduce((a, b) => a + b, 0)) * 100)}%)`).join(' · ')}</p>}
                    </div>
                  )}
                </div>
                <button className="expand-evidence" type="button" aria-expanded={isExpanded} onClick={() => setExpanded(isExpanded ? null : repo.id)}>
                  {isExpanded ? <ChevronUp size={17} aria-hidden="true" /> : <ChevronDown size={17} aria-hidden="true" />}
                  <span className="sr-only">{isExpanded ? 'Hide' : 'Show'} evidence for {repo.name}</span>
                </button>
              </article>
            )
          })}
        </div>
      )}
      <p className="repo-footnote">Showing {filtered.length} of {analysis.repositories.length} repositories · owned by @{analysis.profile.login} · public GitHub data only</p>
    </section>
  )
}
