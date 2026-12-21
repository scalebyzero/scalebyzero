"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/utils/cn";
import { prefersReducedMotion } from "@/utils/motion";

interface ParticleFieldProps {
  className?: string;
  /** Distance between dots, in px. */
  spacing?: number;
  /** Cursor influence radius, in px. */
  radius?: number;
}

interface Point {
  x: number;
  y: number;
  ox: number;
  oy: number;
  phase: number;
}

/**
 * Interactive dot field: a "vector space" that lights up, gathers and links
 * dots around the cursor. Canvas 2D, DPR-aware, pauses when off-screen or the
 * tab is hidden, and renders a still frame under prefers-reduced-motion.
 */
export function ParticleField({ className, spacing = 26, radius = 170 }: ParticleFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvasEl = canvasRef.current;
    const context = canvasEl?.getContext("2d");
    if (!canvasEl || !context) return;
    const canvas: HTMLCanvasElement = canvasEl;
    const ctx: CanvasRenderingContext2D = context;

    const reduce = prefersReducedMotion();
    const pointer = { x: -9999, y: -9999, active: false };
    let points: Point[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let onScreen = true;
    let colors = readColors();

    function readColors() {
      const style = getComputedStyle(document.documentElement);
      return {
        dot: style.getPropertyValue("--particle").trim() || "rgba(0,0,0,0.2)",
        accent: style.getPropertyValue("--accent").trim() || "#0a2bff",
      };
    }

    function build() {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      points = [];
      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const ox = c * spacing + (r % 2 ? spacing / 2 : 0);
          const oy = r * spacing;
          points.push({ x: ox, y: oy, ox, oy, phase: Math.random() * Math.PI * 2 });
        }
      }
      draw(performance.now());
    }

    function draw(time: number) {
      ctx.clearRect(0, 0, width, height);
      const t = time / 1000;
      const near: Point[] = [];

      for (const p of points) {
        let tx = p.ox + (reduce ? 0 : Math.sin(t * 0.6 + p.phase) * 1.4);
        let ty = p.oy + (reduce ? 0 : Math.cos(t * 0.5 + p.phase) * 1.4);
        const dx = tx - pointer.x;
        const dy = ty - pointer.y;
        const dist = Math.hypot(dx, dy);
        let intensity = 0;

        if (pointer.active && dist < radius) {
          intensity = 1 - dist / radius;
          tx -= dx * intensity * 0.22;
          ty -= dy * intensity * 0.22;
          near.push(p);
        }

        p.x += (tx - p.x) * 0.14;
        p.y += (ty - p.y) * 0.14;

        const size = 1.1 + intensity * 1.9;
        if (intensity > 0) {
          ctx.globalAlpha = 0.3 + intensity * 0.7;
          ctx.fillStyle = colors.accent;
        } else {
          ctx.globalAlpha = 1;
          ctx.fillStyle = colors.dot;
        }
        ctx.fillRect(p.x - size / 2, p.y - size / 2, size, size);
      }

      if (near.length > 1) {
        ctx.strokeStyle = colors.accent;
        ctx.lineWidth = 0.8;
        const maxLink = spacing * 1.7;
        for (let i = 0; i < near.length; i++) {
          for (let j = i + 1; j < near.length; j++) {
            const a = near[i];
            const b = near[j];
            if (Math.abs(a.x - b.x) > maxLink || Math.abs(a.y - b.y) > maxLink) continue;
            if (Math.hypot(a.x - b.x, a.y - b.y) > maxLink) continue;
            const fade = 1 - Math.hypot((a.x + b.x) / 2 - pointer.x, (a.y + b.y) / 2 - pointer.y) / radius;
            if (fade <= 0) continue;
            ctx.globalAlpha = fade * 0.45;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }
      ctx.globalAlpha = 1;
    }

    function loop(time: number) {
      draw(time);
      frame = requestAnimationFrame(loop);
    }

    function start() {
      if (reduce || frame || !onScreen || document.hidden) return;
      frame = requestAnimationFrame(loop);
    }

    function stop() {
      cancelAnimationFrame(frame);
      frame = 0;
    }

    function onPointerMove(event: PointerEvent) {
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.active = pointer.x >= 0 && pointer.y >= 0 && pointer.x <= rect.width && pointer.y <= rect.height;
      if (reduce) draw(performance.now());
    }

    function onPointerLeave() {
      pointer.active = false;
      if (reduce) draw(performance.now());
    }

    const onVisibility = () => (document.hidden ? stop() : start());

    const resizeObserver = new ResizeObserver(build);
    resizeObserver.observe(canvas);

    const intersection = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      if (onScreen) start();
      else stop();
    });
    intersection.observe(canvas);

    const darkMode = window.matchMedia("(prefers-color-scheme: dark)");
    const onThemeChange = () => {
      colors = readColors();
      draw(performance.now());
    };
    darkMode.addEventListener("change", onThemeChange);

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerLeave);
    document.addEventListener("visibilitychange", onVisibility);
    start();

    return () => {
      stop();
      resizeObserver.disconnect();
      intersection.disconnect();
      darkMode.removeEventListener("change", onThemeChange);
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [spacing, radius]);

  return <canvas ref={canvasRef} aria-hidden className={cn("pointer-events-none block h-full w-full", className)} />;
}
