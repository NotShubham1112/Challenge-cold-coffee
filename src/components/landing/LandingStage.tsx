import { TechLogo } from "@/components/TechLogo";

const EXAMPLE_REPOS = [
  { name: "query-engine", language: "TypeScript", line: "Query planner and execution engine." },
  { name: "schema-migrator", language: "Go", line: "Generates and verifies schema migrations." },
  { name: "trace-viewer", language: "Rust", line: "Terminal viewer for distributed traces." },
];

export function LandingStage() {
  return (
    <div
      className="lp-stage"
      role="img"
      aria-label="Preview: three public repositories on the left become three resume entries on the right."
    >
      <div className="lp-stage-source">
        <p className="lp-stage-label">Repositories</p>
        <ul>
          {EXAMPLE_REPOS.map((repo) => (
            <li key={repo.name}>
              <TechLogo name={repo.language} size={14} />
              <span className="lp-stage-name">{repo.name}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="lp-stage-doc">
        <p className="lp-stage-label">Resume</p>
        <ul>
          {EXAMPLE_REPOS.map((repo) => (
            <li key={repo.name}>
              <span className="lp-stage-name">{repo.name}</span>
              <span className="lp-stage-line">{repo.line}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
