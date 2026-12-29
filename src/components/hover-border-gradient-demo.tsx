"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { HoverBorderGradient } from "@/components/ui/hover-border-gradient";

export default function HoverBorderGradientDemo({ onClick }: { onClick: () => void }) {
  return (
    <div className="get-started-fixed">
      <HoverBorderGradient
        containerClassName="rounded-full border-[var(--cc-line-strong)]"
        as="button"
        type="button"
        aria-label="Get started"
        onClick={onClick}
        className="flex min-h-10 items-center justify-center gap-2 whitespace-nowrap rounded-[inherit] bg-[var(--cc-primary)] px-4 py-2 text-sm font-semibold text-[var(--cc-on-primary)] transition-colors"
      >
        <span>Get started</span>
        <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
      </HoverBorderGradient>
    </div>
  );
}
