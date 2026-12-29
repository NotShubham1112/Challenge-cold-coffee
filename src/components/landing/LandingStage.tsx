"use client";

import { TechLogo } from "@/components/TechLogo";
import { useEffect, useRef, useState } from "react";

const EXAMPLE_REPOS = [
  { name: "query-engine", language: "TypeScript", line: "Query planner and execution engine." },
  { name: "schema-migrator", language: "Go", line: "Generates and verifies schema migrations." },
  { name: "trace-viewer", language: "Rust", line: "Terminal viewer for distributed traces." },
];

const EXAMPLE_SKILLS = ["TypeScript", "Go", "Rust", "React"];

const TYPE_CHARS_PER_SECOND = 44;
const LINE_PAUSE_MS = 650;
const CYCLE_PAUSE_MS = 1700;
const RESTART_DELAY_MS = 900;

const TOTAL_CHARS = EXAMPLE_REPOS.reduce((sum, repo) => sum + repo.line.length, 0);

type StageView = { activeIndex: number; typed: number };
const COMPLETE_VIEW: StageView = { activeIndex: EXAMPLE_REPOS.length, typed: 0 };

/**
 * The hero preview: public GitHub projects on the left, the resume they
 * become on the right, separated by a single rule on plain paper. The
 * document types itself out in a loop so the preview reads like a live draft.
 */
export function LandingStage() {
  const [view, setView] = useState<StageView>(COMPLETE_VIEW);
  const viewRef = useRef(view);
  viewRef.current = view;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let started = false;
    let index = 0;
    let chars = 0;
    let holdingUntil = 0;
    let last = performance.now();
    let restartAt = 0;

    const publish = (next: StageView) => {
      const current = viewRef.current;
      if (current.activeIndex === next.activeIndex && current.typed === next.typed) return;
      viewRef.current = next;
      setView(next);
    };

    const tick = (now: number) => {
      const delta = Math.min(64, now - last) / 1000;
      last = now;

      if (!started) {
        started = true;
        publish({ activeIndex: 0, typed: 0 });
      }

      if (restartAt) {
        if (now >= restartAt) {
          restartAt = 0;
          index = 0;
          chars = 0;
          holdingUntil = 0;
          publish({ activeIndex: 0, typed: 0 });
        }
      } else if (now >= holdingUntil) {
        const line = EXAMPLE_REPOS[index].line;
        chars += delta * TYPE_CHARS_PER_SECOND;
        if (chars >= line.length) {
          chars = line.length;
          publish({ activeIndex: index, typed: line.length });
          if (index === EXAMPLE_REPOS.length - 1) {
            publish(COMPLETE_VIEW);
            restartAt = now + CYCLE_PAUSE_MS;
          } else {
            holdingUntil = now + LINE_PAUSE_MS;
            index += 1;
            chars = 0;
          }
        } else {
          publish({ activeIndex: index, typed: Math.floor(chars) });
        }
      }

      raf = requestAnimationFrame(tick);
    };

    restartAt = performance.now() + RESTART_DELAY_MS;
    last = restartAt;
    raf = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(raf);
  }, []);

  const completedChars = EXAMPLE_REPOS.slice(0, Math.min(view.activeIndex, EXAMPLE_REPOS.length)).reduce(
    (sum, repo) => sum + repo.line.length,
    0,
  );
  const activeTyped = view.activeIndex < EXAMPLE_REPOS.length ? view.typed : 0;
  const progress = Math.min(1, (completedChars + activeTyped) / TOTAL_CHARS);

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
            {EXAMPLE_REPOS.map((repo, repoIndex) => (
              <li key={repo.name} data-active={repoIndex === view.activeIndex ? "true" : undefined}>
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
            <div className="stage-doc-progress" aria-hidden="true">
              <span style={{ transform: `scaleX(${progress})` }} />
            </div>

            <section className="stage-doc-block">
              <p className="stage-doc-label">Projects</p>
              <ul className="stage-doc-list">
                {EXAMPLE_REPOS.map((repo, repoIndex) => {
                  const done = repoIndex < view.activeIndex;
                  const active = repoIndex === view.activeIndex;
                  const typed = active ? repo.line.slice(0, view.typed) : "";
                  return (
                    <li key={repo.name}>
                      <div className="stage-doc-row">
                        <span className="stage-doc-name">{repo.name}</span>
                        <span className="stage-doc-lang">{repo.language}</span>
                      </div>
                      <p className="stage-doc-line">
                        <span className="stage-doc-line-ghost" aria-hidden="true">
                          {repo.line}
                        </span>
                        <span className="stage-doc-line-live" aria-hidden="true">
                          {done ? (
                            repo.line
                          ) : active ? (
                            <>
                              {typed}
                              <span className="stage-doc-caret" />
                            </>
                          ) : (
                            <span className="stage-doc-skeleton">
                              <span className="stage-doc-skeleton-bar" style={{ width: "78%" }} />
                              <span className="stage-doc-skeleton-bar" style={{ width: "46%" }} />
                            </span>
                          )}
                        </span>
                      </p>
                    </li>
                  );
                })}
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
