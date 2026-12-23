"use client";

import React, { useEffect, useRef } from "react";

interface Particle {
  ox: number; // origin x
  oy: number; // origin y
  x: number;
  y: number;
  vx: number;
  vy: number;
  phase: number;
  color: string;
}

const POP_PALETTE = ["#2457FF", "#FF3535", "#FFD83D"];

/**
 * Antigravity-inspired interactive background cursor field for Theme 03 (White Pop Art).
 * Lightweight 60fps canvas: particles gently float at rest, then radially part,
 * elongate into crisp dashes, and ignite in Pop Art colors around the pointer.
 */
export default function PopAntigravityCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isTouch =
      window.matchMedia &&
      window.matchMedia("(pointer: coarse)").matches;

    if (prefersReduced || isTouch) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let particles: Particle[] = [];
    let rafId = 0;
    let time = 0;

    const pointer = {
      x: -9999,
      y: -9999,
      active: false,
      radius: 175,
    };

    const buildGrid = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const spacing = width < 768 ? 56 : 46;
      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;
      const nextParticles: Particle[] = [];

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const ox = c * spacing;
          const oy = r * spacing;
          nextParticles.push({
            ox,
            oy,
            x: ox,
            y: oy,
            vx: 0,
            vy: 0,
            phase: (r * 0.65 + c * 0.48) % (Math.PI * 2),
            color: POP_PALETTE[(r + c) % POP_PALETTE.length],
          });
        }
      }
      particles = nextParticles;
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
      pointer.x = -9999;
      pointer.y = -9999;
    };

    const render = () => {
      time += 0.014;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Subtle ambient floating drift at rest
        const driftX = Math.sin(time + p.phase) * 3.5;
        const driftY = Math.cos(time * 0.9 + p.phase) * 3.5;
        const targetX = p.ox + driftX;
        const targetY = p.oy + driftY;

        const dx = p.x - pointer.x;
        const dy = p.y - pointer.y;
        const distSq = dx * dx + dy * dy;
        const rad = pointer.radius;
        let energy = 0;
        let angle = 0;

        if (pointer.active && distSq < rad * rad && distSq > 0.01) {
          const dist = Math.sqrt(distSq);
          const force = 1 - dist / rad;
          // Smooth bell curve peak like Antigravity's floating halo
          energy = Math.sin(force * Math.PI * 0.85);
          const push = force * 26;
          angle = Math.atan2(dy, dx);
          p.vx += (Math.cos(angle) * push - (p.x - targetX)) * 0.09;
          p.vy += (Math.sin(angle) * push - (p.y - targetY)) * 0.09;
        } else {
          p.vx += (targetX - p.x) * 0.075;
          p.vy += (targetY - p.y) * 0.075;
        }

        // Spring damping
        p.vx *= 0.82;
        p.vy *= 0.82;
        p.x += p.vx;
        p.y += p.vy;

        ctx.save();
        ctx.translate(p.x, p.y);

        if (energy > 0.08) {
          ctx.rotate(angle);
          const len = 3 + energy * 11;
          const thick = 2 + energy * 1.4;
          ctx.fillStyle = p.color;
          ctx.globalAlpha = Math.min(0.95, 0.25 + energy * 0.72);
          ctx.beginPath();
          ctx.roundRect(-len / 2, -thick / 2, len, thick, thick / 2);
          ctx.fill();
        } else {
          ctx.fillStyle = "#101010";
          ctx.globalAlpha = 0.13;
          ctx.beginPath();
          ctx.arc(0, 0, 1.5, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      }

      rafId = window.requestAnimationFrame(render);
    };

    buildGrid();
    window.addEventListener("resize", buildGrid, { passive: true });
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerleave", handlePointerLeave, { passive: true });
    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", buildGrid);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none"
    />
  );
}
