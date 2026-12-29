"use client";

import {
  ArrowRight,
  ArrowUpRight,
  Check,
  FileText,
  FolderGit2,
  Github,
  LockKeyhole,
  Search,
} from "lucide-react";
import { useRef } from "react";

import { TechLogo } from "@/components/TechLogo";
import { PointerHighlight } from "@/components/ui/pointer-highlight";
import { AnimatedBeam } from "@/components/ui/animated-beam";

const STEPS = [
  {
    index: "01",
    title: "Connect GitHub",
    body: "Enter a username. Public repositories, languages and READMEs become your evidence.",
  },
  {
    index: "02",
    title: "Choose your evidence",
    body: "Pick the projects that belong on your resume and see the skills they actually support.",
  },
  {
    index: "03",
    title: "Build your resume",
    body: "Generate a draft, edit every line, preview it live and export a clean document.",
  },
];

const SHOWCASE_REPOS = [
  { name: "query-engine", language: "TypeScript", evidence: "README + 4 topics", selected: true },
  { name: "schema-migrator", language: "Go", evidence: "README + language bytes", selected: true },
  { name: "trace-viewer", language: "Rust", evidence: "Repository metadata", selected: false },
];

const EDITOR_SECTIONS = ["Summary", "Skills", "Selected projects", "Experience"];

