"use client";

import { ArrowUpRight, Github } from "lucide-react";

const STEPS = [
  { title: "Connect GitHub", body: "Enter a public username." },
  { title: "Pick your projects", body: "Choose what belongs on the page." },
  { title: "Edit and export", body: "Change any line, then save as PDF." },
];

export function LandingSections({ onStart }: { onStart: () => void }) {
  return (
    <>
      <section id="how-it-works" aria-labelledby="steps-heading" className="lp-steps page-width">
        <h2 id="steps-heading" className="sr-only">
          How it works
        </h2>
        <ol className="lp-steps-list">
          {STEPS.map((step) => (
            <li key={step.title}>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="close-heading" className="lp-close page-width">
        <h2 id="close-heading" className="lp-close-title">
          Make your work speak.
        </h2>
        <button type="button" className="lp-submit" onClick={onStart}>
          Build my resume
          <ArrowUpRight size={15} aria-hidden="true" />
        </button>
      </section>

      <footer className="lp-footer">
        <div className="page-width lp-footer-inner">
          <span className="lp-footer-brand">
            {/* eslint-disable-next-line @next/next/no-img-element -- bundled brand mark */}
            <img src="/logo.svg" alt="" width={18} height={16} />
            Resume Enchantment
          </span>
          <a
            className="lp-footer-link"
            href="https://github.com/NotShubham1112/Challenge-cold-coffee"
            aria-label="Source on GitHub"
            target="_blank"
            rel="noreferrer"
          >
            <Github size={16} aria-hidden="true" />
          </a>
        </div>
      </footer>
    </>
  );
}
