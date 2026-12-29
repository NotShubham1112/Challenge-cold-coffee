import { TechLogo } from "@/components/TechLogo";

const EXAMPLE_REPOS = [
  { name: "query-engine", language: "TypeScript", line: "Query planner and execution engine." },
  { name: "schema-migrator", language: "Go", line: "Generates and verifies schema migrations." },
  { name: "trace-viewer", language: "Rust", line: "Terminal viewer for distributed traces." },
];

const EXAMPLE_SKILLS = ["TypeScript", "Go", "Rust", "React"];

/**
 * The hero preview: public GitHub projects on the left, the resume they
 * become on the right, separated by a single rule on plain paper.
 */
export function LandingStage() {
  return (
    <div
      className="landing-stage"
      role="img"
      aria-label="Illustrative preview: public GitHub repositories on the left, and the resume document built from them on the right."
    >
      <div className="landing-stage-inner">
        <div className="stage-source">
          <p className="stage-heading">Public repositories</p>
          <ul className="stage-repo-list">
            {EXAMPLE_REPOS.map((repo) => (
              <li key={repo.name}>
                <span className="stage-repo-name">{repo.name}</span>
                <span className="stage-repo-lang">
                  <TechLogo name={repo.language} size={13} />
                  {repo.language}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="stage-doc">
          <article className="stage-doc-sheet">
            <header className="stage-doc-head">
              <p className="stage-doc-role">Software Engineer</p>
              <p className="stage-doc-meta">github.com/you</p>
            </header>

            <section className="stage-doc-block">
              <p className="stage-doc-label">Projects</p>
              <ul className="stage-doc-list">
                {EXAMPLE_REPOS.map((repo) => (
                  <li key={repo.name}>
                    <div className="stage-doc-row">
                      <span className="stage-doc-name">{repo.name}</span>
                      <span className="stage-doc-lang">{repo.language}</span>
                    </div>
                    <p className="stage-doc-line">{repo.line}</p>
                  </li>
                ))}
              </ul>
            </section>

            <section className="stage-doc-block">
              <p className="stage-doc-label">Skills</p>
              <p className="stage-doc-skills">{EXAMPLE_SKILLS.join(" · ")}</p>
            </section>
          </article>
        </div>
      </div>
    </div>
  );
}
