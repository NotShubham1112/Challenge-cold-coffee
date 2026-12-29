"use client";
/**
 * Monochrome Bayer-dithered FloatingDock redesigned for Cold Coffee (BRAND_KIT.md).
 * Desktop dock is positioned horizontally; mobile dock expands upward from a trigger.
 */

import { Dither } from "@/components/ui/dither";
import { cn } from "@/lib/utils";
import {
  AnimatePresence,
  MotionValue,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import { useRef, useState } from "react";

export type FloatingDockItem = {
  title: string;
  shortLabel?: string;
  icon: React.ReactNode;
  href: string;
  onClick?: () => void;
  active?: boolean;
  disabled?: boolean;
};

export const FloatingDock = ({
  items,
  desktopClassName,
  mobileClassName,
  showMobile = true,
}: {
  items: FloatingDockItem[];
  desktopClassName?: string;
  mobileClassName?: string;
  showMobile?: boolean;
}) => {
  return (
    <>
      <FloatingDockDesktop items={items} className={desktopClassName} />
      {showMobile && (
        <FloatingDockMobile items={items} className={mobileClassName} />
      )}
    </>
  );
};

const FloatingDockMobile = ({
  items,
  className,
}: {
  items: FloatingDockItem[];
  className?: string;
}) => {
  return (
    <nav
      aria-label="Mobile navigation"
      className={cn(
        "pointer-events-auto flex w-full max-w-[380px] items-center justify-around gap-0.5 overflow-hidden rounded-full border border-[var(--cc-line-strong)]/80 bg-white/80 p-1.5 shadow-[0_12px_32px_-12px_rgba(23,23,23,0.22)] backdrop-blur-md md:hidden dark:border-white/15 dark:bg-neutral-950/80",
        className,
      )}
    >
      {items.map((item) => {
        const label = item.shortLabel ?? item.title;
        const sharedClassName = cn(
          "relative flex min-h-[46px] min-w-0 flex-1 flex-col items-center justify-center gap-0.5 rounded-full px-1 py-1.5 text-[10px] font-medium leading-none tracking-[-0.01em] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cc-focus)]",
          item.active
            ? "bg-[var(--cc-ink)] text-[var(--cc-on-primary)] dark:bg-neutral-100 dark:text-neutral-950"
            : "text-[var(--cc-muted)] hover:bg-[var(--cc-hover)]/80 hover:text-[var(--cc-ink)] active:bg-[var(--cc-hover)] dark:text-neutral-400 dark:hover:bg-neutral-800/80 dark:hover:text-neutral-100",
          item.disabled && "cursor-not-allowed opacity-35 hover:bg-transparent",
        );
        const content = (
          <>
            <span className="flex h-[18px] w-[18px] shrink-0 items-center justify-center" aria-hidden="true">
              {item.icon}
            </span>
            <span className="truncate max-w-full">{label}</span>
          </>
        );

        if (item.onClick) {
          return (
            <button
              key={item.title}
              type="button"
              disabled={item.disabled}
              onClick={() => {
                if (item.disabled) return;
                item.onClick?.();
              }}
              aria-label={item.title}
              aria-current={item.active ? "page" : undefined}
              className={sharedClassName}
            >
              {content}
            </button>
          );
        }

        return (
          <a
            key={item.title}
            href={item.href}
            aria-label={item.title}
            aria-current={item.active ? "page" : undefined}
            className={sharedClassName}
          >
            {content}
          </a>
        );
      })}
    </nav>
  );
};

const FloatingDockDesktop = ({
  items,
  className,
}: {
  items: FloatingDockItem[];
  className?: string;
}) => {
  const mouseX = useMotionValue(Infinity);

  return (
    <motion.nav
      aria-label="Floating dock"
      onMouseMove={(e) => mouseX.set(e.clientX)}
      onMouseLeave={() => mouseX.set(Infinity)}
      className={cn(
        "pointer-events-auto relative mx-auto hidden h-16 items-end gap-3 rounded-2xl bg-[var(--cc-paper)] px-4 pb-3 shadow-[0_22px_48px_-24px_rgba(20,20,20,0.45)] md:flex dark:bg-neutral-950",
        className,
      )}
    >
      <div className="pointer-events-none absolute inset-0 isolate overflow-hidden rounded-[inherit] print:hidden">
        <Dither
          pattern="horizon"
          colors={["#ddd6fe", "#8b5cf6", "#5b21b6"]}
          dotSize={1}
          intensity={0.45}
          speed={0.9}
          interactive={false}
          className="pointer-events-none absolute inset-0 opacity-70 dark:opacity-60"
        />
      </div>
      {items.map((item) => (
        <IconContainer mouseX={mouseX} key={item.title} {...item} />
      ))}
    </motion.nav>
  );
};

function IconContainer({
  mouseX,
  title,
  icon,
  href,
  onClick,
  active,
  disabled,
}: {
  mouseX: MotionValue;
  title: string;
  icon: React.ReactNode;
  href: string;
  onClick?: () => void;
  active?: boolean;
  disabled?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const widthTransform = useTransform(distance, [-150, 0, 150], [40, 76, 40]);
  const heightTransform = useTransform(distance, [-150, 0, 150], [40, 76, 40]);

  const widthTransformIcon = useTransform(distance, [-150, 0, 150], [20, 36, 20]);
  const heightTransformIcon = useTransform(distance, [-150, 0, 150], [20, 36, 20]);

  const width = useSpring(widthTransform, {
    mass: 0.1,
    stiffness: 150,
    damping: 12,
  });
  const height = useSpring(heightTransform, {
    mass: 0.1,
    stiffness: 150,
    damping: 12,
  });

  const widthIcon = useSpring(widthTransformIcon, {
    mass: 0.1,
    stiffness: 150,
    damping: 12,
  });
  const heightIcon = useSpring(heightTransformIcon, {
    mass: 0.1,
    stiffness: 150,
    damping: 12,
  });

  const [hovered, setHovered] = useState(false);

  const inner = (
    <motion.div
      ref={ref}
      style={shouldReduceMotion ? { width: 40, height: 40 } : { width, height }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={cn(
        "relative flex aspect-square items-center justify-center rounded-full transition-colors",
        active
          ? "bg-violet-600 text-white dark:bg-violet-500 dark:text-white"
          : "bg-violet-50 text-[var(--cc-ink)] hover:bg-violet-100 dark:bg-neutral-800 dark:text-neutral-100 dark:hover:bg-neutral-700",
        disabled && "cursor-not-allowed opacity-40",
      )}
    >
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={
              shouldReduceMotion
                ? { opacity: 0, x: "-50%" }
                : { opacity: 0, y: 10, x: "-50%" }
            }
            animate={
              shouldReduceMotion
                ? { opacity: 1, x: "-50%" }
                : { opacity: 1, y: 0, x: "-50%" }
            }
            exit={
              shouldReduceMotion
                ? { opacity: 0, x: "-50%" }
                : { opacity: 0, y: 2, x: "-50%" }
            }
            transition={shouldReduceMotion ? { duration: 0.12 } : undefined}
            className="pointer-events-none absolute -top-8 left-1/2 w-fit rounded-[5px] bg-violet-950 px-2 py-0.5 text-xs font-medium whitespace-pre text-violet-50 dark:bg-violet-100 dark:text-violet-950"
          >
            {title}
          </motion.div>
        )}
      </AnimatePresence>
      <motion.div
        style={
          shouldReduceMotion
            ? { width: 20, height: 20 }
            : { width: widthIcon, height: heightIcon }
        }
        className="flex items-center justify-center"
      >
        {icon}
      </motion.div>
    </motion.div>
  );

  if (onClick) {
    return (
      <button
        type="button"
        disabled={disabled}
        onClick={onClick}
        aria-label={title}
        aria-current={active ? "step" : undefined}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        className="relative z-10 rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cc-focus)]"
      >
        {inner}
      </button>
    );
  }

  return (
    <a
      href={href}
      aria-label={title}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      className="relative z-10 rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cc-focus)]"
    >
      {inner}
    </a>
  );
}