function StepArtConnect() {
  return (
    <div className="m-art">
      <div className="m-art-search">
        <Github size={13} aria-hidden="true" />
        <span className="m-art-prefix">github.com /</span>
        <span className="m-art-value">your-handle</span>
      </div>
      <ul className="m-art-repos">
        {SHOWCASE_REPOS.map((repo) => (
          <li key={repo.name}>
            <TechLogo name={repo.language} size={14} />
            <span className="m-art-repo-name">{repo.name}</span>
            <span className="m-art-repo-lang">{repo.language}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function StepArtEvidence() {
  return (
    <div className="m-art">
      <div className="m-art-repos">
        {SHOWCASE_REPOS.slice(0, 2).map((repo) => (
          <div className="m-art-check-row" key={repo.name}>
            <span className="m-repo-check" data-selected="true" aria-hidden="true">
              <Check size={10} strokeWidth={3} />
            </span>
            <span className="m-art-repo-name">{repo.name}</span>
            <span className="m-chip">{repo.evidence}</span>
          </div>
        ))}
      </div>
      <div className="m-art-skills">
        {["TypeScript", "Go", "PostgreSQL", "Docker", "React"].map((skill) => (
          <span className="m-art-skill" key={skill}>
            <TechLogo name={skill} size={13} />
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}

function StepArtResume() {
  return (
    <div className="m-art m-art-paper">
      <span className="m-art-paper-name" />
      <span className="m-art-paper-role" />
      <div className="m-art-paper-block">
        <span className="m-art-paper-label" />
        <span className="m-art-line wide" />
        <span className="m-art-line" />
        <span className="m-art-line short" />
      </div>
      <div className="m-art-paper-chips">
        {["TypeScript", "Go", "Rust"].map((skill) => (
          <span key={skill}>
            <TechLogo name={skill} size={11} />
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}

export function LandingSections({ onStart }: { onStart: () => void }) {
  const beamContainerRef = useRef<HTMLDivElement>(null);
  const sourceRef = useRef<HTMLDivElement>(null);
  const sourceRef2 = useRef<HTMLDivElement>(null);
  const sourceRef3 = useRef<HTMLDivElement>(null);
  const hubRef = useRef<HTMLDivElement>(null);
  const outputRef = useRef<HTMLDivElement>(null);

  return (
    <>
      {/* The problem */}
      <section id="problem" aria-labelledby="problem-heading" className="m-section page-width">
        <div className="m-problem">
          <h2 id="problem-heading" className="m-title-xl">
            You&apos;ve built things.
            <br />
            Can your resume prove it?
          </h2>
          <div className="m-problem-body">
            <p className="m-lede">
              Your GitHub holds projects, code, experiments and technical decisions. Turning that
              into a resume takes hours of manual rewriting &mdash; and it still ends up sounding
              like a template.
            </p>
            <p className="m-statement">Your work deserves better representation.</p>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" aria-labelledby="process-heading" className="m-section page-width">
        <div className="m-center-head">
          <h2 id="process-heading" className="m-title-center">
            From profile to resume,
            <br />
            in three steps.
          </h2>
        </div>
        <ol className="m-step-grid">
          {STEPS.map((step, index) => (
            <li className="m-step-tile" key={step.index}>
              <div className="m-step-copy">
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </div>
              <div className="m-step-art">
                {index === 0 ? <StepArtConnect /> : index === 1 ? <StepArtEvidence /> : <StepArtResume />}
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Product showcase */}
      <section id="showcase" aria-labelledby="showcase-heading" className="m-section page-width">
        <div className="m-showcase-head">
          <h2 id="showcase-heading" className="m-title-xl">
            Every project has
            <br />
            something worth showing.
          </h2>
          <p className="m-lede">
            Not another template generator. Explore your repositories, inspect the evidence and
            shape the final document yourself.
          </p>
        </div>

        <div className="m-showcase-grid">
          <figure className="m-figure">
            <div className="m-frame">
              <div className="m-frame-head">
                <span className="m-frame-title">
                  <FolderGit2 size={14} aria-hidden="true" />
                  Repository discovery
                </span>
                <span className="m-frame-flag">Public evidence</span>
              </div>
              <div className="m-frame-body">
                <div className="m-search-row">
                  <Search size={14} aria-hidden="true" />
                  <span>Filter by name, language or topic</span>
                </div>
                {SHOWCASE_REPOS.map((repo) => (
                  <div className="m-repo-row" key={repo.name}>
                    <span
                      className="m-repo-check"
                      data-selected={repo.selected ? "true" : "false"}
                      aria-hidden="true"
                    >
                      {repo.selected ? <Check size={10} strokeWidth={3} /> : null}
                    </span>
                    <span className="m-repo-name">{repo.name}</span>
                    <span className="m-repo-meta">
                      <TechLogo name={repo.language} size={15} />
                      {repo.language}
                      <span className="m-chip">{repo.evidence}</span>
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <figcaption>
              Select what belongs on your resume. Every project keeps the evidence it came from.
            </figcaption>
          </figure>

          <figure className="m-figure">
            <div className="m-frame">
              <div className="m-frame-head">
                <span className="m-frame-title">
                  <FileText size={14} aria-hidden="true" />
                  Resume editing and preview
                </span>
                <span className="m-frame-flag">Selectable text</span>
              </div>
              <div className="m-frame-body">
                <div className="m-editor-grid">
                  <div className="m-editor-nav">
                    {EDITOR_SECTIONS.map((section) => (
                      <span
                        key={section}
                        data-active={section === "Selected projects" ? "true" : "false"}
                      >
                        {section}
                      </span>
                    ))}
                  </div>
                  <div className="m-paper-mock">
                    <div className="m-paper-mock-head">
                      <span className="m-paper-mock-role">Software Engineer</span>
                      <span className="m-paper-provenance">
                        <Github size={10} aria-hidden="true" />
                        GitHub-backed
                      </span>
                    </div>
                    <p>Selected projects</p>
                    <p>query-engine &mdash; typed SQL parser and planner built in TypeScript.</p>
                    <p>schema-migrator &mdash; zero-downtime migration CLI written in Go.</p>
                    <div className="m-paper-mock-chips">
                      {["TypeScript", "Go", "Rust"].map((skill) => (
                        <span key={skill}>
                          <TechLogo name={skill} size={11} />
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <figcaption>
              Edit the wording, keep the source labels, and export a document you can stand behind.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Evidence band */}
      <section id="trust" aria-labelledby="trust-heading" className="m-band">
        <div className="page-width">
          <div className="m-center-head">
            <h2 id="trust-heading" className="m-title-center">
              Evidence over exaggeration.
            </h2>
            <p className="m-lede-center">
              Your resume should represent what you&apos;ve actually built, not what a tool assumes
              you know.
            </p>
          </div>

          <div className="m-beam-container" ref={beamContainerRef}>
            {/* Source nodes */}
            <div className="m-beam-source">
              <div className="m-beam-node" ref={sourceRef}>
                <Github size={24} aria-hidden="true" />
                <span>GitHub repos</span>
              </div>
              <div className="m-beam-node" ref={sourceRef2}>
                <FolderGit2 size={24} aria-hidden="true" />
                <span>Repository evidence</span>
              </div>
              <div className="m-beam-node" ref={sourceRef3}>
                <Search size={24} aria-hidden="true" />
                <span>Inferred skills</span>
              </div>
            </div>

            {/* Hub */}
            <div className="m-beam-hub" ref={hubRef}>
              <span className="m-beam-hub-label">Your resume</span>
            </div>

            {/* Output */}
            <div className="m-beam-output">
              <div className="m-beam-node" ref={outputRef}>
                <FileText size={24} aria-hidden="true" />
                <span>Exported document</span>
              </div>
            </div>

            {/* Beams */}
            <AnimatedBeam
              containerRef={beamContainerRef}
              fromRef={sourceRef}
              toRef={hubRef}
              duration={4}
              pathColor="var(--cc-ink-soft)"
              pathWidth={1.5}
              pathOpacity={0.2}
              gradientStartColor="var(--cc-ink)"
              gradientStopColor="var(--cc-ink-soft)"
              curvature={30}
            />
            <AnimatedBeam
              containerRef={beamContainerRef}
              fromRef={sourceRef2}
              toRef={hubRef}
              duration={4}
              delay={0.2}
              pathColor="var(--cc-ink-soft)"
              pathWidth={1.5}
              pathOpacity={0.2}
              gradientStartColor="var(--cc-ink)"
              gradientStopColor="var(--cc-ink-soft)"
              curvature={0}
            />
            <AnimatedBeam
              containerRef={beamContainerRef}
              fromRef={sourceRef3}
              toRef={hubRef}
              duration={4}
              delay={0.4}
              pathColor="var(--cc-ink-soft)"
              pathWidth={1.5}
              pathOpacity={0.2}
              gradientStartColor="var(--cc-ink)"
              gradientStopColor="var(--cc-ink-soft)"
              curvature={-30}
            />
            <AnimatedBeam
              containerRef={beamContainerRef}
              fromRef={hubRef}
              toRef={outputRef}
              duration={4}
              delay={0.6}
              pathWidth={1.5}
              pathOpacity={0.2}
              gradientStartColor="var(--cc-ink)"
              gradientStopColor="var(--cc-ink-soft)"
              curvature={0}
            />
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section aria-labelledby="close-heading" className="m-section m-close-section page-width">
        <div className="m-close-center">
          <div id="close-heading" role="heading" aria-level={2} className="m-title-xl">
            Make your{" "}
            <PointerHighlight
              containerClassName="inline-block align-middle"
              rectangleClassName="bg-[var(--cc-subtle)] border-[var(--cc-line-strong)] dark:bg-neutral-800 dark:border-neutral-600"
            >
              <span className="relative z-10 inline-block px-[0.2em] pb-[0.06em]">work speak.</span>
            </PointerHighlight>
          </div>
          <p className="m-lede">
            Your next resume starts with what you&apos;ve already built.
          </p>
          <div className="m-close-actions">
            <button type="button" className="button-primary button-pill" onClick={onStart}>
              Build my resume
              <ArrowUpRight size={15} aria-hidden="true" />
            </button>
            <a className="m-text-link" href="#how-it-works">
              See how it works
              <ArrowRight size={14} aria-hidden="true" />
            </a>
          </div>
          <p className="api-note m-close-note">
            <LockKeyhole size={13} aria-hidden="true" />
            Free to start. Public GitHub data only; the anonymous API is rate-limited.
          </p>
        </div>
      </section>

      <footer className="site-footer">
        <div className="page-width site-footer-inner">
          <div className="site-footer-top">
            <span className="site-footer-brand">
              {/* eslint-disable-next-line @next/next/no-img-element -- bundled brand mark */}
              <img src="/logo.svg" alt="" width={26} height={23} />
              Resume Enchantment
            </span>
            <nav className="site-footer-links" aria-label="Footer">
              <a href="#problem">Problem</a>
              <a href="#how-it-works">How it works</a>
              <a href="#showcase">Product</a>
              <a href="#trust">Evidence</a>
              <span className="site-footer-divider" aria-hidden="true" />
              <a
                href="https://github.com/NotShubham1112/Challenge-cold-coffee"
                aria-label="Resume Enchantment on GitHub"
                className="site-footer-icon"
              >
                <Github size={16} aria-hidden="true" />
              </a>
            </nav>
          </div>
          <p className="site-footer-meta">
            &copy; 2026 Resume Enchantment. Public GitHub data only &mdash; review every line before
            you share.
          </p>
          <div className="site-footer-wordmark" aria-hidden="true">
            <span>Resume Enchantment</span>
          </div>
        </div>
      </footer>
    </>
  );
}
