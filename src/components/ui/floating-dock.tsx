"use client";
/**
 * Monochrome Bayer-dithered FloatingDock redesigned for Cold Coffee (BRAND_KIT.md).
 * Desktop dock is positioned horizontally; mobile dock expands upward from a trigger.
 */

import { Dither } from "@/components/ui/dither";
import { cn } from "@/lib/utils";
import { PanelBottomClose } from "lucide-react";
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
}: {
  items: FloatingDockItem[];
  desktopClassName?: string;
  mobileClassName?: string;
}) => {
  return (
    <>
      <FloatingDockDesktop items={items} className={desktopClassName} />
      <FloatingDockMobile items={items} className={mobileClassName} />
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
  const [open, setOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className={cn("pointer-events-auto relative block md:hidden", className)}>
      <AnimatePresence>
        {open && (
          <motion.div
            layoutId={shouldReduceMotion ? undefined : "nav"}
            className="absolute inset-x-0 bottom-full mb-2 flex flex-col gap-2"
          >
            {items.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
                animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                exit={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : {
                        opacity: 0,
                        y: 10,
                        transition: {
                          delay: idx * 0.05,
                        },
                      }
                }
                transition={
                  shouldReduceMotion
                    ? { duration: 0.12 }
                    : { delay: (items.length - 1 - idx) * 0.05 }
                }
              >
                {item.onClick ? (
                  <button
                    type="button"
                    disabled={item.disabled}
                    onClick={() => {
                      if (item.disabled) return;
                      item.onClick?.();
                      setOpen(false);
                    }}
                    aria-label={item.title}
                    title={item.title}
                    aria-current={item.active ? "step" : undefined}
                    className={cn(
                      "flex h-10 w-10 items-center justify-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cc-focus)]",
                      item.active
                        ? "bg-violet-600 text-white dark:bg-violet-500 dark:text-white"
                        : "bg-violet-50 text-[var(--cc-ink)] hover:bg-violet-100 dark:bg-neutral-800 dark:text-neutral-100 dark:hover:bg-neutral-700",
                      item.disabled && "cursor-not-allowed opacity-40",
                    )}
                  >
                    <div className="h-4 w-4">{item.icon}</div>
                  </button>
                ) : (
                  <a
                    href={item.href}
                    aria-label={item.title}
                    title={item.title}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--cc-surface-hover)] text-[var(--cc-ink)] transition-colors hover:bg-[var(--cc-line-strong)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cc-focus)] dark:bg-neutral-800 dark:text-neutral-100 dark:hover:bg-neutral-700"
                  >
                    <div className="h-4 w-4">{item.icon}</div>
                  </a>
                )}
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-label={open ? "Close navigation dock" : "Open navigation dock"}
        aria-expanded={open}
        className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-violet-50 text-[var(--cc-ink)] transition-colors hover:bg-violet-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600 dark:bg-neutral-800 dark:text-neutral-100 dark:hover:bg-neutral-700"
      >
        <Dither
          pattern="waves"
          colors={["#ddd6fe", "#8b5cf6", "#5b21b6"]}
          dotSize={1}
          intensity={0.45}
          speed={0.9}
          interactive={false}
          className="pointer-events-none absolute inset-0 opacity-65 dark:opacity-55 print:hidden"
        />
        <PanelBottomClose className="relative z-10 h-4 w-4 text-[var(--cc-ink)] dark:text-neutral-200" />
      </button>
    </div>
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
