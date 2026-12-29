"use client";

import { Dither } from "@/components/ui/dither";
import { FloatingDock, type FloatingDockItem } from "@/components/ui/floating-dock";
import {
  FileText,
  FolderGit2,
  Github,
  History,
  Home,
  Moon,
  Sun,
  Terminal,
} from "lucide-react";
import { useState } from "react";

export default function FloatingDockDemo() {
  const [dark, setDark] = useState(false);

  const links: FloatingDockItem[] = [
    {
      title: "Home",
      icon: (
        <Home className="h-full w-full text-[var(--cc-ink)] dark:text-neutral-200" />
      ),
      href: "/",
    },
    {
      title: "Repositories",
      icon: (
        <FolderGit2 className="h-full w-full text-[var(--cc-ink)] dark:text-neutral-200" />
      ),
      href: "#repositories",
    },
    {
      title: "Evidence",
      icon: (
        <Terminal className="h-full w-full text-[var(--cc-ink)] dark:text-neutral-200" />
      ),
      href: "#evidence",
    },
    {
      title: "Resume Enchantment",
      icon: (
        <span className="flex h-full w-full items-center justify-center font-mono text-[11px] font-semibold tracking-tight text-[var(--cc-ink)] dark:text-neutral-100">
          CC
        </span>
      ),
      href: "#",
    },
    {
      title: "Resume",
      icon: (
        <FileText className="h-full w-full text-[var(--cc-ink)] dark:text-neutral-200" />
      ),
      href: "#resume",
    },
    {
      title: "Changelog",
      icon: (
        <History className="h-full w-full text-[var(--cc-ink)] dark:text-neutral-200" />
      ),
      href: "#changelog",
    },
    {
      title: "GitHub",
      icon: (
        <Github className="h-full w-full text-[var(--cc-ink)] dark:text-neutral-200" />
      ),
      href: "https://github.com",
    },
  ];

  return (
    <div className={dark ? "dark" : undefined}>
      <div className="relative isolate flex h-[32rem] w-full flex-col items-center justify-between overflow-hidden rounded-[12px] border border-violet-200/90 bg-[var(--cc-paper)] p-6 text-[var(--cc-ink)] transition-colors dark:border-violet-900/70 dark:bg-neutral-950 dark:text-neutral-100">
        <Dither
          pattern="horizon"
          colors={["#ddd6fe", "#8b5cf6", "#5b21b6"]}
          dotSize={1}
          intensity={0.55}
          speed={0}
          interactive={false}
          className="pointer-events-none absolute inset-0 opacity-85 dark:opacity-70 print:hidden"
        />

        <div className="relative z-10 flex w-full items-center justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-violet-700 dark:text-violet-300">
              Dither Floating Dock
            </p>
            <h2 className="mt-1 text-lg font-medium tracking-tight">
              Violet Bayer-dithered dock surface
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setDark((prev) => !prev)}
            aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
            className="inline-flex h-9 items-center gap-2 rounded-[7px] border border-[var(--cc-line-strong)] bg-[var(--cc-paper)] px-3 text-xs font-medium text-[var(--cc-ink)] transition-colors hover:bg-[var(--cc-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cc-focus)] dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-100 dark:hover:bg-neutral-800"
          >
            {dark ? (
              <>
                <Sun className="h-3.5 w-3.5" />
                <span>Light</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5" />
                <span>Dark</span>
              </>
            )}
          </button>
        </div>

        <div className="relative z-10 flex w-full items-center justify-center pb-2">
          <FloatingDock items={links} />
        </div>
      </div>
    </div>
  );
}
