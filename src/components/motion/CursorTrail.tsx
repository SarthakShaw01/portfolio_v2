"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  delay?: number;
  gravity?: number;
  kind: "dot" | "bit" | "line" | "ring";
  size: number;
  maxRadius?: number;
  angle: number;
  spin: number;
  color: string;
}

const COLORS = ["#C5F467", "#C5F467", "#F4F5F3", "#969B99"];
const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input, textarea, select, label, article, .obsidian-card, .obsidian-interactive';

export function CursorTrail() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced || typeof window === "undefined") return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const particles: Particle[] = [];
    let rafId: number | null = null;
    let lastX = -1000;
    let lastY = -1000;
    let lastTime = performance.now();
    let lastBurstAt = 0;
    let lastBurstX = -1000;
    let lastBurstY = -1000;

    const ensureLoop = () => {
      if (rafId === null) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const trimParticles = () => {
      while (particles.length > 120) {
        particles.shift();
      }
    };

    const spawnTrail = (
      x: number,
      y: number,
      dx: number,
      dy: number,
      isTouch: boolean
    ) => {
      const moveAngle = Math.atan2(dy, dx);
      const speed = Math.min(Math.hypot(dx, dy), 44);
      const count = isTouch ? (speed > 14 ? 3 : 2) : speed > 16 ? 3 : 2;

      for (let i = 0; i < count; i++) {
        const roll = Math.random();
        const kind: Particle["kind"] =
          roll < 0.44 ? "line" : roll < 0.74 ? "dot" : "bit";

        const spread = (Math.random() - 0.5) * 1.4;
        const inheritSpeed = 0.08 + Math.random() * 0.14;

        particles.push({
          x: x + (Math.random() - 0.5) * (isTouch ? 10 : 6),
          y: y + (Math.random() - 0.5) * (isTouch ? 10 : 6),
          vx:
            dx * inheritSpeed +
            Math.cos(moveAngle + spread) * (0.4 + Math.random() * 0.9),
          vy:
            dy * inheritSpeed +
            Math.sin(moveAngle + spread) * (0.4 + Math.random() * 0.9),
          life: 0,
          maxLife:
            kind === "line"
              ? (isTouch ? 34 : 28) + Math.random() * 14
              : (isTouch ? 28 : 24) + Math.random() * 14,
          kind,
          size:
            kind === "line"
              ? (isTouch ? 8 : 6) + Math.random() * 7
              : kind === "bit"
              ? 2.2 + Math.random() * 2.3
              : 1.6 + Math.random() * 1.6,
          angle: moveAngle + (Math.random() - 0.5) * 0.45,
          spin: (Math.random() - 0.5) * 0.06,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
        });
      }
      trimParticles();
      ensureLoop();
    };

    const spawnClickBurst = (
      x: number,
      y: number,
      target: EventTarget | null
    ) => {
      const now = performance.now();
      // Prevent duplicate burst when touchstart + synthetic pointerdown fire together
      if (
        now - lastBurstAt < 80 &&
        Math.hypot(x - lastBurstX, y - lastBurstY) < 16
      ) {
        return;
      }
      lastBurstAt = now;
      lastBurstX = x;
      lastBurstY = y;

      const isInteractive =
        target instanceof Element && Boolean(target.closest(INTERACTIVE_SELECTOR));

      // Three staggered concentric pond ripples radiating outward
      const ripples = [
        {
          delay: 0,
          maxLife: isInteractive ? 38 : 34,
          maxRadius: isInteractive ? 46 : 36,
          color: "#C5F467",
        },
        {
          delay: 5,
          maxLife: isInteractive ? 44 : 38,
          maxRadius: isInteractive ? 66 : 52,
          color: "#F4F5F3",
        },
        {
          delay: 11,
          maxLife: isInteractive ? 50 : 44,
          maxRadius: isInteractive ? 86 : 68,
          color: "#969B99",
        },
      ];

      for (const ripple of ripples) {
        particles.push({
          x,
          y,
          vx: 0,
          vy: 0,
          life: 0,
          delay: ripple.delay,
          maxLife: ripple.maxLife,
          kind: "ring",
          size: 3,
          maxRadius: ripple.maxRadius,
          angle: 0,
          spin: 0,
          color: ripple.color,
        });
      }

      // Tiny upward water-droplet splash beads with gentle gravity
      const dropCount = isInteractive ? 7 : 5;
      for (let i = 0; i < dropCount; i++) {
        const spreadAngle = -Math.PI / 2 + (Math.random() - 0.5) * 1.45;
        const speed = (isInteractive ? 1.8 : 1.3) + Math.random() * 1.7;
        particles.push({
          x: x + (Math.random() - 0.5) * 6,
          y: y + (Math.random() - 0.5) * 3,
          vx: Math.cos(spreadAngle) * speed,
          vy: Math.sin(spreadAngle) * speed,
          life: 0,
          maxLife: 24 + Math.random() * 10,
          gravity: 0.11,
          kind: "dot",
          size: 1.4 + Math.random() * 1.5,
          angle: 0,
          spin: 0,
          color: i % 2 === 0 ? "#C5F467" : "#F4F5F3",
        });
      }

      trimParticles();
      ensureLoop();
    };

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 16.667, 2.2);
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        if (p.delay && p.delay > 0) {
          p.delay -= dt;
          continue;
        }
        p.life += dt;
        if (p.life >= p.maxLife) {
          particles.splice(i, 1);
          continue;
        }

        const progress = p.life / p.maxLife;

        if (p.kind === "ring") {
          const eased = 1 - Math.pow(1 - progress, 3);
          const radius = p.size + ((p.maxRadius ?? 36) - p.size) * eased;
          const alpha =
            (1 - progress) *
            (p.color === "#C5F467"
              ? 0.72
              : p.color === "#F4F5F3"
              ? 0.42
              : 0.28);

          ctx.save();
          ctx.globalAlpha = Math.max(0, alpha);
          ctx.strokeStyle = p.color;
          ctx.lineWidth = Math.max(0.6, 1.65 * (1 - progress * 0.65));
          ctx.beginPath();
          ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
          continue;
        }

        if (p.gravity) {
          p.vy += p.gravity * dt;
        }
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vx *= p.gravity ? 0.97 : 0.93;
        p.vy *= p.gravity ? 0.97 : 0.93;
        p.angle += p.spin * dt;

        const alpha = (1 - progress) * (p.color === "#C5F467" ? 0.88 : 0.62);

        ctx.save();
        ctx.globalAlpha = Math.max(0, alpha);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);

        if (p.kind === "line") {
          ctx.strokeStyle = p.color;
          ctx.lineWidth = 1.4;
          ctx.lineCap = "round";
          ctx.beginPath();
          const half = (p.size * (1 - progress * 0.35)) / 2;
          ctx.moveTo(-half, 0);
          ctx.lineTo(half, 0);
          ctx.stroke();
        } else if (p.kind === "bit") {
          ctx.fillStyle = p.color;
          const s = p.size * (1 - progress * 0.3);
          ctx.fillRect(-s / 2, -s / 2, s, s);
        } else {
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(0, 0, p.size * (1 - progress * 0.35), 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      }

      if (particles.length > 0) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    const handleMove = (x: number, y: number, isTouch: boolean) => {
      if (lastX === -1000) {
        lastX = x;
        lastY = y;
        return;
      }
      const dx = x - lastX;
      const dy = y - lastY;
      const dist = Math.hypot(dx, dy);
      if (dist < (isTouch ? 5 : 4)) return;

      lastX = x;
      lastY = y;
      spawnTrail(x, y, dx, dy, isTouch);
    };

    const onPointerMove = (e: PointerEvent) => {
      handleMove(e.clientX, e.clientY, e.pointerType === "touch");
    };

    const onPointerDown = (e: PointerEvent) => {
      lastX = e.clientX;
      lastY = e.clientY;
      spawnClickBurst(e.clientX, e.clientY, e.target);
    };

    const onPointerUp = (e: PointerEvent) => {
      if (e.pointerType === "touch") {
        lastX = -1000;
        lastY = -1000;
      }
    };

    // Dedicated capture-phase listeners ensure trail & bursts fire on both mouse and mobile touch
    const onTouchStart = (e: TouchEvent) => {
      const touch = e.touches[0];
      if (!touch) return;
      lastX = touch.clientX;
      lastY = touch.clientY;
      spawnClickBurst(touch.clientX, touch.clientY, e.target);
    };

    const onTouchMove = (e: TouchEvent) => {
      const touch = e.touches[0];
      if (!touch) return;
      handleMove(touch.clientX, touch.clientY, true);
    };

    const onTouchEnd = () => {
      lastX = -1000;
      lastY = -1000;
    };

    window.addEventListener("resize", resize);
    document.addEventListener("pointermove", onPointerMove, {
      passive: true,
      capture: true,
    });
    document.addEventListener("pointerdown", onPointerDown, {
      passive: true,
      capture: true,
    });
    document.addEventListener("pointerup", onPointerUp, {
      passive: true,
      capture: true,
    });
    document.addEventListener("touchstart", onTouchStart, {
      passive: true,
      capture: true,
    });
    document.addEventListener("touchmove", onTouchMove, {
      passive: true,
      capture: true,
    });
    document.addEventListener("touchend", onTouchEnd, {
      passive: true,
      capture: true,
    });
    document.addEventListener("touchcancel", onTouchEnd, {
      passive: true,
      capture: true,
    });

    return () => {
      window.removeEventListener("resize", resize);
      document.removeEventListener("pointermove", onPointerMove, {
        capture: true,
      });
      document.removeEventListener("pointerdown", onPointerDown, {
        capture: true,
      });
      document.removeEventListener("pointerup", onPointerUp, {
        capture: true,
      });
      document.removeEventListener("touchstart", onTouchStart, {
        capture: true,
      });
      document.removeEventListener("touchmove", onTouchMove, {
        capture: true,
      });
      document.removeEventListener("touchend", onTouchEnd, {
        capture: true,
      });
      document.removeEventListener("touchcancel", onTouchEnd, {
        capture: true,
      });
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [prefersReduced]);

  if (prefersReduced) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="no-print pointer-events-none fixed inset-0 z-[60]"
    />
  );
}
