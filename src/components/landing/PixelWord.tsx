"use client";

import { useEffect, useRef } from "react";

type Tone = "ink" | "bright";
type Word = { text: string; tone: Tone };

const WORDS: Word[] = [
  { text: "story", tone: "ink" },
  { text: "signal", tone: "bright" },
  { text: "history", tone: "bright" },
  { text: "record", tone: "bright" },
  { text: "blueprint", tone: "bright" },
  { text: "narrative", tone: "bright" },
  { text: "trajectory", tone: "bright" },
  { text: "fingerprint", tone: "bright" },
  { text: "portfolio", tone: "bright" },
  { text: "foundation", tone: "bright" },
];

const FIRST_HOLD_MS = 1500;
const HOLD_MS: Record<Tone, number> = { ink: 2200, bright: 2600 };
const DISSOLVE_MS = 700;
const DISSOLVE_WAVE_MS = 150;
const PARTICLE_LIFE_MS = 820;
const ENTER_MS = 900;

/**
 * The hero word. It holds, breaks apart into its own pixels, and the next
 * word blurs in as one solid bright color. Reduced-motion visitors keep the
 * static word.
 */
export function PixelWord() {
  const rootRef = useRef<HTMLSpanElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const text = textRef.current;
    const canvas = canvasRef.current;
    if (!root || !text || !canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let disposed = false;
    let timer: number | undefined;
    let frame = 0;
    let enterAnimation: Animation | null = null;

    const sleep = (ms: number) =>
      new Promise<void>((resolve) => {
        timer = window.setTimeout(resolve, ms);
      });

    const readPalette = () => {
      const styles = getComputedStyle(document.documentElement);
      const token = (name: string, fallback: string) => styles.getPropertyValue(name).trim() || fallback;
      return {
        ink: token("--cc-ink", "#141414"),
        bright: token("--cc-word-bright", "#ff2a8a"),
      };
    };

    const dissolve = (word: Word) => {
      enterAnimation?.cancel();
      enterAnimation = null;
      text.style.opacity = "0";

      const box = root.getBoundingClientRect();
      const styles = getComputedStyle(text);
      const fontSize = Number.parseFloat(styles.fontSize);
      if (!box.width || !box.height || !fontSize) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(box.width * dpr);
      canvas.height = Math.round(box.height * dpr);

      const glyphs = `${word.text}.`;
      const probe = document.createElement("canvas");
      probe.width = canvas.width;
      probe.height = canvas.height;
      const probeCtx = probe.getContext("2d", { willReadFrequently: true });
      if (!probeCtx) return;
      probeCtx.scale(dpr, dpr);
      probeCtx.font = `${styles.fontStyle} ${styles.fontWeight} ${styles.fontSize} ${styles.fontFamily}`;
      probeCtx.textBaseline = "alphabetic";
      probeCtx.fillStyle = "#000";

      const letterSpacingTarget = probeCtx as CanvasRenderingContext2D & { letterSpacing?: string };
      const supportsLetterSpacing = typeof letterSpacingTarget.letterSpacing === "string";
      if (supportsLetterSpacing) {
        letterSpacingTarget.letterSpacing = styles.letterSpacing;
      }

      const metrics = probeCtx.measureText(glyphs);
      const ascent = metrics.fontBoundingBoxAscent || metrics.actualBoundingBoxAscent;
      const descent = metrics.fontBoundingBoxDescent || metrics.actualBoundingBoxDescent;
      const baseline = (box.height - (ascent + descent)) / 2 + ascent;

      let wordWidth = metrics.width;
      if (supportsLetterSpacing) {
        probeCtx.fillText(glyphs, 0, baseline);
      } else {
        const spacing = Number.parseFloat(styles.letterSpacing) || 0;
        let cursor = 0;
        for (const char of glyphs) {
          probeCtx.fillText(char, cursor, baseline);
          cursor += probeCtx.measureText(char).width + spacing;
        }
        wordWidth = Math.max(1, cursor - spacing);
      }

      const pixels = probeCtx.getImageData(0, 0, probe.width, probe.height).data;
      const palette = readPalette();
      const color = word.tone === "bright" ? palette.bright : palette.ink;
      const cellSize = Math.max(3, Math.round(fontSize * 0.055));
      const cell = cellSize * dpr;

      type Particle = {
        x: number;
        y: number;
        vx: number;
        vy: number;
        size: number;
        delay: number;
        life: number;
        color: string;
      };
      const particles: Particle[] = [];
      let longest = 0;

      for (let y = 0; y < canvas.height; y += cell) {
        for (let x = 0; x < canvas.width; x += cell) {
          const sx = Math.min(probe.width - 1, Math.round(x + cell / 2));
          const sy = Math.min(probe.height - 1, Math.round(y + cell / 2));
          if (pixels[(sy * probe.width + sx) * 4 + 3] < 70) continue;
          const left = x / dpr;
          const centerX = left + cellSize / 2;
          const offset = centerX - wordWidth / 2;
          const delay = (Math.max(0, left) / wordWidth) * DISSOLVE_WAVE_MS + Math.random() * 70;
          const life = PARTICLE_LIFE_MS * (0.55 + Math.random() * 0.45);
          longest = Math.max(longest, delay + life);
          particles.push({
            x: left,
            y: y / dpr,
            vx: offset * 3.1 + (Math.random() - 0.5) * 110,
            vy: -40 - Math.random() * 200 + offset * 0.8,
            size: cellSize,
            delay,
            life,
            color,
          });
        }
      }

      let last = performance.now();
      const start = last;

      const tick = (now: number) => {
        const delta = Math.min(34, now - last) / 1000;
        last = now;
        const elapsed = now - start;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, box.width, box.height);
        let alive = false;
        for (const particle of particles) {
          const age = elapsed - particle.delay;
          if (age < 0) {
            alive = true;
            ctx.globalAlpha = 1;
            ctx.fillStyle = particle.color;
            ctx.fillRect(particle.x, particle.y, particle.size, particle.size);
            continue;
          }
          if (age >= particle.life) continue;
          alive = true;
          const progress = age / particle.life;
          particle.x += particle.vx * delta;
          particle.y += particle.vy * delta;
          particle.vy += 560 * delta;
          particle.vx *= 0.994;
          const size = Math.max(1, particle.size * (1 - progress * 0.85));
          ctx.globalAlpha = progress < 0.5 ? 1 : Math.max(0, 1 - (progress - 0.5) / 0.5);
          ctx.fillStyle = particle.color;
          ctx.fillRect(particle.x, particle.y, size, size);
        }
        ctx.globalAlpha = 1;
        if (alive && elapsed < longest + 80) {
          frame = requestAnimationFrame(tick);
        } else {
          frame = 0;
          ctx.setTransform(1, 0, 0, 1, 0, 0);
          ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
      };
      frame = requestAnimationFrame(tick);
    };

    const enter = (word: Word) => {
      text.textContent = `${word.text}.`;
      text.dataset.tone = word.tone;
      text.style.opacity = "";
      enterAnimation = text.animate(
        [
          { filter: "blur(20px)", opacity: 0, transform: "translateY(0.08em) scale(1.08)" },
          { filter: "blur(5px)", opacity: 0.94, offset: 0.58, transform: "translateY(0.01em) scale(1.015)" },
          { filter: "blur(0px)", opacity: 1, transform: "translateY(0) scale(1)" },
        ],
        { duration: ENTER_MS, easing: "cubic-bezier(0.16, 0.84, 0.28, 1)", fill: "both" },
      );
      enterAnimation.finished.catch(() => undefined);
    };

    const run = async () => {
      try {
        await document.fonts.ready;
      } catch {
        // Font loading is best-effort; the canvas still uses the computed stack.
      }
      if (disposed) return;

      let index = 0;
      await sleep(FIRST_HOLD_MS);
      while (!disposed) {
        dissolve(WORDS[index]);
        await sleep(DISSOLVE_MS);
        if (disposed) return;
        index = (index + 1) % WORDS.length;
        enter(WORDS[index]);
        await sleep(HOLD_MS[WORDS[index].tone]);
      }
    };
    void run();

    return () => {
      disposed = true;
      window.clearTimeout(timer);
      cancelAnimationFrame(frame);
      enterAnimation?.cancel();
    };
  }, []);

  return (
    <span className="pixel-word" ref={rootRef}>
      <span className="pixel-word-sizer" aria-hidden="true">
        {WORDS.map((word) => (
          <span key={word.text}>{word.text}.</span>
        ))}
      </span>
      <span className="pixel-word-text" ref={textRef}>
        {WORDS[0].text}.
      </span>
      <canvas className="pixel-word-canvas" ref={canvasRef} aria-hidden="true" />
    </span>
  );
}
