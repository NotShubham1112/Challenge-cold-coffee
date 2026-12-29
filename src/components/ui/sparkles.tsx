"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

type ParticlesProps = {
  id?: string;
  className?: string;
  background?: string;
  particleSize?: number;
  minSize?: number;
  maxSize?: number;
  speed?: number;
  particleColor?: string;
  particleDensity?: number;
};

type Sparkle = {
  x: number;
  y: number;
  radius: number;
  phase: number;
  rate: number;
  opacity: number;
  vx: number;
  vy: number;
};

const randomBetween = (min: number, max: number) => min + Math.random() * (max - min);

export const SparklesCore = ({
  id,
  className,
  background = "transparent",
  minSize = 1,
  maxSize = 3,
  speed = 1,
  particleColor = "#ffffff",
  particleDensity = 120,
}: ParticlesProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = 0;
    let height = 0;
    let sparkles: Sparkle[] = [];
    let frame = 0;
    let last = 0;

    const seedSparkles = () => {
      const count = Math.max(12, Math.round((particleDensity * width * height) / 160_000));
      sparkles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: randomBetween(minSize, maxSize),
        phase: Math.random() * Math.PI * 2,
        rate: randomBetween(0.6, 1.8),
        opacity: randomBetween(0.35, 1),
        vx: randomBetween(-7, 7) * speed,
        vy: randomBetween(-4, 4) * speed,
      }));
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seedSparkles();
    };

    const draw = (elapsed: number) => {
      ctx.clearRect(0, 0, width, height);

      if (background !== "transparent") {
        ctx.fillStyle = background;
        ctx.fillRect(0, 0, width, height);
      }

      ctx.fillStyle = particleColor;

      for (const sparkle of sparkles) {
        sparkle.phase += sparkle.rate * elapsed * 1.4;
        sparkle.x += sparkle.vx * elapsed;
        sparkle.y += sparkle.vy * elapsed;

        if (sparkle.x < -4) sparkle.x = width + 4;
        if (sparkle.x > width + 4) sparkle.x = -4;
        if (sparkle.y < -4) sparkle.y = height + 4;
        if (sparkle.y > height + 4) sparkle.y = -4;

        const twinkle = 0.3 + 0.7 * Math.abs(Math.sin(sparkle.phase));
        ctx.globalAlpha = sparkle.opacity * twinkle;

        if (sparkle.radius < 0.8) {
          ctx.fillRect(sparkle.x, sparkle.y, 1.4, 1.4);
          continue;
        }

        ctx.beginPath();
        ctx.arc(sparkle.x, sparkle.y, sparkle.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
    };

    const tick = (time: number) => {
      const elapsed = Math.min((time - last) / 1000, 0.05);
      last = time;
      draw(elapsed);
      frame = requestAnimationFrame(tick);
    };

    resize();

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);

    last = performance.now();
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [background, minSize, maxSize, particleColor, particleDensity, speed]);

  return (
    <canvas
      ref={canvasRef}
      id={id}
      aria-hidden="true"
      className={cn("h-full w-full", className)}
    />
  );
};
