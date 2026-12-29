"use client";

import {
  ArrowUpRight,
  Check,
  FileText,
  FolderGit2,
  Github,
  LockKeyhole,
  Search,
  ShieldCheck,
} from "lucide-react";

import { Dither } from "@/components/ui/dither";

const CLOSE_DITHER = [
  "var(--dither-accent-low)",
  "var(--dither-accent-mid)",
  "var(--dither-accent-high)",
] as const;

const STEPS = [
  {
    index: "01",
    title: "Connect GitHub",
    body: "Analyze your public repositories and profile.",
  },
  {
    index: "02",
    title: "Choose your evidence",
    body: "Select projects and review the skills supported by your work.",
  },
  {
    index: "03",
    title: "Build your resume",
    body: "Generate, edit, preview and export your resume.",
  },
];

const TRUST_POINTS = [
  "GitHub-derived information remains distinguishable.",
  "Inferred skills are not presented as verified facts.",
  "You control the final wording.",
  "You can edit before exporting.",
];

const SHOWCASE_REPOS = [
  { name: "query-engine", language: "TypeScript", evidence: "README + 4 topics", selected: true },
  { name: "schema-migrator", language: "Go", evidence: "README + language bytes", selected: true },
  { name: "trace-viewer", language: "Rust", evidence: "Repository metadata", selected: false },
];

const EDITOR_SECTIONS = ["Summary", "Skills", "Selected projects", "Experience"];

function Kicker({ children }: { children: string }) {
  return (
    <p className="eyebrow m-kicker">
      <span className="eyebrow-rule" aria-hidden="true" />
      {children}
    </p>
  );
}

export function LandingSections({ onStart }: { onStart: () => void }) {
  return (
    <>
      {/* 03 — The problem */}
      <section id="problem" aria-labelledby="problem-heading" className="m-section page-width">
        <div className="m-problem">
          <div>
            <Kicker>The problem</Kicker>
            <h2 id="problem-heading" className="m-title">
              You&apos;ve built things. But can your resume prove it?
            </h2>
          </div>
          <div>
            <p className="m-lede">
              Your GitHub contains projects, code, experiments and technical decisions. Turning
              that into a compelling resume takes hours of manual work.
            </p>
            <p className="m-statement">Your work deserves better representation.</p>
          </div>
        </div>
      </section>

      {/* 04 — How it works */}
      <section id="how-it-works" aria-labelledby="process-heading" className="m-section page-width">
        <div>
          <Kicker>How it works</Kicker>
          <h2 id="process-heading" className="m-title">
            From repositories to a resume.
          </h2>
          <p className="m-lede">Three steps. One better resume.</p>
        </div>
        <div className="m-process">
          {STEPS.map((step) => (
            <article className="m-step" key={step.index}>
              <span className="m-step-index">{step.index}</span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </article>
          ))}
        </div>
      </section>

      {/* 05 — Product showcase */}
      <section id="showcase" aria-labelledby="showcase-heading" className="m-section page-width">
        <div>
          <Kicker>Product</Kicker>
          <h2 id="showcase-heading" className="m-title">
            Every project has something worth showing.
          </h2>
          <p className="m-lede">
            Not another resume template generator. Explore your repositories, inspect the evidence
            and shape the final document yourself.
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
                    <p>query-engine — typed SQL parser and planner built in TypeScript.</p>
                    <p>schema-migrator — zero-downtime migration CLI written in Go.</p>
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

      {/* 06 — Trust and evidence */}
      <section id="trust" aria-labelledby="trust-heading" className="m-section page-width">
        <div>
          <Kicker>Evidence</Kicker>
          <h2 id="trust-heading" className="m-title">
            Evidence over exaggeration.
          </h2>
          <p className="m-lede">
            Your resume should represent what you&apos;ve actually built, not what an AI assumes
            you know.
          </p>
        </div>
        <ul className="m-trust-grid">
          {TRUST_POINTS.map((point) => (
            <li className="m-trust-item" key={point}>
              <ShieldCheck size={18} aria-hidden="true" />
              <p>{point}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* 07 — Closing CTA */}
      <section aria-labelledby="close-heading" className="m-section page-width">
        <div className="m-close">
          <div className="m-close-copy">
            <Kicker>Start here</Kicker>
            <h2 id="close-heading">Make your work speak.</h2>
            <p className="m-lede">Your next resume starts with what you&apos;ve already built.</p>
            <div className="m-close-actions">
              <button type="button" className="button-primary" onClick={onStart}>
                Build my resume
                <ArrowUpRight size={15} aria-hidden="true" />
              </button>
            </div>
            <p className="api-note">
              <LockKeyhole size={13} aria-hidden="true" />
              Free to start. Public GitHub data only; the anonymous API is rate-limited.
            </p>
          </div>
          <div className="m-close-art">
            <Dither
              pattern="eclipse"
              colors={CLOSE_DITHER}
              dotSize={1}
              intensity={0.42}
              speed={0}
              interactive={false}
            />
          </div>
        </div>
      </section>

      <footer className="landing-site-footer">
        <div className="page-width landing-site-footer-inner">
          <span className="m-footer-brand">
            cold coffee<span className="brand-period">.</span>
          </span>
          <span className="m-footer-tagline">Proof in. Resume out.</span>
          <span className="m-footer-note">
            Public GitHub data only · Review every line before you share
          </span>
        </div>
      </footer>
    </>
  );
}
