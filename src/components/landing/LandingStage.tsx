import { CheckCircle2, FileText, Github, LockKeyhole } from "lucide-react";

import { TechLogo } from "@/components/TechLogo";

const EXAMPLE_REPOS = [
  { name: "query-engine", language: "TypeScript", meta: "README + topics" },
  { name: "schema-migrator", language: "Go", meta: "Language bytes" },
  { name: "trace-viewer", language: "Rust", meta: "Repository metadata" },
];

const EXAMPLE_SKILLS = ["TypeScript", "Go", "Rust", "React"];

/**
 * The hero preview: an app window showing public GitHub evidence on one side
 * and the resume built from it on the other.
 */
export function LandingStage() {
  return (
    <div className="landing-stage">
      <div className="stage-chrome" aria-hidden="true">
        <span className="stage-dots"><i /><i /><i /></span>
        <span className="stage-url">
          <LockKeyhole size={11} />
          resumeenchantment.app
          <span className="stage-url-path">/review</span>
        </span>
      </div>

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
                <span className="stage-repo-meta">
                  <TechLogo name={repo.language} size={13} />
                  {repo.language}
                </span>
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
              <p className="stage-paper-label">Selected projects</p>
              <span className="stage-paper-line wide" />
              <span className="stage-paper-line" />
              <span className="stage-paper-line short" />
            </div>
            <div className="stage-paper-block">
              <p className="stage-paper-label">Skills and achievements</p>
              <div className="stage-paper-tags">
                {EXAMPLE_SKILLS.map((skill) => (
                  <span key={skill}>
                    <TechLogo name={skill} size={11} />
                    {skill}
                  </span>
                ))}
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
  );
}
