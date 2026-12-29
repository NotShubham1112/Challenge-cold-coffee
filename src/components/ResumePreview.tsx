import type { ReactNode } from 'react'
import { Github, MapPin } from 'lucide-react'
import type { GitHubProfile } from '../lib/github'
import type { ResumeDraft, ResumeSection, ResumeTemplate, UserFact } from '../lib/resume'

const SECTION_LABELS: Record<ResumeSection, string> = {
  summary: 'Profile', skills: 'Skills', projects: 'Selected projects',
  experience: 'Experience', education: 'Education', certifications: 'Certifications',
}

type Props = {
  profile: GitHubProfile
  draft: ResumeDraft
  template: ResumeTemplate
  visibleSections: Record<ResumeSection, boolean>
}

function Section({ id, children }: { id: ResumeSection; children: ReactNode }) {
  return <section className={`resume-section resume-${id}`}>
    <h2 className="resume-section-heading">{SECTION_LABELS[id]}</h2>
    {children}
  </section>
}

function BulletList({ items }: { items: string[] }) {
  const nonEmpty = items.map((item) => item.trim()).filter(Boolean)
  return nonEmpty.length ? <ul className="resume-bullets">{nonEmpty.map((item, index) => <li key={`${index}-${item}`}>{item}</li>)}</ul> : null
}

function FactEntry({ fact }: { fact: UserFact }) {
  return (
    <div className="resume-entry">
      <div className="resume-entry-topline">
        <div className="resume-entry-main">
          <h3>{fact.title || 'Untitled'}</h3>
          {fact.organization && <p className="resume-organization">{fact.organization}</p>}
        </div>
        <div className="resume-entry-meta">
          {fact.dates && <span>{fact.dates}</span>}
          {fact.location && <span>{fact.location}</span>}
        </div>
      </div>
      <BulletList items={fact.bullets} />
    </div>
  )
}

function ContactLine({ profile }: { profile: GitHubProfile }) {
  return <div className="resume-contact-line">
    {profile.location && <span><MapPin size={11} aria-hidden="true" />{profile.location}</span>}
    <a href={profile.html_url} target="_blank" rel="noreferrer"><Github size={11} aria-hidden="true" />github.com/{profile.login}</a>
    {profile.blog && <span className="resume-blog">{profile.blog.replace(/^https?:\/\//, '')}</span>}
  </div>
}

export default function ResumePreview({ profile, draft, template, visibleSections }: Props) {
  const experience = draft.facts.filter((fact) => fact.kind === 'experience')
  const education = draft.facts.filter((fact) => fact.kind === 'education')
  const certifications = draft.facts.filter((fact) => fact.kind === 'certification')
  const personName = profile.name?.trim() || profile.login

  const header = (
    <header className="resume-header">
      <p className="resume-overline">{template === 'technical' ? 'CV / PUBLIC PROFILE' : 'CURRICULUM VITAE'}</p>
      <h1>{personName}</h1>
      {draft.headline && <p className="resume-headline">{draft.headline}</p>}
      <ContactLine profile={profile} />
    </header>
  )

  const summary = visibleSections.summary && draft.summary.trim() && (
    <Section id="summary"><p className="resume-summary">{draft.summary}</p></Section>
  )
  const skills = visibleSections.skills && draft.skills.length > 0 && (
    <Section id="skills"><div className="resume-skills">{draft.skills.filter(Boolean).map((skill, index) => <span key={`${index}-${skill}`}>{skill}</span>)}</div></Section>
  )
  const projects = visibleSections.projects && draft.projects.length > 0 && (
    <Section id="projects">
      {draft.projects.map((project) => (
        <article className="resume-entry resume-project" key={project.id}>
          <div className="resume-entry-topline">
            <div className="resume-entry-main">
              <h3>{project.repoName || 'Untitled project'}</h3>
              {project.description && <p className="resume-organization">{project.description}</p>}
            </div>
            {project.language && <div className="resume-entry-meta"><span>{project.language}</span></div>}
          </div>
          <BulletList items={project.bullets.filter((bullet) => bullet.trim().toLocaleLowerCase() !== project.description.trim().toLocaleLowerCase())} />
          {project.url.startsWith('https://github.com/') && <a className="resume-project-link" href={project.url} target="_blank" rel="noreferrer">github.com/{project.url.slice('https://github.com/'.length)}</a>}
        </article>
      ))}
    </Section>
  )
  const work = visibleSections.experience && experience.length > 0 && (
    <Section id="experience">{experience.map((fact) => <FactEntry fact={fact} key={fact.id} />)}</Section>
  )
  const educationSection = visibleSections.education && education.length > 0 && (
    <Section id="education">{education.map((fact) => <FactEntry fact={fact} key={fact.id} />)}</Section>
  )
  const certificationsSection = visibleSections.certifications && certifications.length > 0 && (
    <Section id="certifications">{certifications.map((fact) => <FactEntry fact={fact} key={fact.id} />)}</Section>
  )

  return (
    <article className={`resume-paper template-${template}`} aria-label={`${template} resume preview`}>
      {template === 'modern' ? (
        <>
          <aside className="resume-sidebar">
            <p className="resume-sidebar-kicker">COLD COFFEE / RESUME</p>
            <h1>{personName}</h1>
            {draft.headline && <p className="resume-headline">{draft.headline}</p>}
            <ContactLine profile={profile} />
            {skills && <div className="modern-skills-wrap">{skills}</div>}
          </aside>
          <div className="resume-main-column">
            <p className="resume-overline">CURRICULUM VITAE</p>
            {summary}{projects}{work}{educationSection}{certificationsSection}
          </div>
        </>
      ) : (
        <>
          {header}
          <div className="resume-content-column">
            {summary}{skills}{projects}{work}{educationSection}{certificationsSection}
          </div>
        </>
      )}
    </article>
  )
}
