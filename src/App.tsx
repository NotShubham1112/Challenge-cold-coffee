'use client'

import { useEffect, useMemo, useState, type FormEvent, type ReactNode } from 'react'
import {
  ArrowDown, ArrowLeft, ArrowRight, ArrowUp, CheckCircle2, CircleHelp,
  Download, ExternalLink, FileText, FolderGit2, Github, Home, Layers, LoaderCircle, LockKeyhole,
  Plus, Printer, RefreshCw, RotateCcw, Save, Search, ShieldCheck, SlidersHorizontal, Sparkles, X,
} from 'lucide-react'
import { LandingSections } from './components/LandingSections'
import { LandingStage } from './components/landing/LandingStage'
import { PixelWord } from './components/landing/PixelWord'
import { STACK_STRIP, TechLogo } from './components/TechLogo'
import RepoExplorer, { type RepoFilters } from './components/RepoExplorer'
import ResumePreview from './components/ResumePreview'
import ResumeSheetScale from './components/ResumeSheetScale'
import { FloatingDock, type FloatingDockItem } from './components/ui/floating-dock'
import HoverBorderGradientDemo from './components/hover-border-gradient-demo'
import {
  analyzeGithubProfile, formatLanguageShare, GitHubApiError, isValidGithubUsername,
  normalizeUsername, type GithubAnalysis, type SkillEvidence,
} from './lib/github'
import {
  buildResumeDraft, DEFAULT_VISIBLE_SECTIONS, displayDate, loadWorkspace, makeId,
  ROLE_OPTIONS, saveWorkspace, type FactKind, type ResumeDraft, type ResumeSection,
  type ResumeTemplate, type UserFact, type WorkspaceData,
} from './lib/resume'

type Screen = 'landing' | 'profile' | 'setup' | 'editor'
type Toast = { id: number; message: string; kind: 'success' | 'info' | 'error' }

const SECTION_ORDER: ResumeSection[] = ['summary', 'skills', 'projects', 'experience', 'education', 'certifications']
const SECTION_TITLES: Record<ResumeSection, string> = {
  summary: 'Headline & summary', skills: 'Skills', projects: 'Selected projects',
  experience: 'Experience', education: 'Education', certifications: 'Certifications',
}
const TEMPLATE_TITLES: Record<ResumeTemplate, { title: string; detail: string }> = {
  classic: { title: 'Classic ATS', detail: 'One column · recruiter-ready' },
  modern: { title: 'Modern Professional', detail: 'Restrained two-column layout' },
  technical: { title: 'Technical Minimal', detail: 'Compact · editorial' },
}
const BLANK_FILTERS: RepoFilters = { search: '', language: '', sort: 'updated', showForks: true }

function initials(name: string): string {
  return name.split(/\s+/).map((word) => word[0]).join('').slice(0, 2).toUpperCase()
}

function sortedLanguages(analysis: GithubAnalysis): [string, number][] {
  return Object.entries(analysis.languageTotals).sort((a, b) => b[1] - a[1]).slice(0, 5)
}

function sourceDetail(skill: SkillEvidence): string {
  return skill.sources.join(' · ')
}

function FactEditor({
  fact, onChange, onRemove, label,
}: {
  fact: UserFact
  onChange: (next: UserFact) => void
  onRemove: () => void
  label: string
}) {
  const set = (key: keyof UserFact, value: string) => onChange({ ...fact, [key]: value })
  return (
    <fieldset className="fact-card">
      <legend className="sr-only">{label}</legend>
      <div className="fact-card-head"><span className="provenance-badge user-source">You supplied</span><button type="button" className="icon-button remove-fact" onClick={onRemove} aria-label={`Remove ${label.toLowerCase()}`}><X size={16} aria-hidden="true" /></button></div>
      <div className="form-two-col">
        <label className="field"><span>{fact.kind === 'education' ? 'Degree / program' : fact.kind === 'certification' ? 'Certificate name' : 'Role / title'}</span><input value={fact.title} onChange={(event) => set('title', event.target.value)} placeholder={fact.kind === 'education' ? 'B.S. Computer Science' : fact.kind === 'certification' ? 'Certification' : 'Software Engineering Intern'} /></label>
        <label className="field"><span>{fact.kind === 'education' ? 'School' : fact.kind === 'certification' ? 'Issuing organization' : 'Company / organization'}</span><input value={fact.organization} onChange={(event) => set('organization', event.target.value)} placeholder={fact.kind === 'education' ? 'University name' : fact.kind === 'certification' ? 'Issuer' : 'Organization'} /></label>
      </div>
      <div className="form-two-col">
        <label className="field"><span>Dates</span><input value={fact.dates} onChange={(event) => set('dates', event.target.value)} placeholder="Jun 2024 – Aug 2024" /></label>
        <label className="field"><span>Location <small>optional</small></span><input value={fact.location} onChange={(event) => set('location', event.target.value)} placeholder="City, Country or Remote" /></label>
      </div>
      <label className="field"><span>Details <small>one per line · use only facts you can confirm</small></span><textarea rows={3} value={fact.bullets.join('\n')} onChange={(event) => onChange({ ...fact, bullets: event.target.value.split('\n') })} placeholder={fact.kind === 'experience' ? 'Responsibilities or accomplishments you want to include' : 'Relevant details, honors, or coursework'} /></label>
    </fieldset>
  )
}

function createFact(kind: FactKind): UserFact {
  return { id: makeId(), kind, title: '', organization: '', dates: '', location: '', bullets: [] }
}

function getErrorMessage(error: unknown): string {
  if (error instanceof GitHubApiError) return error.message
  return 'Something went wrong while reading GitHub. Please try again.'
}

function IconButton({ label, onClick, children, className = '' }: { label: string; onClick: () => void; children: ReactNode; className?: string }) {
  return <button type="button" className={`icon-button ${className}`} aria-label={label} onClick={onClick}>{children}</button>
}

