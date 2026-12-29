"use client";

import { FloatingDock, type FloatingDockItem } from "@/components/ui/floating-dock";
import { FileText, FolderGit2, Github, Home, Search, SlidersHorizontal } from "lucide-react";

const links: FloatingDockItem[] = [
  { title: "Home", icon: <Home className="h-full w-full" />, href: "/" },
  { title: "Repositories", icon: <FolderGit2 className="h-full w-full" />, href: "#repositories" },
  { title: "Evidence", icon: <Search className="h-full w-full" />, href: "#evidence" },
  { title: "Resume setup", icon: <SlidersHorizontal className="h-full w-full" />, href: "#setup" },
  { title: "Resume", icon: <FileText className="h-full w-full" />, href: "#resume" },
  { title: "GitHub", icon: <Github className="h-full w-full" />, href: "https://github.com" },
];

export default function FloatingDockDemo() {
  return (
    <div className="relative flex min-h-[24rem] w-full flex-col items-center justify-end rounded-[12px] border border-[var(--cc-line)] bg-[var(--cc-canvas)] p-6 pb-8 text-[var(--cc-ink)]">
      <p className="mb-4 text-xs font-medium uppercase tracking-[0.12em] text-[var(--cc-muted)]">Cold Coffee navigation</p>
      <FloatingDock items={links} />
    </div>
  );
}
