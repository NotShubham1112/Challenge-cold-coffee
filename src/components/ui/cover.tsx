"use client";

import dynamic from "next/dynamic";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

// The particle layer is only mounted on hover, so it is loaded on demand too.
const SparklesCore = dynamic(
  () => import("@/components/ui/sparkles").then((mod) => mod.SparklesCore),
  { ssr: false }
);

export const Cover = ({ children, className }: { children?: ReactNode; className?: string }) => {
  const [hovered, setHovered] = useState(false);
  const reduceMotion = useReducedMotion();

  const ref = useRef<HTMLDivElement>(null);

  const [containerWidth, setContainerWidth] = useState(0);
  const [beamPositions, setBeamPositions] = useState<number[]>([]);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const measure = () => {
      const height = node.clientHeight;
      const numberOfBeams = Math.max(1, Math.floor(height / 11));
      setContainerWidth(node.clientWidth);
      setBeamPositions(
        Array.from(
          { length: numberOfBeams },
          (_, index) => (index + 1) * (height / (numberOfBeams + 1))
        )
      );
    };

    measure();
    if (typeof ResizeObserver === "undefined") return;

    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Driven by state rather than `hover:` — Tailwind v4 only matches `hover:` on hover-capable
  // pointers, which would leave every other device without the ink background behind the sparks.
  const shellClass = cn(
    "relative inline-block rounded-[0.12em] px-[0.12em] py-[0.03em] transition-colors duration-200",
    hovered ? "bg-primary text-primary-foreground" : "bg-secondary text-foreground"
  );

  if (reduceMotion) {
    return <span className={cn(shellClass, className)}>{children}</span>;
  }

  return (
    <div
      ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={shellClass}
    >
      <AnimatePresence>
        {hovered && (
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: {
                duration: 0.2,
              },
            }}
            className="absolute inset-0 h-full w-full overflow-hidden"
          >
            <motion.div
              animate={{
                translateX: ["-50%", "0%"],
              }}
              transition={{
                translateX: {
                  duration: 10,
                  ease: "linear",
                  repeat: Infinity,
                },
              }}
              className="flex h-full w-[200%]"
            >
              <SparklesCore
                background="transparent"
                minSize={0.4}
                maxSize={1}
                particleDensity={500}
                className="h-full w-full"
                particleColor="#FFFFFF"
              />
              <SparklesCore
                background="transparent"
                minSize={0.4}
                maxSize={1}
                particleDensity={500}
                className="h-full w-full"
                particleColor="#FFFFFF"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      {beamPositions.map((position, index) => (
        <Beam
          key={index}
          hovered={hovered}
          duration={Math.random() * 2 + 1}
          delay={Math.random() * 2 + 1}
          width={containerWidth}
          style={{
            top: `${position}px`,
          }}
        />
      ))}
      <motion.span
        key={String(hovered)}
        animate={{
          scale: hovered ? 0.94 : 1,
          x: hovered ? [0, -7, 7, -7, 7, 0] : 0,
          y: hovered ? [0, 5, -5, 5, -5, 0] : 0,
        }}
        transition={{
          duration: 0.2,
          x: {
            duration: 0.24,
            repeat: hovered ? Infinity : 0,
            repeatType: "loop",
          },
          y: {
            duration: 0.24,
            repeat: hovered ? Infinity : 0,
            repeatType: "loop",
          },
          scale: {
            duration: 0.2,
          },
        }}
        className={cn("relative z-20 inline-block", className)}
      >
        {children}
      </motion.span>
      <CircleIcon className="absolute -right-[2px] -top-[2px]" hidden={hovered} />
      <CircleIcon className="absolute -bottom-[2px] -right-[2px]" delay={0.4} hidden={hovered} />
      <CircleIcon className="absolute -left-[2px] -top-[2px]" delay={0.8} hidden={hovered} />
      <CircleIcon className="absolute -bottom-[2px] -left-[2px]" delay={1.6} hidden={hovered} />
    </div>
  );
};

export const Beam = ({
  className,
  delay,
  duration,
  hovered,
  width = 600,
  ...svgProps
}: {
  className?: string;
  delay?: number;
  duration?: number;
  hovered?: boolean;
  width?: number;
} & React.ComponentProps<typeof motion.svg>) => {
  const id = useId();

  return (
    <motion.svg
      aria-hidden="true"
      focusable="false"
      width={width ?? "600"}
      height="1"
      viewBox={`0 0 ${width ?? "600"} 1`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("absolute inset-x-0 w-full", className)}
      {...svgProps}
    >
      <motion.path d={`M0 0.5H${width ?? "600"}`} stroke={`url(#svgGradient-${id})`} />

      <defs>
        <motion.linearGradient
          id={`svgGradient-${id}`}
          key={String(hovered)}
          gradientUnits="userSpaceOnUse"
          initial={{
            x1: "0%",
            x2: hovered ? "-10%" : "-5%",
            y1: 0,
            y2: 0,
          }}
          animate={{
            x1: "110%",
            x2: hovered ? "100%" : "105%",
            y1: 0,
            y2: 0,
          }}
          transition={{
            duration: hovered ? 0.5 : duration ?? 2,
            ease: "linear",
            repeat: Infinity,
            delay: hovered ? Math.random() * (1 - 0.2) + 0.2 : 0,
            repeatDelay: hovered ? Math.random() * (2 - 1) + 1 : delay ?? 1,
          }}
        >
          <stop stopColor="var(--cc-beam)" stopOpacity="0" />
          <stop stopColor="var(--cc-beam)" />
          <stop offset="1" stopColor="var(--cc-beam)" stopOpacity="0" />
        </motion.linearGradient>
      </defs>
    </motion.svg>
  );
};

export const CircleIcon = ({
  className,
  delay,
  hidden,
}: {
  className?: string;
  delay?: number;
  hidden?: boolean;
}) => {
  return (
    <div
      aria-hidden="true"
      style={{ animationDelay: `${delay ?? 0}s` }}
      className={cn(
        "pointer-events-none h-2 w-2 rounded-full bg-cc-tertiary opacity-30",
        hidden ? "hidden" : "animate-pulse",
        className
      )}
    ></div>
  );
};