export default function App() {
  const [screen, setScreen] = useState<Screen>('landing')
  const [usernameInput, setUsernameInput] = useState('')
  const [usernameError, setUsernameError] = useState('')
  const [analysis, setAnalysis] = useState<GithubAnalysis | null>(null)
  const [analysisLoading, setAnalysisLoading] = useState(false)
  const [analysisError, setAnalysisError] = useState('')
  const [analysisRateLimitReset, setAnalysisRateLimitReset] = useState<string | null>(null)
  const [analysisStatus, setAnalysisStatus] = useState('')
  const [targetRole, setTargetRole] = useState(ROLE_OPTIONS[0])
  const [customRole, setCustomRole] = useState('')
  const [jobDescription, setJobDescription] = useState('')
  const [selectedRepos, setSelectedRepos] = useState<string[]>([])
  const [filters, setFilters] = useState<RepoFilters>(BLANK_FILTERS)
  const [draft, setDraft] = useState<ResumeDraft | null>(null)
  const [setupFacts, setSetupFacts] = useState<UserFact[]>([])
  const [visibleSections, setVisibleSections] = useState(DEFAULT_VISIBLE_SECTIONS)
  const [template, setTemplate] = useState<ResumeTemplate>('classic')
  const [activeSection, setActiveSection] = useState<ResumeSection>('summary')
  const [mobileEditorPane, setMobileEditorPane] = useState<'edit' | 'preview'>('edit')
  const [skillInput, setSkillInput] = useState('')
  const [generationBusy, setGenerationBusy] = useState(false)
  const [restoredWorkspace, setRestoredWorkspace] = useState(false)
  const [saveAvailable, setSaveAvailable] = useState(false)
  const [toast, setToast] = useState<Toast | null>(null)

  const effectiveRole = targetRole === 'Other / custom role' ? customRole.trim() : targetRole
  const selectedFacts = setupFacts
  const languages = analysis ? sortedLanguages(analysis) : []

  const addToast = (message: string, kind: Toast['kind'] = 'success') => {
    const id = Date.now()
    setToast({ id, message, kind })
    window.setTimeout(() => setToast((current) => current?.id === id ? null : current), 3600)
  }

  const startOver = () => {
    setScreen('landing')
    setAnalysis(null)
    setAnalysisError('')
    setAnalysisRateLimitReset(null)
    setAnalysisLoading(false)
    setUsernameInput('')
    setUsernameError('')
    setAnalysisStatus('')
    setDraft(null)
    setSetupFacts([])
    setSelectedRepos([])
    setRestoredWorkspace(false)
    setFilters(BLANK_FILTERS)
    setSaveAvailable(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const runAnalysis = async (value: string) => {
    const username = normalizeUsername(value)
    if (!isValidGithubUsername(username)) {
      setUsernameError('Enter a valid GitHub username (up to 39 letters, numbers or single hyphens).')
      return
    }
    setUsernameInput(username)
    setUsernameError('')
    setAnalysisError('')
    setAnalysisRateLimitReset(null)
    setAnalysis(null)
    setSetupFacts([])
    setAnalysisLoading(true)
    setAnalysisStatus('Loading public profile and repositories…')
    setScreen('profile')
    setRestoredWorkspace(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
    try {
      const result = await analyzeGithubProfile(username, undefined, (message) => setAnalysisStatus(message))
      setAnalysis(result)
      const saved = loadWorkspace(result.profile.login)
      const validRepoNames = new Set(result.repositories.map((repo) => repo.name))
      const savedSelection = saved?.selectedRepoNames?.filter((repoName) => validRepoNames.has(repoName))
      const defaultSelection = result.repositories.filter((repo) => !repo.fork && !repo.archived)
        .slice().sort((a, b) => b.stargazers_count - a.stargazers_count || Date.parse(b.updated_at) - Date.parse(a.updated_at))
        .slice(0, Math.min(5, 6)).map((repo) => repo.name)
      setSelectedRepos(savedSelection?.length ? savedSelection : defaultSelection)
      setFilters(saved ? {
        search: saved.repositoryFilter ?? '', language: saved.repositoryLanguage ?? '',
        sort: saved.repositorySort ?? 'updated', showForks: saved.showForks ?? true,
      } : BLANK_FILTERS)
      if (saved?.draft && typeof saved.draft.headline === 'string' && typeof saved.draft.summary === 'string') {
        setDraft(saved.draft)
        setSetupFacts(saved.draft.facts ?? [])
        if (saved.template) setTemplate(saved.template)
        if (saved.visibleSections) setVisibleSections({ ...DEFAULT_VISIBLE_SECTIONS, ...saved.visibleSections })
        if (saved.targetRole) setTargetRole(saved.targetRole)
        if (saved.customRole) setCustomRole(saved.customRole)
        if (saved.jobDescription) setJobDescription(saved.jobDescription)
        setRestoredWorkspace(true)
      } else {
        setDraft(null)
        setSetupFacts([])
        setTargetRole(ROLE_OPTIONS[0])
        setCustomRole('')
        setJobDescription('')
        setVisibleSections(DEFAULT_VISIBLE_SECTIONS)
      }
    } catch (error) {
      setAnalysisError(getErrorMessage(error))
      if (error instanceof GitHubApiError) setAnalysisRateLimitReset(error.rateLimitReset)
    } finally {
      setAnalysisLoading(false)
      setAnalysisStatus('')
    }
  }

  const handleUsernameSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    void runAnalysis(usernameInput)
  }

  const goTo = (next: Screen) => {
    setScreen(next)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const addFact = (kind: FactKind) => {
    const nextFacts = [...setupFacts, createFact(kind)]
    setSetupFacts(nextFacts)
    if (draft) setDraft({ ...draft, facts: nextFacts })
    addToast(kind === 'experience' ? 'Experience entry added.' : kind === 'education' ? 'Education entry added.' : 'Certification entry added.')
  }

  const updateFact = (id: string, next: UserFact) => {
    const facts = setupFacts.map((fact) => fact.id === id ? next : fact)
    setSetupFacts(facts)
    if (draft) setDraft({ ...draft, facts })
  }

  const removeFact = (id: string) => {
    const facts = setupFacts.filter((fact) => fact.id !== id)
    setSetupFacts(facts)
    if (draft) setDraft({ ...draft, facts })
    addToast('Entry removed.', 'info')
  }

  const updateProject = (id: string, update: Partial<ResumeDraft['projects'][number]>) => {
    if (!draft) return
    setDraft({ ...draft, projects: draft.projects.map((project) => project.id === id ? { ...project, ...update } : project) })
  }

  const updateProjectBullet = (projectId: string, bulletIndex: number, value: string) => {
    if (!draft) return
    const projects = draft.projects.map((project) => project.id === projectId ? {
      ...project, bullets: project.bullets.map((bullet, index) => index === bulletIndex ? value : bullet),
    } : project)
    setDraft({ ...draft, projects })
  }

  const reorderProjectBullet = (projectId: string, bulletIndex: number, direction: -1 | 1) => {
    if (!draft) return
    const projects = draft.projects.map((project) => {
      if (project.id !== projectId) return project
      const next = [...project.bullets]
      const destination = bulletIndex + direction
      if (destination < 0 || destination >= next.length) return project
      ;[next[bulletIndex], next[destination]] = [next[destination], next[bulletIndex]]
      return { ...project, bullets: next }
    })
    setDraft({ ...draft, projects })
  }

  const handleGenerate = async (event?: FormEvent) => {
    event?.preventDefault()
    if (!analysis) return
    if (!effectiveRole) {
      addToast('Add a target role before drafting your resume.', 'error')
      return
    }
    if (selectedRepos.length === 0 && setupFacts.length === 0) {
      addToast('Select a public project or add a user-supplied experience fact first.', 'error')
      return
    }
    setGenerationBusy(true)
    setScreen('setup')
    setAnalysisStatus('Building a local, evidence-based draft…')
    await new Promise((resolve) => window.setTimeout(resolve, 240))
    const nextDraft = buildResumeDraft(analysis, effectiveRole, selectedRepos, setupFacts, jobDescription)
    setDraft(nextDraft)
    setActiveSection('summary')
    setGenerationBusy(false)
    setAnalysisStatus('')
    setScreen('editor')
    addToast('Draft ready. Every line is editable; review facts before sharing.', 'success')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const addSkill = () => {
    if (!draft) return
    const skill = skillInput.trim().replace(/\s+/g, ' ')
    if (!skill) return
    if (draft.skills.some((item) => item.toLowerCase() === skill.toLowerCase())) {
      addToast('That skill is already in your list.', 'info')
      return
    }
    setDraft({ ...draft, skills: [...draft.skills, skill] })
    setSkillInput('')
    addToast('Skill added. Confirm it reflects your experience.', 'info')
  }

  const moveSkill = (index: number, direction: -1 | 1) => {
    if (!draft) return
    const target = index + direction
    if (target < 0 || target >= draft.skills.length) return
    const skills = [...draft.skills]
    ;[skills[index], skills[target]] = [skills[target], skills[index]]
    setDraft({ ...draft, skills })
  }

  const reorderBullet = (factId: string, bulletIndex: number, direction: -1 | 1) => {
    if (!draft) return
    const facts = draft.facts.map((fact) => {
      if (fact.id !== factId) return fact
      const bullets = [...fact.bullets]
      const destination = bulletIndex + direction
      if (destination < 0 || destination >= bullets.length) return fact
      ;[bullets[bulletIndex], bullets[destination]] = [bullets[destination], bullets[bulletIndex]]
      return { ...fact, bullets }
    })
    setDraft({ ...draft, facts })
    setSetupFacts(facts)
  }

  const addFactBullet = (factId: string) => {
    if (!draft) return
    const facts = draft.facts.map((fact) => fact.id === factId ? { ...fact, bullets: [...fact.bullets, ''] } : fact)
    setDraft({ ...draft, facts })
    setSetupFacts(facts)
  }

  const removeFactBullet = (factId: string, bulletIndex: number) => {
    if (!draft) return
    const facts = draft.facts.map((fact) => fact.id === factId ? { ...fact, bullets: fact.bullets.filter((_, index) => index !== bulletIndex) } : fact)
    setDraft({ ...draft, facts })
    setSetupFacts(facts)
  }

  const addProjectBullet = (id: string) => {
    if (!draft) return
    setDraft({ ...draft, projects: draft.projects.map((project) => project.id === id ? { ...project, bullets: [...project.bullets, ''] } : project) })
  }

  const removeProjectBullet = (projectId: string, bulletIndex: number) => {
    if (!draft) return
    setDraft({ ...draft, projects: draft.projects.map((project) => project.id === projectId ? { ...project, bullets: project.bullets.filter((_, index) => index !== bulletIndex) } : project) })
  }

  const removeProject = (id: string) => {
    if (!draft) return
    const project = draft.projects.find((item) => item.id === id)
    setDraft({ ...draft, projects: draft.projects.filter((item) => item.id !== id) })
    if (project) setSelectedRepos(selectedRepos.filter((name) => name !== project.repoName))
    addToast('Project removed from the resume draft.', 'info')
  }

  const currentWorkspace: WorkspaceData | null = useMemo(() => draft ? ({
    template, draft, targetRole, customRole, jobDescription, selectedRepoNames: selectedRepos,
    visibleSections, repositoryFilter: filters.search, repositoryLanguage: filters.language,
    repositorySort: filters.sort, showForks: filters.showForks,
  }) : null, [draft, template, targetRole, customRole, jobDescription, selectedRepos, visibleSections, filters])

  useEffect(() => {
    if (screen !== 'editor' || !analysis || !currentWorkspace) return
    const handle = window.setTimeout(() => setSaveAvailable(saveWorkspace(analysis.profile.login, currentWorkspace)), 450)
    return () => window.clearTimeout(handle)
  }, [screen, analysis, currentWorkspace])

  const handlePrint = () => {
    addToast('In the print dialog, choose “Save as PDF” to create your file.', 'info')
    window.setTimeout(() => window.print(), 100)
  }

  const resetDraft = () => {
    if (!analysis) return
    setDraft(null)
    setVisibleSections(DEFAULT_VISIBLE_SECTIONS)
    goTo('setup')
    addToast('Draft reset. Your profile and repository selection are unchanged.', 'info')
  }

  const activeFacts = draft?.facts.filter((fact) => {
    if (activeSection === 'experience') return fact.kind === 'experience'
    if (activeSection === 'education') return fact.kind === 'education'
    if (activeSection === 'certifications') return fact.kind === 'certification'
    return false
  }) ?? []

  const matchingSkillEvidence = (skill: string) => analysis?.skills.find((entry) => entry.name.toLowerCase() === skill.toLowerCase())

  const [dockHidden, setDockHidden] = useState(false)

  useEffect(() => {
    const updateDock = () => {
      const doc = document.documentElement
      const scrollable = doc.scrollHeight > window.innerHeight + 160
      const atBottom = window.innerHeight + window.scrollY >= doc.scrollHeight - 140
      setDockHidden(scrollable && atBottom)
    }
    updateDock()
    window.addEventListener('scroll', updateDock, { passive: true })
    window.addEventListener('resize', updateDock)
    return () => {
      window.removeEventListener('scroll', updateDock)
      window.removeEventListener('resize', updateDock)
    }
  }, [screen])

  const dockItems: FloatingDockItem[] = screen === 'landing'
    ? [
        {
          title: 'Home',
          icon: <Home className="h-full w-full" />,
          href: '#landing-title',
          active: true,
          onClick: () => window.scrollTo({ top: 0, behavior: 'smooth' }),
        },
        {
          title: 'Problem',
          icon: <CircleHelp className="h-full w-full" />,
          href: '#problem',
          onClick: () => document.getElementById('problem')?.scrollIntoView({ behavior: 'smooth' }),
        },
        {
          title: 'How it works',
          icon: <Layers className="h-full w-full" />,
          href: '#how-it-works',
          onClick: () => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' }),
        },
        {
          title: 'Showcase',
          icon: <FolderGit2 className="h-full w-full" />,
          href: '#showcase',
          onClick: () => document.getElementById('showcase')?.scrollIntoView({ behavior: 'smooth' }),
        },
        {
          title: 'Evidence',
          icon: <ShieldCheck className="h-full w-full" />,
          href: '#trust',
          onClick: () => document.getElementById('trust')?.scrollIntoView({ behavior: 'smooth' }),
        },
        {
          title: 'Analyze my GitHub',
          icon: <Search className="h-full w-full" />,
          href: '#github-username',
          onClick: () => {
            window.scrollTo({ top: 0, behavior: 'smooth' })
            document.getElementById('github-username')?.focus()
          },
        },
      ]
    : [
        {
          title: 'Home',
          shortLabel: 'Home',
          icon: <Home className="h-full w-full" />,
          href: '#',
          onClick: startOver,
        },
        {
          title: 'Explore GitHub',
          shortLabel: 'GitHub',
          icon: <FolderGit2 className="h-full w-full" />,
          href: '#profile',
          active: screen === 'profile',
          disabled: !analysis,
          onClick: () => analysis && goTo('profile'),
        },
        {
          title: 'Shape resume',
          shortLabel: 'Setup',
          icon: <SlidersHorizontal className="h-full w-full" />,
          href: '#setup',
          active: screen === 'setup',
          disabled: !analysis,
          onClick: () => analysis && goTo('setup'),
        },
        {
          title: 'Review & export',
          shortLabel: 'Editor',
          icon: <FileText className="h-full w-full" />,
          href: '#editor',
          active: screen === 'editor',
          disabled: !draft,
          onClick: () => draft && goTo('editor'),
        },
        {
          title: 'Start over',
          shortLabel: 'Reset',
          icon: <RotateCcw className="h-full w-full" />,
          href: '#reset',
          onClick: startOver,
        },
      ]

  // This flow has no account-authentication gate; only expose mobile app navigation after real profile data loads.
  const mobileDockVisible = screen !== 'landing' && Boolean(analysis) && !analysisLoading && !analysisError

  return (
    <div className={`app-shell screen-${screen} print:pb-0 ${screen === 'landing' ? '' : 'pb-[calc(7rem+env(safe-area-inset-bottom))]'}`}>

      <main id="main-content">
        {screen === 'landing' && (
          <>
            <header className="site-header page-width">
              <HoverBorderGradientDemo
                onClick={() => {
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                  document.getElementById('github-username')?.focus()
                }}
              />
              <a
                className="site-brand"
                href="#landing-title"
                onClick={(event) => { event.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element -- bundled brand mark */}
                <img src="/logo.svg" alt="" width={24} height={21} />
                Cold Coffee
              </a>
            </header>

            <section className="landing-hero page-width" aria-labelledby="landing-title">
              <div className="landing-hero-inner">
                <h1 id="landing-title">
                  <span className="sr-only">Your GitHub has a story. Make it your resume.</span>
                  <span aria-hidden="true">
                    Your GitHub has a <PixelWord />
                    <br />
                    Make it{' '}
                    {/* eslint-disable-next-line @next/next/no-img-element -- bundled brand mark */}
                    <img className="hero-inline-mark" src="/logo.svg" alt="" width={64} height={56} />{' '}
                    your resume.
                  </span>
                </h1>
                <p className="landing-lede">Turn your real projects into a professional resume, backed by the work you’ve actually done.</p>
                <form className="username-form" onSubmit={handleUsernameSubmit} noValidate>
                  <label htmlFor="github-username" className="sr-only">GitHub username</label>
                  <div className={`username-input-wrap${usernameError ? ' field-invalid' : ''}`}>
                    <span className="username-prefix" aria-hidden="true">github.com /</span>
                    <input id="github-username" name="github-username" autoComplete="username" value={usernameInput} onChange={(event) => { setUsernameInput(event.target.value); if (usernameError) setUsernameError('') }} placeholder="Enter your GitHub username" aria-describedby={usernameError ? 'username-error' : 'username-hint'} aria-invalid={Boolean(usernameError)} maxLength={39} />
                    <button type="submit" className="button-primary analyze-button" disabled={analysisLoading}>
                      Analyze my GitHub <ArrowRight size={15} aria-hidden="true" />
                    </button>
                  </div>
                  {usernameError ? <p className="field-error" id="username-error" role="alert">{usernameError}</p> : <p className="field-hint" id="username-hint"><LockKeyhole size={13} aria-hidden="true" />Free to start · No resume template hunting · Public GitHub data only</p>}
                </form>
                <p className="api-note hero-note"><CircleHelp size={14} aria-hidden="true" />GitHub’s anonymous API has a usage limit. If it’s reached, we’ll show when you can try again.</p>
              </div>

              <div className="hero-preview">
                <LandingStage />
                <p className="stage-caption">Illustrative preview. Your own repositories, evidence and resume appear here.</p>
              </div>

              <div className="logo-strip">
                <p className="logo-strip-label">Built from the stacks you already ship</p>
                <ul className="logo-strip-row">
                  {STACK_STRIP.map((tech) => (
                    <li className="logo-strip-item" key={tech}>
                      <TechLogo name={tech} size={18} />
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </section>
            <LandingSections
              onStart={() => {
                window.scrollTo({ top: 0, behavior: 'smooth' })
                document.getElementById('github-username')?.focus()
              }}
            />
          </>
        )}

        {screen === 'profile' && (
          <div className="page-width app-content">
            {analysisLoading && (
              <section className="loading-state" aria-live="polite" aria-busy="true">
                <div className="loading-mark"><LoaderCircle size={23} className="spin" aria-hidden="true" /></div>
                <p className="eyebrow">READING PUBLIC GITHUB DATA</p>
                <h1>{analysisStatus || 'Connecting to GitHub…'}</h1>
                <p>Fetching the real public profile and owned repositories. Project details are enriched where GitHub makes them available.</p>
                <div className="loading-progress"><span /></div>
                <p className="tiny-note">This can take a moment when there are many repositories.</p>
              </section>
            )}

            {!analysisLoading && analysisError && (
              <section className="error-state" role="alert">
                <div className="error-mark"><Github size={22} aria-hidden="true" /></div>
                <p className="eyebrow">GITHUB COULDN’T COMPLETE THE SCAN</p>
                <h1>{analysisError}</h1>
                {analysisError.toLowerCase().includes('rate limit') && <p>{analysisRateLimitReset && `The current rate limit resets around ${new Date(analysisRateLimitReset).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}. `}You can retry then, or switch to another public profile.</p>}
                <div className="button-row"><button type="button" className="button-primary" onClick={() => void runAnalysis(usernameInput)}><RefreshCw size={15} />Try again</button><button type="button" className="button-secondary" onClick={startOver}>Use another username</button></div>
                <p className="tiny-note">The profile may be private, deleted, or temporarily unavailable. Cold Coffee doesn’t use cached or placeholder profile data.</p>
              </section>
            )}

            {analysis && !analysisLoading && (
              <>
                {restoredWorkspace && <div className="restore-banner" role="status"><Save size={15} aria-hidden="true" />Your previous draft was restored from this browser.<button type="button" className="text-button" onClick={() => goTo('editor')}>Open it <ArrowRight size={13} /></button></div>}
                {analysis.rateLimitReset && <div className="inline-notice warning-notice" role="status"><CircleHelp size={15} aria-hidden="true" /><span>GitHub rate-limited some optional repository details. Your profile and available evidence are still here; missing README or language details are left blank.</span><span className="notice-time">Reset {new Date(analysis.rateLimitReset).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}</span></div>}
                <section className="profile-overview" aria-labelledby="profile-title">
                  <div className="profile-id-block">
                    {analysis.profile.avatar_url ? <img className="profile-avatar" src={analysis.profile.avatar_url} alt={`${analysis.profile.login}'s public GitHub avatar`} onError={(event) => { event.currentTarget.style.visibility = 'hidden' }} /> : <div className="profile-avatar fallback-avatar" aria-hidden="true">{initials(analysis.profile.name || analysis.profile.login)}</div>}
                    <div className="profile-id-copy"><p className="eyebrow">REAL PUBLIC PROFILE</p><h1 id="profile-title">{analysis.profile.name || analysis.profile.login}</h1><a className="profile-handle" href={analysis.profile.html_url} target="_blank" rel="noreferrer">@{analysis.profile.login}<ExternalLink size={12} aria-hidden="true" /></a></div>
                  </div>
                  <div className="profile-data">
                    <p className="profile-bio">{analysis.profile.bio || <span className="muted-italic">No public bio is listed on this profile.</span>}</p>
                    <div className="profile-facts">
                      {analysis.profile.location && <span>{analysis.profile.location}</span>}
                      <span>{analysis.profile.public_repos} public repositories</span>
                      <span>{analysis.profile.followers} followers</span>
                      <span>On GitHub since {displayDate(analysis.profile.created_at)}</span>
                    </div>
                  </div>
                  <button className="button-secondary profile-continue" type="button" onClick={() => goTo('setup')}>Continue to setup <ArrowRight size={15} aria-hidden="true" /></button>
                </section>

                <section className="evidence-summary" aria-label="Evidence summary">
                  <div className="summary-cell"><span className="summary-number">{analysis.repositories.length}</span><span className="summary-label">public repos owned by @{analysis.profile.login}</span></div>
                  <div className="summary-cell"><span className="summary-number">{Object.keys(analysis.languageTotals).length}</span><span className="summary-label">languages from GitHub data</span></div>
                  <div className="summary-cell summary-languages"><span className="summary-label">MOST USED LANGUAGES · CODE BYTES</span><div className="language-bars">{languages.length ? languages.map(([language]) => <span className="language-bar-item" key={language} title={`${language}: ${formatLanguageShare(language, analysis.languageTotals)}%`}><i style={{ width: `${Math.max(8, formatLanguageShare(language, analysis.languageTotals))}%` }} /><b><TechLogo name={language} size={13} />{language}</b><small>{formatLanguageShare(language, analysis.languageTotals) === 0 ? '<1' : formatLanguageShare(language, analysis.languageTotals)}%</small></span>) : <span className="tiny-note">No language data available yet.</span>}</div></div>
                </section>

                <section className="skills-evidence" aria-labelledby="skills-heading">
                  <div className="skills-heading"><div><p className="eyebrow">SIGNALS, NOT ASSUMPTIONS</p><h2 id="skills-heading">Skills found in the public work</h2></div><span className="evidence-source-label"><Sparkles size={13} />From repository metadata and README text</span></div>
                  {analysis.skills.length > 0 ? <div className="evidence-skills-list">{analysis.skills.slice(0, 16).map((skill) => <span className="evidence-skill" title={sourceDetail(skill)} key={skill.name}><TechLogo name={skill.name} size={14} />{skill.name}<small>{skill.repoCount} repo{skill.repoCount === 1 ? '' : 's'}</small></span>)}</div> : <div className="soft-empty"><p>No distinct skills could be extracted from the available project metadata.</p><p>Choose repositories below to review their README and add the skills you can personally confirm in the resume setup.</p></div>}
                  {analysis.readmeFailures > 0 && <p className="readme-missing-note"><CircleHelp size={13} aria-hidden="true" />Some project README files were missing or unavailable; other public evidence is still used.</p>}
                </section>

                <RepoExplorer analysis={analysis} selected={selectedRepos} filters={filters} onSelectedChange={setSelectedRepos} onFiltersChange={setFilters} />
                <div className="profile-bottom-cta"><div><p className="eyebrow">NEXT, YOUR CONTEXT</p><p>Choose a role and add details that GitHub can’t know.</p></div><button className="button-primary" type="button" onClick={() => goTo('setup')}>Continue to resume setup <ArrowRight size={15} aria-hidden="true" /></button></div>
                <p className="privacy-line"><LockKeyhole size={13} />This profile is public GitHub data. Cold Coffee does not store or send it to a private service.</p>
              </>
            )}
          </div>
        )}

        {screen === 'setup' && analysis && (
          <div className="page-width app-content setup-layout">
            <div className="page-title-block">
              <button type="button" className="back-link" onClick={() => goTo('profile')}><ArrowLeft size={14} />Back to GitHub evidence</button>
              <p className="eyebrow">02 / YOUR CONTEXT</p>
              <h1>Now tell us what GitHub can’t.</h1>
              <p>Add a role, optional job description and the facts only you can confirm. These details remain separate from GitHub evidence.</p>
            </div>
            <form className="setup-form" onSubmit={handleGenerate}>
              <section className="form-section">
                <div className="form-section-title"><span className="section-step">01</span><div><h2>Role & direction</h2><p>Choose one target role. You can edit the headline later.</p></div></div>
                <div className="field-grid">
                  <label className="field"><span>Target role</span><select value={targetRole} onChange={(event) => setTargetRole(event.target.value)}>{ROLE_OPTIONS.map((role) => <option value={role} key={role}>{role}</option>)}</select></label>
                  {targetRole === 'Other / custom role' && <label className="field"><span>Your target title</span><input value={customRole} onChange={(event) => setCustomRole(event.target.value)} placeholder="e.g. Data Platform Engineer" /></label>}
                </div>
                <label className="field job-description-field"><span>Job description <small>optional · used only to prioritize matching skills in your draft</small></span><textarea rows={6} maxLength={8000} value={jobDescription} onChange={(event) => setJobDescription(event.target.value)} placeholder="Paste a job description here. Cold Coffee will not treat it as proof that you have a skill or qualification." /><span className="character-count">{jobDescription.length} / 8,000</span></label>
                <div className="trust-callout"><CircleHelp size={16} aria-hidden="true" /><p>The job description helps sort repository-backed skills, but it never turns a requirement into a claim about you.</p></div>
              </section>

              <section className="form-section">
                <div className="form-section-title"><span className="section-step">02</span><div><h2>Pick your project evidence</h2><p>Only selected repos appear in the draft. Change your selection any time.</p></div></div>
                {selectedRepos.length ? <div className="selected-project-list">{analysis.repositories.filter((repo) => selectedRepos.includes(repo.name)).map((repo) => <label className="selected-project" key={repo.id}><input type="checkbox" checked onChange={() => setSelectedRepos(selectedRepos.filter((name) => name !== repo.name))} /><span className="selected-project-name"><Github size={14} aria-hidden="true" />{repo.name}</span><span className="selected-project-language">{repo.language && <TechLogo name={repo.language} size={13} />}{repo.language || 'Language not listed'}</span></label>)}</div> : <div className="empty-inline"><Search size={16} /><span>No repositories selected yet. Return to GitHub evidence and feature a public project, or add your own verified experience below.</span><button type="button" className="text-button" onClick={() => goTo('profile')}>Choose projects</button></div>}
                <button type="button" className="text-button add-project-link" onClick={() => goTo('profile')}><Plus size={14} />Choose more public projects</button>
              </section>

              {(['experience', 'education', 'certification'] as FactKind[]).map((kind, index) => {
                const title = kind === 'experience' ? 'Experience & internships' : kind === 'education' ? 'Education' : 'Certifications'
                const facts = setupFacts.filter((fact) => fact.kind === kind)
                return <section className="form-section" key={kind}>
                  <div className="form-section-title"><span className="section-step">0{index + 3}</span><div><h2>{title}</h2><p>{kind === 'experience' ? 'Add roles, internships, volunteering or other work you can verify.' : kind === 'education' ? 'Add your education, coursework, honors or graduation dates.' : 'Add certifications and issuing organizations.'}</p></div></div>
                  {facts.map((fact) => <FactEditor key={fact.id} fact={fact} label={fact.title || title} onChange={(next) => updateFact(fact.id, next)} onRemove={() => removeFact(fact.id)} />)}
                  <button type="button" className="button-secondary add-fact-button" onClick={() => addFact(kind)}><Plus size={15} />Add {kind === 'experience' ? 'experience' : kind}</button>
                </section>
              })}

              <div className="setup-footer"><p><LockKeyhole size={13} />Details you type here stay in this browser.</p><button type="submit" className="button-primary generate-button" disabled={generationBusy || (selectedRepos.length === 0 && selectedFacts.length === 0)}>{generationBusy ? <><LoaderCircle size={16} className="spin" />Preparing draft…</> : <>Build my resume draft <ArrowRight size={16} /></>}</button></div>
              {(selectedRepos.length === 0 && selectedFacts.length === 0) && <p className="validation-note">Select at least one repository or add a work, education or certification detail before continuing.</p>}
            </form>
          </div>
        )}

        {screen === 'editor' && analysis && draft && (
          <div className="page-width app-content editor-page">
            <div className="editor-topline">
              <div className="editor-title"><button type="button" className="back-link" onClick={() => goTo('setup')}><ArrowLeft size={14} />Resume setup</button><p className="eyebrow">03 / YOUR WORKSPACE</p><h1>Make it yours.</h1><p>Every line is editable. Preview updates as you work.</p></div>
              <div className="editor-actions"><span className={`autosave-status${saveAvailable ? ' saved' : ''}`} role="status">{saveAvailable ? <><CheckCircle2 size={14} />Saved on this device</> : <><Save size={14} />Not saved in this browser</>}</span><button type="button" className="button-secondary print-button" onClick={handlePrint}><Printer size={15} />Print / Save as PDF</button></div>
            </div>

            <div className="template-picker" role="group" aria-label="Choose resume template">
              {(Object.keys(TEMPLATE_TITLES) as ResumeTemplate[]).map((choice) => <button type="button" className={`template-choice${template === choice ? ' active' : ''}`} onClick={() => setTemplate(choice)} aria-pressed={template === choice} key={choice}><span className={`template-thumb template-thumb-${choice}`} aria-hidden="true"><i /><i /><i /><b /><i /><i /></span><span className="template-choice-copy"><strong>{TEMPLATE_TITLES[choice].title}</strong><small>{TEMPLATE_TITLES[choice].detail}</small></span>{template === choice && <CheckCircle2 size={16} className="template-check" aria-hidden="true" />}</button>)}
            </div>
            <div className="template-note"><CircleHelp size={14} aria-hidden="true" />All templates use selectable text. Classic ATS is the safest for parsing systems; browser printing is used for PDF export.</div>

            <div className="mobile-editor-switch" role="tablist" aria-label="Editor view">
              <button
                type="button"
                role="tab"
                aria-selected={mobileEditorPane === 'edit'}
                className={mobileEditorPane === 'edit' ? 'active' : ''}
                onClick={() => setMobileEditorPane('edit')}
              >
                Edit sections
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mobileEditorPane === 'preview'}
                className={mobileEditorPane === 'preview' ? 'active' : ''}
                onClick={() => setMobileEditorPane('preview')}
              >
                Live preview
              </button>
            </div>

            <div className="workspace-layout" data-mobile-pane={mobileEditorPane}>
              <aside className="editor-sidebar" aria-label="Resume sections">
                <div className="sidebar-label-row"><span className="eyebrow">EDIT A SECTION</span><span className="eyebrow">SHOW</span></div>
                <nav className="section-navigation" aria-label="Resume editor sections">{SECTION_ORDER.map((section) => <div className={`editor-nav-row${activeSection === section ? ' active' : ''}`} key={section}><button type="button" className="editor-nav-button" onClick={() => setActiveSection(section)} aria-current={activeSection === section ? 'location' : undefined}><span className="section-nav-indicator" />{SECTION_TITLES[section]}</button><input className="section-toggle" type="checkbox" checked={visibleSections[section]} onChange={(event) => setVisibleSections({ ...visibleSections, [section]: event.target.checked })} aria-label={`Show ${SECTION_TITLES[section]} on resume`} /></div>)}</nav>
                <div className="source-key"><span className="provenance-badge github-source"><Github size={10} />GitHub-backed</span><span className="provenance-badge user-source">You supplied</span><p>Sources are labeled here. Review every line before sharing.</p></div>
                <button type="button" className="text-button reset-draft" onClick={resetDraft}><RotateCcw size={13} />Start a new draft</button>
              </aside>

              <section className="editor-form-panel" aria-labelledby="active-editor-title">
                <div className="editor-panel-heading"><span className="eyebrow">EDITING {SECTION_TITLES[activeSection].toUpperCase()}</span><h2 id="active-editor-title">{SECTION_TITLES[activeSection]}</h2><p>{activeSection === 'skills' ? 'Skills found in metadata are labeled GitHub-backed. Add only skills you can stand behind.' : activeSection === 'projects' ? 'These bullets describe GitHub-visible metadata. Edit them into accurate, specific wording you can support.' : activeSection === 'experience' || activeSection === 'education' || activeSection === 'certifications' ? 'This section contains only details you added. Cold Coffee has not independently verified them.' : 'Edit the wording, but check that each statement is accurate and personally yours.'}</p></div>

                {activeSection === 'summary' && <div className="editor-fields"><label className="field"><span>Headline</span><input value={draft.headline} maxLength={100} onChange={(event) => setDraft({ ...draft, headline: event.target.value })} placeholder="e.g. Backend software engineer" /></label><div className="field"><span>Target role <small>from setup · edit there to change direction</small></span><div className="source-value"><Sparkles size={14} />{effectiveRole || targetRole}</div></div><label className="field"><span>Profile summary <small>Generated locally from public GitHub facts and your target role</small></span><textarea rows={7} value={draft.summary} maxLength={1500} onChange={(event) => setDraft({ ...draft, summary: event.target.value })} placeholder="Describe your work and focus in your own words." /></label><div className="provenance-panel"><span className="provenance-badge github-source"><Github size={10} />GitHub-backed</span><span>This starting draft references only your public profile and selected repositories. It contains no invented dates, achievements or metrics.</span></div></div>}

                {activeSection === 'skills' && <div className="editor-fields"><div className="skill-add-row"><label className="field"><span>Add a skill</span><input value={skillInput} maxLength={60} onChange={(event) => setSkillInput(event.target.value)} onKeyDown={(event) => { if (event.key === 'Enter') { event.preventDefault(); addSkill() } }} placeholder="Type a skill you can confirm" /></label><button className="button-secondary add-skill-button" type="button" onClick={addSkill}><Plus size={15} />Add</button></div>{draft.skills.length === 0 ? <div className="empty-inline"><Sparkles size={16} /><span>No skills yet. Add the ones you can verify from your work.</span></div> : <div className="editable-skills-list">{draft.skills.map((skill, index) => { const evidence = matchingSkillEvidence(skill); return <div className="editable-skill-row" key={`${index}-${skill}`}><span className="skill-drag-handle" aria-hidden="true">⋮⋮</span><div className="editable-skill-copy"><strong><TechLogo name={skill} size={14} />{skill}</strong><span className={`provenance-badge ${evidence ? 'github-source' : 'user-source'}`}>{evidence ? <><Github size={10} />GitHub evidence</> : 'You added'}</span></div><div className="skill-controls"><IconButton label={`Move ${skill} up`} onClick={() => moveSkill(index, -1)}><ArrowUp size={14} /></IconButton><IconButton label={`Move ${skill} down`} onClick={() => moveSkill(index, 1)}><ArrowDown size={14} /></IconButton><IconButton label={`Remove ${skill}`} onClick={() => { if (draft) { setDraft({ ...draft, skills: draft.skills.filter((_, itemIndex) => itemIndex !== index) }); addToast('Skill removed.', 'info') } }}><X size={14} /></IconButton></div></div> })}</div>}<p className="editor-helper">Found from repository language maps, topics, descriptions and available README text. If you add a skill yourself, it is clearly marked until you choose to include it.</p></div>}

                {activeSection === 'projects' && <div className="editor-fields">{draft.projects.length === 0 ? <div className="empty-inline"><Github size={16} /><span>No GitHub projects are included right now.</span><button type="button" className="text-button" onClick={() => goTo('profile')}>Select repositories</button></div> : draft.projects.map((project, projectIndex) => <fieldset className="project-editor-card" key={project.id}><legend className="sr-only">Project {projectIndex + 1}: {project.repoName}</legend><div className="project-editor-top"><span className="provenance-badge github-source"><Github size={10} />GitHub-backed · <a href={project.url} target="_blank" rel="noreferrer">source repo <ExternalLink size={10} /></a></span><button className="text-button remove-project" type="button" onClick={() => removeProject(project.id)}><X size={13} />Remove</button></div><label className="field"><span>Project name</span><input value={project.repoName} maxLength={100} onChange={(event) => updateProject(project.id, { repoName: event.target.value })} /></label><label className="field"><span>Project description</span><textarea rows={2} maxLength={500} value={project.description} onChange={(event) => updateProject(project.id, { description: event.target.value })} placeholder="Add an accurate one-sentence description." /></label>{project.language && <p className="project-fact-line"><Github size={12} />GitHub lists {project.language} as the primary language.</p>}<div className="bullet-editor-label"><span>Project details / bullets</span><span>Check each line before using it.</span></div>{project.bullets.map((bullet, index) => <div className="bullet-row" key={`${project.id}-${index}`}><span className="bullet-handle" aria-hidden="true">•</span><textarea rows={2} value={bullet} maxLength={500} onChange={(event) => updateProjectBullet(project.id, index, event.target.value)} aria-label={`Bullet ${index + 1} for ${project.repoName}`} /><div className="bullet-controls"><IconButton label={`Move bullet ${index + 1} up`} onClick={() => reorderProjectBullet(project.id, index, -1)}><ArrowUp size={13} /></IconButton><IconButton label={`Move bullet ${index + 1} down`} onClick={() => reorderProjectBullet(project.id, index, 1)}><ArrowDown size={13} /></IconButton><IconButton label={`Remove bullet ${index + 1}`} onClick={() => removeProjectBullet(project.id, index)}><X size={13} /></IconButton></div></div>)}<button type="button" className="text-button add-bullet-button" onClick={() => addProjectBullet(project.id)}><Plus size={13} />Add a bullet</button></fieldset>)}</div>}

                {(activeSection === 'experience' || activeSection === 'education' || activeSection === 'certifications') && <div className="editor-fields">{activeFacts.length === 0 && <div className="empty-inline"><span>This section has no user-supplied details yet. Only add facts you can confirm.</span><button type="button" className="text-button" onClick={() => addFact(activeSection === 'experience' ? 'experience' : activeSection === 'education' ? 'education' : 'certification')}><Plus size={13} />Add details</button></div>}{activeFacts.map((fact) => <div className="resume-fact-editor" key={fact.id}><FactEditor fact={fact} label={SECTION_TITLES[activeSection]} onChange={(next) => updateFact(fact.id, next)} onRemove={() => removeFact(fact.id)} /><div className="fact-bullet-editors"><div className="bullet-editor-label"><span>Details / bullets</span><span>User-supplied · review wording</span></div>{fact.bullets.map((bullet, index) => <div className="bullet-row" key={`${fact.id}-${index}`}><span className="bullet-handle" aria-hidden="true">•</span><textarea rows={2} value={bullet} maxLength={600} onChange={(event) => updateFact(fact.id, { ...fact, bullets: fact.bullets.map((item, bulletIndex) => bulletIndex === index ? event.target.value : item) })} aria-label={`Detail ${index + 1} for ${fact.title || SECTION_TITLES[activeSection]}`} /><div className="bullet-controls"><IconButton label={`Move detail ${index + 1} up`} onClick={() => reorderBullet(fact.id, index, -1)}><ArrowUp size={13} /></IconButton><IconButton label={`Move detail ${index + 1} down`} onClick={() => reorderBullet(fact.id, index, 1)}><ArrowDown size={13} /></IconButton><IconButton label={`Remove detail ${index + 1}`} onClick={() => removeFactBullet(fact.id, index)}><X size={13} /></IconButton></div></div>)}<button className="text-button add-bullet-button" type="button" onClick={() => addFactBullet(fact.id)}><Plus size={13} />Add a detail</button></div></div>)}<button type="button" className="button-secondary add-fact-button" onClick={() => addFact(activeSection === 'experience' ? 'experience' : activeSection === 'education' ? 'education' : 'certification')}><Plus size={15} />Add {activeSection === 'experience' ? 'experience' : activeSection === 'education' ? 'education' : 'certification'}</button></div>}

              </section>

              <aside className="preview-panel" aria-label="Live resume preview">
                <div className="preview-panel-head"><div><span className="eyebrow">LIVE PREVIEW</span><h2>{TEMPLATE_TITLES[template].title}</h2></div><button type="button" className="preview-print-icon" onClick={handlePrint} aria-label="Print or save resume as PDF"><Printer size={16} /></button></div>
                <div className="preview-scroll"><ResumeSheetScale><ResumePreview profile={analysis.profile} draft={draft} template={template} visibleSections={visibleSections} /></ResumeSheetScale></div>
                <div className="preview-caveat"><CheckCircle2 size={14} /><p>Preview updates as you edit. Review every claim before sharing.</p></div>
              </aside>
            </div>

            <div className="editor-bottom-bar"><span className="editor-bottom-note"><span className="provenance-badge github-source"><Github size={10} />GitHub-backed</span><span className="provenance-badge user-source">You supplied</span><span>Local draft · no server</span></span><button type="button" className="button-primary" onClick={handlePrint}><Download size={15} />Print / Save as PDF</button></div>
            {!saveAvailable && <p className="save-warning" role="status">Your browser could not save this draft locally (storage may be full or disabled). Your current edits remain on this page until you leave.</p>}
          </div>
        )}
      </main>

      <footer className="app-footer"><div className="page-width"><span className="app-footer-brand"><img src="/logo.svg" alt="" width={18} height={16} />Cold Coffee</span><span><Github size={13} />Uses GitHub public API · no account or private server</span><span>Always review before you share.</span></div></footer>

      <div
        className={`pointer-events-none fixed inset-x-0 bottom-[max(12px,env(safe-area-inset-bottom))] z-40 flex justify-center px-3 transition-[opacity,translate] duration-200 ease-out md:bottom-5 print:hidden ${screen === 'landing' && dockHidden ? 'md:translate-y-8 md:opacity-0' : 'translate-y-0 opacity-100'}`}
        aria-hidden={screen === 'landing' && dockHidden ? true : undefined}
        inert={screen === 'landing' && dockHidden ? true : undefined}
      >
        <FloatingDock items={dockItems} showMobile={mobileDockVisible} />
      </div>

      {toast && <div className={`toast toast-${toast.kind}`} role="status" aria-live="polite"><span className="toast-icon">{toast.kind === 'success' ? <CheckCircle2 size={17} /> : toast.kind === 'error' ? <CircleHelp size={17} /> : <Sparkles size={16} />}</span><span>{toast.message}</span><button type="button" onClick={() => setToast(null)} aria-label="Dismiss notification"><X size={15} /></button></div>}
      {analysis && draft && <div className="print-area"><ResumePreview profile={analysis.profile} draft={draft} template={template} visibleSections={visibleSections} /></div>}
    </div>
  )
}
