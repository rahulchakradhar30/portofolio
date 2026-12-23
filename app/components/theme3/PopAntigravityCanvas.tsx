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
 * Desktop: 60fps radial mouse-parting halo.
 * Mobile/Touch: lightweight ambient floating grid + smooth touch/drag ripple wave!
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
    if (prefersReduced) return;

    const isTouch =
      window.matchMedia &&
      window.matchMedia("(pointer: coarse)").matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, isTouch ? 1.5 : 2);
    let particles: Particle[] = [];
    let rafId = 0;
    let time = 0;
    let touchFadeTimer = 0;

    const pointer = {
      x: -9999,
      y: -9999,
      active: false,
      radius: isTouch ? 130 : 175,
    };

    const buildGrid = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, isTouch ? 1.5 : 2);
      pointer.radius = width < 768 ? 125 : 175;

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Uniform crisp dot-matrix spacing matching editorial reference
      const spacing = width < 768 ? 34 : 30;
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
            phase: 0,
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

    // Smooth touch/drag wave on mobile without blocking scrolling
    const handleTouch = (e: TouchEvent) => {
      const t = e.touches[0];
      if (!t) return;
      pointer.x = t.clientX;
      pointer.y = t.clientY;
      pointer.active = true;
      window.clearTimeout(touchFadeTimer);
      touchFadeTimer = window.setTimeout(() => {
        pointer.active = false;
      }, 650);
    };

    const render = () => {
      time += 0.012;
      ctx.clearRect(0, 0, width, height);

      // On mobile idle, gently glide a soft radial spotlight across the static dot grid
      const autoX = width * 0.5 + Math.sin(time * 0.55) * (width * 0.32);
      const autoY = height * 0.48 + Math.cos(time * 0.42) * (height * 0.26);
      const fx = pointer.active ? pointer.x : isTouch ? autoX : -9999;
      const fy = pointer.active ? pointer.y : isTouch ? autoY : -9999;
      const isEffectActive = pointer.active || isTouch;
      const rad = pointer.active ? pointer.radius : isTouch ? 130 : pointer.radius;
      const radSq = rad * rad;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const dx = p.ox - fx;
        const dy = p.oy - fy;
        const distSq = dx * dx + dy * dy;

        if (isEffectActive && distSq < radSq) {
          const dist = Math.sqrt(distSq);
          const norm = 1 - dist / rad;
          // Smooth radial spotlight curve (strong near cursor, soft fade at edge)
          const intensity = norm * norm * (pointer.active ? 1 : 0.72);
          const dotRadius = 1.5 + intensity * 2.1;

          ctx.fillStyle = p.color;
          ctx.globalAlpha = 0.14 + intensity * 0.86;
          ctx.beginPath();
          ctx.arc(p.ox, p.oy, dotRadius, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = "#101010";
          ctx.globalAlpha = 0.1;
          ctx.beginPath();
          ctx.arc(p.ox, p.oy, 1.45, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      rafId = window.requestAnimationFrame(render);
    };

    buildGrid();
    window.addEventListener("resize", buildGrid, { passive: true });
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerleave", handlePointerLeave, { passive: true });
    window.addEventListener("touchstart", handleTouch, { passive: true });
    window.addEventListener("touchmove", handleTouch, { passive: true });
    rafId = window.requestAnimationFrame(render);

    return () => {
      window.clearTimeout(touchFadeTimer);
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", buildGrid);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
      window.removeEventListener("touchstart", handleTouch);
      window.removeEventListener("touchmove", handleTouch);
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
