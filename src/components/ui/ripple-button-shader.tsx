"use client"

import { ArrowRight } from "lucide-react"

export function RippleButtonShaderMatrix({ onClick }: { onClick?: () => void } = {}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="top-center-button inline-flex h-10 items-center gap-2 rounded-full bg-[var(--cc-primary)] px-5 text-sm font-medium tracking-[-0.01em] text-[var(--cc-on-primary)] transition-[background-color,transform] duration-150 hover:bg-[var(--cc-primary-hover)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cc-focus)] motion-safe:active:scale-[0.98]"
    >
      Get started
      <ArrowRight aria-hidden="true" size={14} strokeWidth={2} />
    </button>
  )
}
