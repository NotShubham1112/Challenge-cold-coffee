"use client";

import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

type Direction = "TOP" | "LEFT" | "BOTTOM" | "RIGHT";

const rotateDirection = (currentDirection: Direction, clockwise: boolean): Direction => {
  const directions: Direction[] = ["TOP", "LEFT", "BOTTOM", "RIGHT"];
  const currentIndex = directions.indexOf(currentDirection);
  const nextIndex = clockwise
    ? (currentIndex - 1 + directions.length) % directions.length
    : (currentIndex + 1) % directions.length;
  return directions[nextIndex];
};

type HoverBorderGradientProps = React.PropsWithChildren<{
  as?: React.ElementType;
  containerClassName?: string;
  className?: string;
  duration?: number;
  clockwise?: boolean;
  type?: React.ButtonHTMLAttributes<HTMLButtonElement>["type"];
}> & React.HTMLAttributes<HTMLElement>;

export function HoverBorderGradient({
  children,
  containerClassName,
  className,
  as: Tag = "button",
  duration = 1,
  clockwise = true,
  ...props
}: HoverBorderGradientProps) {
  const [hovered, setHovered] = useState(false);
  const [direction, setDirection] = useState<Direction>("TOP");
  const prefersReducedMotion = useReducedMotion();

  const movingMap: Record<Direction, string> = {
    TOP: "radial-gradient(20.7% 50% at 50% 0%, hsl(0, 0%, 100%) 0%, rgba(255, 255, 255, 0) 100%)",
    LEFT: "radial-gradient(16.6% 43.1% at 0% 50%, hsl(0, 0%, 100%) 0%, rgba(255, 255, 255, 0) 100%)",
    BOTTOM: "radial-gradient(20.7% 50% at 50% 100%, hsl(0, 0%, 100%) 0%, rgba(255, 255, 255, 0) 100%)",
    RIGHT: "radial-gradient(16.2% 41.199999999999996% at 100% 50%, hsl(0, 0%, 100%) 0%, rgba(255, 255, 255, 0) 100%)",
  };

  const highlight = "radial-gradient(75% 181.15942028985506% at 50% 50%, #f5f5f3 0%, rgba(255, 255, 255, 0) 100%)";

  useEffect(() => {
    if (hovered || prefersReducedMotion) return;
    const interval = window.setInterval(() => {
      setDirection((currentDirection) => rotateDirection(currentDirection, clockwise));
    }, duration * 1000);
    return () => window.clearInterval(interval);
  }, [hovered, duration, clockwise, prefersReducedMotion]);

  return (
    <Tag
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={cn(
        "relative flex w-fit flex-nowrap items-center justify-center overflow-visible rounded-full border bg-black/20 p-px transition duration-500 hover:bg-black/10",
        containerClassName,
      )}
      {...props}
    >
      <div className={cn("relative z-10 w-auto rounded-[inherit] bg-[var(--cc-primary)] px-4 py-2 text-[var(--cc-on-primary)]", className)}>
        {children}
      </div>
      <motion.div
        className="pointer-events-none absolute inset-0 z-0 flex-none overflow-hidden rounded-[inherit]"
        style={{ filter: "blur(2px)", width: "100%", height: "100%" }}
        initial={{ background: movingMap[direction] }}
        animate={prefersReducedMotion ? { background: movingMap[direction] } : { background: hovered ? [movingMap[direction], highlight] : movingMap[direction] }}
        transition={{ ease: "linear", duration: prefersReducedMotion ? 0 : duration ?? 1 }}
      />
      <div className="pointer-events-none absolute inset-[2px] z-[1] flex-none rounded-[100px] bg-[var(--cc-primary)]" />
    </Tag>
  );
}
