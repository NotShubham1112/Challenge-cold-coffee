import { CheckCircle2, FileText, Github } from "lucide-react";

import { Dither } from "@/components/ui/dither";

const STAGE_DITHER = [
  "var(--dither-accent-low)",
  "var(--dither-accent-mid)",
  "var(--dither-accent-high)",
] as const;

const EXAMPLE_REPOS = [
  { name: "query-engine", meta: "TypeScript · README + topics" },
  { name: "schema-migrator", meta: "Go · language bytes" },
  { name: "trace-viewer", meta: "Rust · repository metadata" },
];

/**
 * The hero preview: public GitHub evidence on one side, the resume built from
 * it on the other. Dither frames the composition and never sits under text.
 */
export function LandingStage() {
  return (
    <div className="landing-visual">
      <div className="landing-stage">
        <Dither
          pattern="horizon"
          colors={STAGE_DITHER}
          dotSize={1}
          intensity={0.5}
          speed={0}
          interactive={false}
          className="landing-stage-dither"
        />
        <div className="landing-stage-inner">
          <figure className="stage-card stage-card-source">
            <figcaption className="stage-card-head">
              <Github size={13} aria-hidden="true" />
              <span>GitHub profile</span>
              <span className="stage-card-flag">Public</span>
            </figcaption>
            <p className="stage-card-title">Your projects</p>
            <p className="stage-card-sub">Repositories, code and languages.</p>
            <ul className="stage-repo-list">
              {EXAMPLE_REPOS.map((repo) => (
                <li key={repo.name}>
                  <span className="stage-repo-name">{repo.name}</span>
                  <span className="stage-repo-meta">{repo.meta}</span>
                </li>
              ))}
            </ul>
            <dl className="stage-card-facts">
              <div>
                <dt>Project evidence</dt>
                <dd>README, topics, metadata</dd>
              </div>
              <div>
                <dt>Technical skills</dt>
                <dd>Only where your work supports it</dd>
              </div>
            </dl>
          </figure>

          <figure className="stage-card stage-card-resume">
            <figcaption className="stage-card-head">
              <FileText size={13} aria-hidden="true" />
              <span>Resume preview</span>
              <span className="stage-card-flag">Selectable text</span>
            </figcaption>
            <p className="stage-card-title">Your resume</p>
            <div className="stage-paper">
              <p className="stage-paper-role">Software Engineer</p>
              <div className="stage-paper-block">
                <p className="stage-paper-label">Experience &amp; projects</p>
                <span className="stage-paper-line wide" />
                <span className="stage-paper-line" />
                <span className="stage-paper-line short" />
              </div>
              <div className="stage-paper-block">
                <p className="stage-paper-label">Skills and achievements</p>
                <div className="stage-paper-tags">
                  <span>TypeScript</span>
                  <span>Go</span>
                  <span>Rust</span>
                </div>
              </div>
              <p className="stage-paper-source">
                <CheckCircle2 size={11} aria-hidden="true" />
                Every line stays editable
              </p>
            </div>
          </figure>
        </div>
      </div>
      <p className="stage-caption">
        Illustrative preview. Your own repositories, evidence and resume appear here.
      </p>
    </div>
  );
}
