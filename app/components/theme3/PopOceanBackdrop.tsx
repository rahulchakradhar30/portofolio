"use client";

import React, { useEffect, useRef } from "react";

interface BubbleSpec {
  left: string;
  size: number;
  duration: string;
  delay: string;
  color: string;
  highlight?: boolean;
}

const BUBBLES: BubbleSpec[] = [
  // Left rock & kelp bed
  { left: "4%", size: 10, duration: "24s", delay: "-3s", color: "#2457FF", highlight: true },
  { left: "8%", size: 14, duration: "30s", delay: "-14s", color: "#12B886", highlight: true },
  { left: "13%", size: 7, duration: "22s", delay: "-7s", color: "#101010" },
  // Mid-left
  { left: "21%", size: 13, duration: "32s", delay: "-18s", color: "#101010", highlight: true },
  { left: "29%", size: 8, duration: "25s", delay: "-9s", color: "#2457FF", highlight: true },
  { left: "36%", size: 6, duration: "23s", delay: "-16s", color: "#FFD83D" },
  // Center sparse stream
  { left: "44%", size: 11, duration: "29s", delay: "-5s", color: "#2457FF", highlight: true },
  { left: "51%", size: 7, duration: "26s", delay: "-19s", color: "#FF3535" },
  { left: "58%", size: 13, duration: "34s", delay: "-11s", color: "#101010", highlight: true },
  // Mid-right
  { left: "66%", size: 8, duration: "24s", delay: "-15s", color: "#12B886", highlight: true },
  { left: "73%", size: 12, duration: "31s", delay: "-4s", color: "#2457FF", highlight: true },
  { left: "79%", size: 7, duration: "22s", delay: "-12s", color: "#FFD83D" },
  // Right rock, kelp & coral
  { left: "85%", size: 14, duration: "33s", delay: "-8s", color: "#FF3535", highlight: true },
  { left: "89%", size: 9, duration: "27s", delay: "-20s", color: "#2457FF", highlight: true },
  { left: "93%", size: 11, duration: "28s", delay: "-6s", color: "#12B886", highlight: true },
  { left: "96%", size: 6, duration: "23s", delay: "-13s", color: "#101010" },
];

/**
 * White Pop Art Underwater Environment — editorial screenprint aesthetic.
 * - Pure #FFFFFF background untouched.
 * - ONLY 2 curious small fish follow/orbit the cursor when nearby; others swim peacefully.
 * - Realistic layered ocean rocks, green bushes, kelp, coral, starfish, octopus, jellyfish.
 * - 31 glossy bubbles rise all the way from the bottom rocks past the top navbar.
 * - Subtle "fish-shy" dodge on nearby cards/buttons.
 */
export default function PopOceanBackdrop() {
  const seekerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const patrolRefs = useRef<(HTMLDivElement | null)[]>([]);

  // ONLY 2 curious companion fish that follow & gently orbit the cursor dots
  useEffect(() => {
    const prefersReduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const pointer = { x: -9999, y: -9999, active: false, lastMove: 0 };
    const handleMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
      pointer.lastMove = performance.now();
    };
    const handleTouch = (e: TouchEvent) => {
      const t = e.touches[0];
      if (!t) return;
      pointer.x = t.clientX;
      pointer.y = t.clientY;
      pointer.active = true;
      pointer.lastMove = performance.now();
    };
    const handleLeave = () => {
      pointer.active = false;
    };

    const fishStates = [
      {
        x: window.innerWidth * 0.25,
        y: window.innerHeight * 0.35,
        vx: 1.2,
        vy: 0.2,
        angle: 0,
        phase: 0.2,
        offsetX: 46,
        offsetY: -22,
        chaseRange: 340,
      },
      {
        x: window.innerWidth * 0.72,
        y: window.innerHeight * 0.62,
        vx: -1.0,
        vy: -0.15,
        angle: Math.PI,
        phase: 2.1,
        offsetX: -52,
        offsetY: 28,
        chaseRange: 310,
      },
    ];

    const DODGE_SELECTOR =
      'main article, main .paper-card, main section#about .pop-shadow-blue, main section a[class*="border-"], main section button[class*="border-"]';
    const nudged = new Set<HTMLElement>();

    let rafId = 0;
    let tickCount = 0;
    let lastDodge = 0;

    const animate = (now: number) => {
      tickCount += 0.016;
      const pointerFresh = pointer.active && now - pointer.lastMove < 4500;
      const w = window.innerWidth;
      const h = window.innerHeight;

      fishStates.forEach((f, idx) => {
        const el = seekerRefs.current[idx];
        if (!el) return;

        let targetX: number;
        let targetY: number;
        let maxSpeed = 0.72;

        const distToCursor = pointerFresh
          ? Math.hypot(pointer.x - f.x, pointer.y - f.y)
          : Infinity;

        if (pointerFresh && distToCursor < f.chaseRange) {
          const orbitR = 26 + idx * 14;
          const orbitSpeed = idx === 0 ? 1.1 : -0.92;
          targetX = pointer.x + Math.cos(tickCount * orbitSpeed + f.phase) * orbitR;
          targetY = pointer.y + Math.sin(tickCount * orbitSpeed + f.phase) * orbitR;
          maxSpeed = distToCursor > 90 ? 1.85 : 1.1;
        } else {
          targetX =
            w * 0.5 +
            Math.sin(tickCount * (0.16 + idx * 0.04) + f.phase) * (w * 0.36) +
            f.offsetX;
          targetY =
            h * (0.38 + idx * 0.24) +
            Math.cos(tickCount * (0.24 + idx * 0.05) + f.phase) * (h * 0.16);
        }

        const dx = targetX - f.x;
        const dy = targetY - f.y;
        const dist = Math.hypot(dx, dy) || 1;
        const desiredVx = (dx / dist) * Math.min(maxSpeed, dist * 0.03 + 0.2);
        const desiredVy = (dy / dist) * Math.min(maxSpeed, dist * 0.03 + 0.2);

        f.vx += (desiredVx - f.vx) * 0.045;
        f.vy += (desiredVy - f.vy) * 0.045;
        f.x += f.vx;
        f.y += f.vy;

        const speed = Math.hypot(f.vx, f.vy);
        if (speed > 0.08) {
          const targetAngle = Math.atan2(f.vy, f.vx);
          let diff = targetAngle - f.angle;
          while (diff > Math.PI) diff -= Math.PI * 2;
          while (diff < -Math.PI) diff += Math.PI * 2;
          f.angle += diff * 0.12;
        }

        const deg = (f.angle * 180) / Math.PI;
        const scaleY = Math.abs(deg) > 90 ? -1 : 1;
        el.style.transform = `translate3d(${(f.x - 28).toFixed(1)}px, ${(f.y - 14).toFixed(1)}px, 0) rotate(${deg.toFixed(1)}deg) scaleY(${scaleY})`;
      });

      // Subtle fish-shy dodge on nearby boxes/buttons (~10fps check, smooth 560ms CSS transition)
      if (now - lastDodge > 95) {
        lastDodge = now;
        const hazards = fishStates.map((f) => ({
          cx: f.x,
          cy: f.y,
          radius: 90,
          strength: 5.5,
        }));
        patrolRefs.current.forEach((el) => {
          if (!el) return;
          const r = el.getBoundingClientRect();
          if (r.width === 0 || r.right < -20 || r.left > w + 20) return;
          hazards.push({
            cx: r.left + r.width / 2,
            cy: r.top + r.height / 2,
            radius: 95,
            strength: 6,
          });
        });

        const targets = document.querySelectorAll<HTMLElement>(DODGE_SELECTOR);
        const activeThisFrame = new Set<HTMLElement>();

        targets.forEach((el) => {
          const style = window.getComputedStyle(el);
          if (style.position === "fixed" || style.position === "absolute") return;
          const rect = el.getBoundingClientRect();
          if (rect.bottom < 0 || rect.top > h) return;

          const ex = rect.left + rect.width / 2;
          const ey = rect.top + rect.height / 2;
          let pushX = 0;
          let pushY = 0;

          for (let k = 0; k < hazards.length; k++) {
            const hz = hazards[k];
            const dx = ex - hz.cx;
            const dy = ey - hz.cy;
            const dist = Math.hypot(dx, dy);
            if (dist > 1 && dist < hz.radius) {
              const mag = (1 - dist / hz.radius) * hz.strength;
              pushX += (dx / dist) * mag;
              pushY += (dy / dist) * mag;
            }
          }

          if (Math.abs(pushX) > 0.35 || Math.abs(pushY) > 0.35) {
            pushX = Math.max(-10, Math.min(10, pushX));
            pushY = Math.max(-8, Math.min(8, pushY));
            el.classList.add("pop-fish-shy");
            el.style.setProperty("left", `${pushX.toFixed(1)}px`);
            el.style.setProperty("top", `${pushY.toFixed(1)}px`);
            nudged.add(el);
            activeThisFrame.add(el);
          }
        });

        nudged.forEach((el) => {
          if (!activeThisFrame.has(el)) {
            el.style.setProperty("left", "0px");
            el.style.setProperty("top", "0px");
            nudged.delete(el);
          }
        });
      }

      rafId = window.requestAnimationFrame(animate);
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    window.addEventListener("pointerleave", handleLeave, { passive: true });
    window.addEventListener("touchstart", handleTouch, { passive: true });
    window.addEventListener("touchmove", handleTouch, { passive: true });
    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerleave", handleLeave);
      window.removeEventListener("touchstart", handleTouch);
      window.removeEventListener("touchmove", handleTouch);
      nudged.forEach((el) => {
        el.style.removeProperty("left");
        el.style.removeProperty("top");
      });
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pop-ocean fixed inset-0 z-[-1] pointer-events-none overflow-hidden select-none"
    >
      {/* ─── 31 GLOSSY RISING BUBBLES (bottom rocks → past top navbar!) ─── */}
      {BUBBLES.map((b, i) => (
        <div
          key={i}
          className="pop-ocean-bubble"
          style={{
            left: b.left,
            width: `${b.size}px`,
            height: `${b.size}px`,
            borderColor: b.color,
            backgroundColor: b.highlight ? `${b.color}18` : "transparent",
            animationDuration: b.duration,
            animationDelay: b.delay,
          }}
        >
          {b.highlight && (
            <span
              className="block rounded-full bg-[#FFFFFF]/95"
              style={{
                width: `${Math.max(2, Math.round(b.size * 0.28))}px`,
                height: `${Math.max(2, Math.round(b.size * 0.28))}px`,
                marginTop: `${Math.max(1, Math.round(b.size * 0.14))}px`,
                marginLeft: `${Math.max(1, Math.round(b.size * 0.16))}px`,
              }}
            />
          )}
        </div>
      ))}

      {/* ─── ONLY 2 CURIOUS CURSOR-FOLLOWING FISH ─── */}
      <div
        ref={(el) => {
          seekerRefs.current[0] = el;
        }}
        className="absolute top-0 left-0 opacity-[0.34] sm:opacity-[0.42] will-change-transform"
      >
        <svg width="56" height="28" viewBox="0 0 92 44" fill="none" className="w-11 h-auto sm:w-14">
          <g className="pop-tail-wag" style={{ transformOrigin: "20px 22px" }}>
            <path d="M22 22 L4 8 L11 22 L4 36 Z" fill="#FFD83D" stroke="#101010" strokeWidth="2.4" strokeLinejoin="round" />
          </g>
          <path d="M20 22 C33 7, 66 7, 84 22 C66 37, 33 37, 20 22 Z" fill="#2457FF" stroke="#101010" strokeWidth="2.4" />
          <path d="M46 9 L56 3 L60 12" fill="#FF3535" stroke="#101010" strokeWidth="2" strokeLinejoin="round" />
          <circle cx="71" cy="19" r="3.4" fill="#FFFFFF" stroke="#101010" strokeWidth="2" />
          <circle cx="72" cy="19" r="1.4" fill="#101010" />
        </svg>
      </div>

      <div
        ref={(el) => {
          seekerRefs.current[1] = el;
        }}
        className="absolute top-0 left-0 opacity-[0.32] sm:opacity-[0.4] will-change-transform"
      >
        <svg width="48" height="24" viewBox="0 0 92 44" fill="none" className="w-9 h-auto sm:w-12">
          <g className="pop-tail-wag" style={{ transformOrigin: "20px 22px", animationDelay: "-0.3s" }}>
            <path d="M22 22 L4 9 L11 22 L4 35 Z" fill="#2457FF" stroke="#101010" strokeWidth="2.5" strokeLinejoin="round" />
          </g>
          <path d="M20 22 C33 7, 66 7, 84 22 C66 37, 33 37, 20 22 Z" fill="#FF3535" stroke="#101010" strokeWidth="2.5" />
          <path d="M48 9 L57 4 L61 12" fill="#FFD83D" stroke="#101010" strokeWidth="2" strokeLinejoin="round" />
          <circle cx="71" cy="19" r="3.4" fill="#FFFFFF" stroke="#101010" strokeWidth="2" />
          <circle cx="72" cy="19" r="1.4" fill="#101010" />
        </svg>
      </div>

      {/* ─── CALM PATROL FISH (own peaceful paths, never crowd cursor) ─── */}
      <div
        ref={(el) => {
          patrolRefs.current[0] = el;
        }}
        className="pop-fish-right absolute top-[16%] left-0 opacity-[0.26] sm:opacity-[0.3]"
        style={{ animationDuration: "52s", animationDelay: "-5s" }}
      >
        <svg width="88" height="42" viewBox="0 0 92 44" fill="none" className="w-12 h-auto sm:w-[88px]">
          <g className="pop-tail-wag" style={{ transformOrigin: "20px 22px" }}>
            <path d="M22 22 L4 8 L10 22 L4 36 Z" fill="#FFD83D" stroke="#101010" strokeWidth="2" strokeLinejoin="round" />
          </g>
          <path d="M20 22 C32 6, 66 6, 84 22 C66 38, 32 38, 20 22 Z" fill="#2457FF" stroke="#101010" strokeWidth="2" />
          <path d="M46 9 L58 2 L62 11" fill="#FF3535" stroke="#101010" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M48 34 L56 41 L60 33" fill="#FFD83D" stroke="#101010" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M42 12 C45 18, 45 26, 42 32" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M52 10 C55 18, 55 26, 52 34" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="71" cy="19" r="3.2" fill="#FFFFFF" stroke="#101010" strokeWidth="1.8" />
          <circle cx="72" cy="19" r="1.4" fill="#101010" />
        </svg>
      </div>

      <div
        ref={(el) => {
          patrolRefs.current[1] = el;
        }}
        className="pop-fish-left absolute top-[50%] right-0 opacity-[0.22] sm:opacity-[0.27]"
        style={{ animationDuration: "46s", animationDelay: "-12s" }}
      >
        <div className="flex items-center gap-3">
          <svg width="56" height="28" viewBox="0 0 92 44" fill="none" className="w-10 h-auto sm:w-14 -scale-x-100">
            <g className="pop-tail-wag" style={{ transformOrigin: "20px 22px" }}>
              <path d="M22 22 L4 9 L11 22 L4 35 Z" fill="#2457FF" stroke="#101010" strokeWidth="2.2" strokeLinejoin="round" />
            </g>
            <path d="M20 22 C33 7, 66 7, 84 22 C66 37, 33 37, 20 22 Z" fill="#FF3535" stroke="#101010" strokeWidth="2.2" />
            <circle cx="70" cy="19" r="3" fill="#FFFFFF" stroke="#101010" strokeWidth="1.8" />
          </svg>
          <svg width="42" height="22" viewBox="0 0 92 44" fill="none" className="hidden sm:block mt-5 -scale-x-100">
            <g className="pop-tail-wag" style={{ transformOrigin: "20px 22px", animationDelay: "-0.3s" }}>
              <path d="M22 22 L4 9 L11 22 L4 35 Z" fill="#FF3535" stroke="#101010" strokeWidth="2.4" strokeLinejoin="round" />
            </g>
            <path d="M20 22 C33 7, 66 7, 84 22 C66 37, 33 37, 20 22 Z" fill="#FFD83D" stroke="#101010" strokeWidth="2.4" />
            <circle cx="70" cy="19" r="3" fill="#101010" />
          </svg>
          <svg width="36" height="18" viewBox="0 0 92 44" fill="none" className="hidden sm:block -mt-4 -scale-x-100">
            <g className="pop-tail-wag" style={{ transformOrigin: "20px 22px", animationDelay: "-0.6s" }}>
              <path d="M22 22 L4 9 L11 22 L4 35 Z" fill="#FFD83D" stroke="#101010" strokeWidth="2.6" strokeLinejoin="round" />
            </g>
            <path d="M20 22 C33 7, 66 7, 84 22 C66 37, 33 37, 20 22 Z" fill="#FFFFFF" stroke="#101010" strokeWidth="2.6" />
            <circle cx="70" cy="19" r="3" fill="#2457FF" />
          </svg>
        </div>
      </div>

      <div
        ref={(el) => {
          patrolRefs.current[2] = el;
        }}
        className="pop-fish-right absolute top-[72%] left-0 opacity-[0.24] sm:opacity-[0.28]"
        style={{ animationDuration: "58s", animationDelay: "-21s" }}
      >
        <svg width="74" height="38" viewBox="0 0 92 44" fill="none" className="w-12 h-auto sm:w-[74px]">
          <g className="pop-tail-wag" style={{ transformOrigin: "20px 22px" }}>
            <path d="M22 22 L4 10 L12 22 L4 34 Z" fill="#FFFFFF" stroke="#101010" strokeWidth="2" strokeLinejoin="round" />
          </g>
          <path d="M20 22 C32 8, 65 8, 84 22 C65 36, 32 36, 20 22 Z" fill="#FFD83D" stroke="#101010" strokeWidth="2" />
          <circle cx="48" cy="22" r="3" fill="#2457FF" />
          <circle cx="38" cy="18" r="2" fill="#FF3535" />
          <circle cx="70" cy="19" r="3" fill="#FFFFFF" stroke="#101010" strokeWidth="1.8" />
          <circle cx="71" cy="19" r="1.2" fill="#101010" />
        </svg>
      </div>

      {/* ─── DRIFTING JELLYFISH ─── */}
      <div className="pop-jelly absolute right-[4%] sm:right-[9%] top-[24%] opacity-[0.2] sm:opacity-[0.26]">
        <svg width="76" height="118" viewBox="0 0 76 118" fill="none" className="w-11 h-auto sm:w-[76px]">
          <path
            d="M10 44 C10 14, 66 14, 66 44 C56 38, 48 46, 38 40 C28 46, 20 38, 10 44 Z"
            fill="#2457FF"
            fillOpacity="0.22"
            stroke="#101010"
            strokeWidth="2"
          />
          <circle cx="28" cy="29" r="3" fill="#FFD83D" stroke="#101010" strokeWidth="1.2" />
          <circle cx="46" cy="25" r="2.5" fill="#FF3535" stroke="#101010" strokeWidth="1.2" />
          <g className="pop-tentacles">
            <path d="M18 42 C12 62, 24 78, 16 106" stroke="#101010" strokeWidth="1.7" strokeLinecap="round" fill="none" />
            <path d="M31 43 C38 64, 24 84, 34 114" stroke="#2457FF" strokeWidth="1.7" strokeLinecap="round" fill="none" />
            <path d="M45 43 C39 66, 54 84, 44 112" stroke="#FF3535" strokeWidth="1.6" strokeLinecap="round" fill="none" />
            <path d="M58 42 C66 64, 52 82, 60 104" stroke="#101010" strokeWidth="1.7" strokeLinecap="round" fill="none" />
          </g>
        </svg>
      </div>

      {/* ─── SWIMMING POP ART OCTOPUS ─── */}
      <div className="pop-octopus absolute bottom-5 sm:bottom-8 left-[12%] sm:left-[18%] opacity-[0.25] sm:opacity-[0.3]">
        <svg width="112" height="96" viewBox="0 0 112 96" fill="none" className="w-16 h-auto sm:w-[112px]">
          <g className="pop-tentacles">
            <path d="M28 52 C14 62, 6 76, 16 86 C22 92, 28 84, 24 78" stroke="#FF3535" strokeWidth="7" strokeLinecap="round" fill="none" />
            <path d="M28 52 C14 62, 6 76, 16 86 C22 92, 28 84, 24 78" stroke="#101010" strokeWidth="1.6" strokeLinecap="round" fill="none" />
            <path d="M42 56 C32 70, 34 86, 46 88" stroke="#FF3535" strokeWidth="7" strokeLinecap="round" fill="none" />
            <path d="M42 56 C32 70, 34 86, 46 88" stroke="#101010" strokeWidth="1.6" strokeLinecap="round" fill="none" />
            <path d="M56 58 C56 74, 48 86, 58 92" stroke="#FF3535" strokeWidth="7" strokeLinecap="round" fill="none" />
            <path d="M56 58 C56 74, 48 86, 58 92" stroke="#101010" strokeWidth="1.6" strokeLinecap="round" fill="none" />
            <path d="M70 56 C80 70, 78 86, 66 88" stroke="#FF3535" strokeWidth="7" strokeLinecap="round" fill="none" />
            <path d="M70 56 C80 70, 78 86, 66 88" stroke="#101010" strokeWidth="1.6" strokeLinecap="round" fill="none" />
            <path d="M84 52 C98 62, 106 76, 96 86 C90 92, 84 84, 88 78" stroke="#FF3535" strokeWidth="7" strokeLinecap="round" fill="none" />
            <path d="M84 52 C98 62, 106 76, 96 86 C90 92, 84 84, 88 78" stroke="#101010" strokeWidth="1.6" strokeLinecap="round" fill="none" />
          </g>
          <path
            d="M28 48 C24 22, 42 8, 56 8 C70 8, 88 22, 84 48 C82 58, 70 60, 56 60 C42 60, 30 58, 28 48 Z"
            fill="#FF3535"
            stroke="#101010"
            strokeWidth="2.4"
          />
          <circle cx="44" cy="22" r="3.5" fill="#FFD83D" opacity="0.9" />
          <circle cx="67" cy="26" r="2.6" fill="#FFFFFF" opacity="0.85" />
          <circle cx="45" cy="41" r="5" fill="#FFFFFF" stroke="#101010" strokeWidth="2" />
          <circle cx="46" cy="41" r="2.2" fill="#101010" />
          <circle cx="67" cy="41" r="5" fill="#FFFFFF" stroke="#101010" strokeWidth="2" />
          <circle cx="68" cy="41" r="2.2" fill="#101010" />
        </svg>
      </div>

      {/* ─── FULL-WIDTH REALISTIC OCEAN ROCKS & PEBBLES (behind plants) ─── */}
      <svg
        viewBox="0 0 1440 76"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-0 right-0 w-full h-[38px] sm:h-[62px] opacity-[0.34] sm:opacity-[0.42]"
        fill="none"
      >
        {/* Back ridge boulders */}
        <path d="M-10 76 C12 24, 96 18, 138 44 C170 28, 236 32, 268 76 Z" fill="#D4D4D4" stroke="#101010" strokeWidth="2" />
        <path d="M298 76 C332 34, 412 28, 456 54 C488 38, 540 44, 566 76 Z" fill="#CFCFCF" stroke="#101010" strokeWidth="2" />
        <path d="M620 76 C654 42, 740 30, 796 52 C832 36, 898 40, 932 76 Z" fill="#D8D8D8" stroke="#101010" strokeWidth="2" />
        <path d="M980 76 C1022 28, 1118 22, 1168 48 C1222 18, 1344 18, 1450 56 L1450 76 Z" fill="#C9C9C9" stroke="#101010" strokeWidth="2" />
        {/* Front smooth rounded river/ocean stones + highlight arcs */}
        <ellipse cx="74" cy="68" rx="46" ry="20" fill="#B8B8B8" stroke="#101010" strokeWidth="2" />
        <path d="M46 60 C60 52, 86 52, 98 58" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
        <ellipse cx="192" cy="70" rx="34" ry="15" fill="#C4C4C4" stroke="#101010" strokeWidth="2" />
        <ellipse cx="384" cy="70" rx="42" ry="17" fill="#B5B5B5" stroke="#101010" strokeWidth="2" />
        <path d="M358 63 C372 56, 396 56, 408 62" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" opacity="0.7" />
        <ellipse cx="516" cy="72" rx="28" ry="12" fill="#CACACA" stroke="#101010" strokeWidth="1.8" />
        <ellipse cx="708" cy="68" rx="48" ry="19" fill="#B9B9B9" stroke="#101010" strokeWidth="2" />
        <path d="M680 60 C698 52, 722 52, 738 58" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
        <ellipse cx="868" cy="71" rx="32" ry="14" fill="#C2C2C2" stroke="#101010" strokeWidth="1.8" />
        <ellipse cx="1078" cy="68" rx="44" ry="18" fill="#B4B4B4" stroke="#101010" strokeWidth="2" />
        <path d="M1050 61 C1066 53, 1090 53, 1106 59" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
        <ellipse cx="1298" cy="67" rx="58" ry="22" fill="#BDBDBD" stroke="#101010" strokeWidth="2" />
        <path d="M1264 58 C1286 48, 1316 48, 1336 56" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.7" />
      </svg>

      {/* ─── FULL-WIDTH LUSH UNDERWATER PLANT FLOOR (Green Bushes + Kelp + Coral + Starfish) ─── */}
      <div className="absolute bottom-0 left-[-10px] sm:left-1 flex items-end opacity-[0.26] sm:opacity-[0.32]">
        <svg width="96" height="68" viewBox="0 0 96 68" fill="none" className="pop-kelp-b -mr-8 w-14 h-auto sm:w-[96px]">
          <path d="M6 68 C4 48, 18 32, 30 40 C34 18, 56 14, 62 34 C76 26, 92 40, 90 68 Z" fill="#12B886" stroke="#101010" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M28 66 C26 52, 30 42, 34 32" stroke="#101010" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M58 66 C60 50, 58 38, 54 28" stroke="#101010" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
        <svg width="70" height="250" viewBox="0 0 70 240" fill="none" className="pop-kelp-a w-10 h-auto sm:w-[70px]">
          <path d="M35 240 C30 200, 12 180, 22 140 C30 105, 50 92, 42 54 C36 28, 28 14, 34 2 C46 20, 56 42, 52 72 C48 106, 26 122, 32 162 C36 190, 48 214, 44 240 Z" fill="#2457FF" fillOpacity="0.34" stroke="#101010" strokeWidth="2" />
          <path d="M38 236 C32 192, 22 162, 32 122 C40 88, 42 46, 36 10" stroke="#101010" strokeWidth="1.3" fill="none" />
        </svg>
        <svg width="56" height="185" viewBox="0 0 56 175" fill="none" className="pop-kelp-b -ml-5 w-8 h-auto sm:w-[56px]">
          <path d="M28 175 C20 144, 42 126, 32 88 C24 58, 12 36, 26 4 C40 28, 44 58, 38 92 C32 124, 44 148, 34 175 Z" fill="#FFD83D" fillOpacity="0.58" stroke="#101010" strokeWidth="2" />
        </svg>
        <svg width="44" height="130" viewBox="0 0 44 130" fill="none" className="pop-kelp-a -ml-4 w-7 h-auto sm:w-[44px]" style={{ animationDelay: "-2s" }}>
          <path d="M22 130 C16 102, 8 84, 18 52 C26 28, 18 14, 24 2 C34 22, 38 46, 30 78 C24 102, 30 116, 28 130 Z" fill="#FF3535" fillOpacity="0.4" stroke="#101010" strokeWidth="2" />
        </svg>
        <svg width="62" height="62" viewBox="0 0 64 64" fill="none" className="pop-starfish -ml-2 mb-3 sm:mb-6 w-9 h-9 sm:w-[62px] sm:h-[62px]">
          <path d="M32 4 L39 22 L58 24 L43 36 L48 56 L32 45 L16 56 L21 36 L6 24 L25 22 Z" fill="#FF3535" stroke="#101010" strokeWidth="2.2" strokeLinejoin="round" />
          <circle cx="32" cy="31" r="3" fill="#FFD83D" />
          <circle cx="32" cy="18" r="1.8" fill="#FFFFFF" />
          <circle cx="43" cy="28" r="1.8" fill="#FFFFFF" />
          <circle cx="21" cy="28" r="1.8" fill="#FFFFFF" />
          <circle cx="39" cy="41" r="1.8" fill="#FFFFFF" />
          <circle cx="25" cy="41" r="1.8" fill="#FFFFFF" />
        </svg>
      </div>

      <div className="absolute bottom-0 left-[22%] hidden sm:flex items-end opacity-[0.26]">
        <svg width="98" height="128" viewBox="0 0 98 128" fill="none">
          <path d="M10 128 C6 102, 22 90, 32 98 C40 82, 62 82, 68 98 C82 90, 94 104, 92 128 Z" fill="#12B886" fillOpacity="0.82" stroke="#101010" strokeWidth="1.9" className="pop-kelp-b" />
          <path d="M24 128 C18 90, 8 60, 14 22 C26 48, 32 82, 32 128 Z" fill="#0CA678" fillOpacity="0.72" stroke="#101010" strokeWidth="1.8" className="pop-kelp-a" />
          <path d="M44 128 C42 82, 48 44, 52 6 C58 46, 56 84, 52 128 Z" fill="#FFD83D" fillOpacity="0.58" stroke="#101010" strokeWidth="1.8" className="pop-kelp-b" />
          <path d="M64 128 C68 92, 78 62, 84 30 C82 64, 76 96, 72 128 Z" fill="#12B886" fillOpacity="0.72" stroke="#101010" strokeWidth="1.8" className="pop-kelp-a" />
        </svg>
      </div>

      <div className="absolute bottom-0 left-[44%] flex items-end opacity-[0.22] sm:opacity-[0.27]">
        <svg width="82" height="58" viewBox="0 0 96 68" fill="none" className="pop-kelp-a -mr-8 w-12 h-auto sm:w-[82px]" style={{ animationDelay: "-2.5s" }}>
          <path d="M8 68 C6 46, 20 34, 32 42 C38 18, 60 16, 66 36 C78 28, 92 42, 88 68 Z" fill="#12B886" stroke="#101010" strokeWidth="2.1" />
        </svg>
        <svg width="74" height="96" viewBox="0 0 74 96" fill="none" className="pop-kelp-b w-11 h-auto sm:w-[74px]" style={{ animationDelay: "-4s" }}>
          <path d="M37 96 L37 56 M37 72 C24 62, 16 48, 14 28 M37 64 C48 52, 54 34, 52 14 M37 78 C52 72, 60 58, 64 42" stroke="#2457FF" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M37 96 L37 56 M37 72 C24 62, 16 48, 14 28 M37 64 C48 52, 54 34, 52 14 M37 78 C52 72, 60 58, 64 42" stroke="#101010" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      </div>

      <div className="absolute bottom-0 right-[22%] hidden sm:flex items-end opacity-[0.26]">
        <svg width="88" height="62" viewBox="0 0 96 68" fill="none" className="pop-kelp-b -mr-6" style={{ animationDelay: "-3.4s" }}>
          <path d="M6 68 C8 44, 24 30, 36 40 C42 18, 64 16, 70 38 C82 32, 92 46, 90 68 Z" fill="#0CA678" stroke="#101010" strokeWidth="2.1" />
        </svg>
        <svg width="64" height="145" viewBox="0 0 64 145" fill="none" className="pop-kelp-a" style={{ animationDelay: "-5s" }}>
          <path d="M32 145 C22 114, 46 92, 34 60 C24 34, 14 22, 28 4 C42 26, 48 50, 38 82 C30 108, 44 126, 38 145 Z" fill="#FFD83D" fillOpacity="0.52" stroke="#101010" strokeWidth="1.9" />
        </svg>
        <svg width="40" height="96" viewBox="0 0 40 96" fill="none" className="pop-kelp-b -ml-3">
          <path d="M20 96 C12 72, 28 52, 18 28 C12 16, 16 8, 22 2 C30 22, 30 48, 24 72 C20 84, 24 90, 26 96 Z" fill="#FF3535" fillOpacity="0.38" stroke="#101010" strokeWidth="1.8" />
        </svg>
      </div>

      <div className="absolute bottom-0 right-[-8px] sm:right-2 flex items-end opacity-[0.26] sm:opacity-[0.32]">
        <svg width="92" height="66" viewBox="0 0 96 68" fill="none" className="pop-kelp-a -mr-6 w-14 h-auto sm:w-[92px]" style={{ animationDelay: "-1.2s" }}>
          <path d="M6 68 C4 48, 20 30, 34 38 C40 16, 62 16, 68 36 C82 28, 94 44, 90 68 Z" fill="#12B886" stroke="#101010" strokeWidth="2.2" />
        </svg>
        <svg width="46" height="46" viewBox="0 0 64 64" fill="none" className="pop-starfish-slow mr-1 mb-3 sm:mb-6 w-7 h-7 sm:w-[46px] sm:h-[46px]">
          <path d="M32 5 L39 23 L57 25 L43 37 L47 55 L32 45 L17 55 L21 37 L7 25 L25 23 Z" fill="#FFD83D" stroke="#101010" strokeWidth="2.4" strokeLinejoin="round" />
          <circle cx="32" cy="32" r="3.2" fill="#2457FF" />
        </svg>
        <svg width="96" height="128" viewBox="0 0 96 128" fill="none" className="pop-kelp-b hidden sm:block w-[96px] h-auto">
          <path d="M48 128 L48 82 M48 100 C30 88, 18 72, 16 48 M48 86 C26 70, 26 42, 34 18 M48 82 C48 56, 52 34, 48 8 M48 92 C68 74, 72 48, 66 20 M48 104 C70 94, 82 76, 84 52" stroke="#FF3535" strokeWidth="6" strokeLinecap="round" />
          <path d="M48 128 L48 82 M48 100 C30 88, 18 72, 16 48 M48 86 C26 70, 26 42, 34 18 M48 82 C48 56, 52 34, 48 8 M48 92 C68 74, 72 48, 66 20 M48 104 C70 94, 82 76, 84 52" stroke="#101010" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        <svg width="64" height="225" viewBox="0 0 70 240" fill="none" className="pop-kelp-a -ml-4 w-9 h-auto sm:w-[64px]" style={{ animationDelay: "-3s" }}>
          <path d="M35 240 C42 200, 56 176, 46 138 C36 102, 18 88, 28 48 C34 24, 42 12, 36 2 C24 22, 14 48, 18 78 C24 114, 46 130, 38 170 C34 196, 22 218, 26 240 Z" fill="#2457FF" fillOpacity="0.3" stroke="#101010" strokeWidth="2" />
        </svg>
        <svg width="46" height="150" viewBox="0 0 56 175" fill="none" className="pop-kelp-b -ml-5 w-7 h-auto sm:w-[46px]" style={{ animationDelay: "-1.5s" }}>
          <path d="M28 175 C20 144, 42 126, 32 88 C24 58, 12 36, 26 4 C40 28, 44 58, 38 92 C32 124, 44 148, 34 175 Z" fill="#FFD83D" fillOpacity="0.52" stroke="#101010" strokeWidth="2" />
        </svg>
      </div>
    </div>
  );
}
