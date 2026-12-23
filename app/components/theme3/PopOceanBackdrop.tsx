"use client";

import React, { useEffect, useRef } from "react";
import PopScubaDiver from "./PopScubaDiver";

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
        pitch: 0,
        facingLeft: false,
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
        pitch: 0,
        facingLeft: true,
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

        // Keep fish ALWAYS upright (eyes & dorsal fin strictly on top):
        // mirror horizontally with scaleX and apply a gentle clamped pitch tilt.
        if (f.vx < -0.15) f.facingLeft = true;
        else if (f.vx > 0.15) f.facingLeft = false;

        const targetPitch = Math.max(
          -22,
          Math.min(22, (Math.atan2(f.vy, Math.abs(f.vx) + 0.4) * 180) / Math.PI)
        );
        f.pitch += (targetPitch - f.pitch) * 0.12;
        const scaleX = f.facingLeft ? -1 : 1;
        el.style.transform = `translate3d(${(f.x - 28).toFixed(1)}px, ${(f.y - 14).toFixed(1)}px, 0) scaleX(${scaleX}) rotate(${f.pitch.toFixed(1)}deg)`;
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
      className="pop-ocean fixed top-0 left-0 right-0 h-[100lvh] z-[-1] pointer-events-none overflow-hidden select-none"
    >
      {/* ─── WHISPER-FAINT SUNLIT CAUSTIC RAYS (pure #FFFFFF stays bright!) ─── */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="pop-sun-ray absolute -top-[12%] left-[8%] h-[130vh] w-[14vw] min-w-[90px] max-w-[210px] origin-top bg-[#2457FF]/[0.032]"
          style={{ transform: "rotate(-22deg)", animationDuration: "18s" }}
        />
        <div
          className="pop-sun-ray absolute -top-[12%] left-[32%] h-[130vh] w-[10vw] min-w-[64px] max-w-[150px] origin-top bg-[#FFD83D]/[0.045]"
          style={{ transform: "rotate(-18deg)", animationDuration: "23s", animationDelay: "-7s" }}
        />
        <div
          className="pop-sun-ray absolute -top-[12%] left-[58%] h-[130vh] w-[12vw] min-w-[76px] max-w-[180px] origin-top bg-[#2457FF]/[0.025]"
          style={{ transform: "rotate(-24deg)", animationDuration: "21s", animationDelay: "-12s" }}
        />
      </div>

      {/* ─── SUSPENDED MICRO-PLANKTON / WATER SHIMMER SPECKS ─── */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden opacity-40">
        {[
          { left: "12%", top: "28%", dur: "9s", delay: "-2s" },
          { left: "26%", top: "54%", dur: "12s", delay: "-6s" },
          { left: "41%", top: "22%", dur: "10s", delay: "-4s" },
          { left: "57%", top: "66%", dur: "13s", delay: "-8s" },
          { left: "71%", top: "38%", dur: "11s", delay: "-1s" },
          { left: "84%", top: "61%", dur: "14s", delay: "-9s" },
          { left: "19%", top: "74%", dur: "10.5s", delay: "-5s" },
          { left: "64%", top: "16%", dur: "12.5s", delay: "-3s" },
        ].map((sp, i) => (
          <span
            key={i}
            className="pop-plankton absolute h-[3px] w-[3px] rounded-full bg-[#2457FF]/45"
            style={{ left: sp.left, top: sp.top, animationDuration: sp.dur, animationDelay: sp.delay }}
          />
        ))}
      </div>

      {/* ─── SCROLL-REACTIVE POP ART SCUBA DIVER ─── */}
      <PopScubaDiver />

      {/* ─── 16 GLOSSY RISING BUBBLES (bottom rocks → past top navbar!) ─── */}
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

      {/* ─── ONLY 2 CURIOUS CURSOR-FOLLOWING FISH (High-Detail Tropical Species) ─── */}
      {/* Seeker 1: Royal Blue Tang with signature palette mark & yellow fan tail */}
      <div
        ref={(el) => {
          seekerRefs.current[0] = el;
        }}
        className="absolute top-0 left-0 opacity-[0.38] sm:opacity-[0.46] will-change-transform"
      >
        <svg width="68" height="38" viewBox="0 0 112 62" fill="none" className="w-12 h-auto sm:w-[68px]">
          <g className="pop-tail-wag" style={{ transformOrigin: "26px 31px" }}>
            <path d="M28 31 C16 18, 8 10, 4 12 C9 23, 9 39, 4 50 C8 52, 16 44, 28 31 Z" fill="#FFD83D" stroke="#101010" strokeWidth="2.4" strokeLinejoin="round" />
            <path d="M24 31 L10 18 M24 31 L10 44" stroke="#101010" strokeWidth="1.2" opacity="0.55" />
          </g>
          {/* Dorsal & anal crest fins */}
          <path d="M36 16 C50 4, 74 5, 86 18" fill="#2457FF" stroke="#101010" strokeWidth="2.3" strokeLinejoin="round" />
          <path d="M38 46 C52 57, 72 56, 82 44" fill="#2457FF" stroke="#101010" strokeWidth="2.3" strokeLinejoin="round" />
          {/* Body */}
          <path d="M24 31 C36 8, 82 8, 106 31 C82 54, 36 54, 24 31 Z" fill="#2457FF" stroke="#101010" strokeWidth="2.4" strokeLinejoin="round" />
          {/* Subtle light belly sheen */}
          <path d="M34 38 C54 48, 80 48, 98 35 C78 44, 52 44, 34 38 Z" fill="#FFFFFF" fillOpacity="0.38" />
          {/* Iconic palette tang curve */}
          <path d="M34 26 C46 14, 72 14, 82 28 C70 22, 48 22, 34 31 Z" fill="#101010" />
          {/* Gill plate & pectoral fin */}
          <path d="M77 20 C72 28, 72 36, 77 42" stroke="#101010" strokeWidth="2" strokeLinecap="round" fill="none" />
          <path d="M68 35 L52 44 L58 34 Z" fill="#FFD83D" stroke="#101010" strokeWidth="1.8" strokeLinejoin="round" />
          {/* Crisp scale arc accents */}
          <path d="M52 28 A6 6 0 0 1 52 36 M60 27 A6 6 0 0 1 60 35" stroke="#FFFFFF" strokeWidth="1.2" opacity="0.45" fill="none" />
          {/* Dual-highlight glossy eye */}
          <circle cx="89" cy="27" r="4.8" fill="#FFFFFF" stroke="#101010" strokeWidth="2" />
          <circle cx="90.2" cy="27" r="2.2" fill="#101010" />
          <circle cx="88.6" cy="25.2" r="1.1" fill="#FFFFFF" />
        </svg>
      </div>

      {/* Seeker 2: Pop Red Clownfish with crisp white bands */}
      <div
        ref={(el) => {
          seekerRefs.current[1] = el;
        }}
        className="absolute top-0 left-0 opacity-[0.36] sm:opacity-[0.44] will-change-transform"
      >
        <svg width="60" height="32" viewBox="0 0 112 62" fill="none" className="w-11 h-auto sm:w-[60px]">
          <g className="pop-tail-wag" style={{ transformOrigin: "26px 31px", animationDelay: "-0.4s" }}>
            <path d="M28 31 C16 17, 6 12, 4 20 C6 26, 6 36, 4 42 C6 50, 16 45, 28 31 Z" fill="#FFD83D" stroke="#101010" strokeWidth="2.4" strokeLinejoin="round" />
          </g>
          <path d="M40 16 C48 6, 66 6, 74 15" fill="#FF3535" stroke="#101010" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M44 46 C52 55, 68 55, 74 46" fill="#FF3535" stroke="#101010" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M24 31 C38 8, 82 8, 106 31 C82 54, 38 54, 24 31 Z" fill="#FF3535" stroke="#101010" strokeWidth="2.5" strokeLinejoin="round" />
          {/* Classic white clownfish bands */}
          <path d="M42 15 C48 25, 48 37, 42 47 L52 49 C58 37, 58 25, 52 13 Z" fill="#FFFFFF" stroke="#101010" strokeWidth="1.9" />
          <path d="M72 14 C78 24, 78 38, 72 48 L80 45 C85 36, 85 26, 80 17 Z" fill="#FFFFFF" stroke="#101010" strokeWidth="1.9" />
          {/* Pectoral fin */}
          <path d="M68 35 L54 45 L60 34 Z" fill="#FFD83D" stroke="#101010" strokeWidth="1.8" strokeLinejoin="round" />
          {/* Expressive glossy eye */}
          <circle cx="91" cy="27" r="4.6" fill="#FFFFFF" stroke="#101010" strokeWidth="2" />
          <circle cx="92" cy="27" r="2.2" fill="#101010" />
          <circle cx="90.4" cy="25.2" r="1.1" fill="#FFFFFF" />
        </svg>
      </div>

      {/* ─── CALM PATROL FISH (Upgraded Detailed Marine Species) ─── */}
      {/* Patrol 1: Sleek Editorial Blue Angelfish / Reef Cruiser */}
      <div
        ref={(el) => {
          patrolRefs.current[0] = el;
        }}
        className="pop-fish-right absolute top-[16%] left-0 opacity-[0.28] sm:opacity-[0.34]"
        style={{ animationDuration: "52s", animationDelay: "-5s" }}
      >
        <svg width="108" height="58" viewBox="0 0 124 68" fill="none" className="w-16 h-auto sm:w-[108px]">
          <g className="pop-tail-wag" style={{ transformOrigin: "30px 34px" }}>
            <path d="M32 34 L6 10 L16 34 L6 58 Z" fill="#FFD83D" stroke="#101010" strokeWidth="2.3" strokeLinejoin="round" />
            <path d="M26 34 L12 20 M26 34 L12 48" stroke="#101010" strokeWidth="1.2" opacity="0.5" />
          </g>
          {/* Sweeping dorsal fin */}
          <path d="M40 20 C52 2, 74 2, 92 18" fill="#FF3535" stroke="#101010" strokeWidth="2.2" strokeLinejoin="round" />
          {/* Lower pelvic fin */}
          <path d="M44 48 C56 64, 74 62, 86 48" fill="#FFD83D" stroke="#101010" strokeWidth="2.2" strokeLinejoin="round" />
          {/* Body */}
          <path d="M28 34 C44 10, 88 10, 118 34 C88 58, 44 58, 28 34 Z" fill="#2457FF" stroke="#101010" strokeWidth="2.5" strokeLinejoin="round" />
          {/* Top dorsal highlight sheen */}
          <path d="M42 22 C60 15, 84 15, 102 25 C84 20, 62 20, 42 22 Z" fill="#FFFFFF" fillOpacity="0.45" />
          {/* Crisp editorial chevron stripes */}
          <path d="M50 18 C56 28, 56 40, 50 50" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M62 15 C68 27, 68 41, 62 53" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M74 17 C80 28, 80 40, 74 51" stroke="#FFD83D" strokeWidth="2.8" strokeLinecap="round" />
          {/* Curved gill plate + pectoral fin */}
          <path d="M88 22 C82 30, 82 38, 88 46" stroke="#101010" strokeWidth="2" strokeLinecap="round" fill="none" />
          <path d="M78 38 L62 48 L68 37 Z" fill="#FFD83D" stroke="#101010" strokeWidth="1.8" strokeLinejoin="round" />
          {/* Eye */}
          <circle cx="101" cy="30" r="4.8" fill="#FFFFFF" stroke="#101010" strokeWidth="2" />
          <circle cx="102.2" cy="30" r="2.2" fill="#101010" />
          <circle cx="100.4" cy="28.3" r="1.1" fill="#FFFFFF" />
        </svg>
      </div>

      {/* Patrol 2: Pop Art Tropical Mini School (3 staggered detailed swimmers) */}
      <div
        ref={(el) => {
          patrolRefs.current[1] = el;
        }}
        className="pop-fish-left absolute top-[50%] right-0 opacity-[0.26] sm:opacity-[0.32]"
        style={{ animationDuration: "46s", animationDelay: "-12s" }}
      >
        <div className="flex items-center gap-3">
          <svg width="64" height="34" viewBox="0 0 112 62" fill="none" className="w-11 h-auto sm:w-16 -scale-x-100">
            <g className="pop-tail-wag" style={{ transformOrigin: "26px 31px" }}>
              <path d="M28 31 L6 12 L13 31 L6 50 Z" fill="#2457FF" stroke="#101010" strokeWidth="2.4" strokeLinejoin="round" />
            </g>
            <path d="M40 16 C52 6, 70 7, 82 17" fill="#FFD83D" stroke="#101010" strokeWidth="2.1" strokeLinejoin="round" />
            <path d="M24 31 C38 9, 82 9, 106 31 C82 53, 38 53, 24 31 Z" fill="#FF3535" stroke="#101010" strokeWidth="2.5" />
            <path d="M52 16 C57 26, 57 36, 52 46" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M68 15 C73 25, 73 37, 68 47" stroke="#101010" strokeWidth="2" opacity="0.55" strokeLinecap="round" />
            <circle cx="90" cy="27" r="4.4" fill="#FFFFFF" stroke="#101010" strokeWidth="2" />
            <circle cx="91" cy="27" r="1.9" fill="#101010" />
          </svg>
          <svg width="48" height="26" viewBox="0 0 112 62" fill="none" className="hidden sm:block mt-6 -scale-x-100">
            <g className="pop-tail-wag" style={{ transformOrigin: "26px 31px", animationDelay: "-0.35s" }}>
              <path d="M28 31 L6 12 L13 31 L6 50 Z" fill="#FF3535" stroke="#101010" strokeWidth="2.6" strokeLinejoin="round" />
            </g>
            <path d="M24 31 C38 9, 82 9, 106 31 C82 53, 38 53, 24 31 Z" fill="#FFD83D" stroke="#101010" strokeWidth="2.6" />
            <path d="M56 16 C61 26, 61 36, 56 46" stroke="#101010" strokeWidth="2.6" strokeLinecap="round" />
            <circle cx="90" cy="27" r="4.4" fill="#FFFFFF" stroke="#101010" strokeWidth="2" />
            <circle cx="91" cy="27" r="1.9" fill="#101010" />
          </svg>
          <svg width="40" height="22" viewBox="0 0 112 62" fill="none" className="hidden sm:block -mt-5 -scale-x-100">
            <g className="pop-tail-wag" style={{ transformOrigin: "26px 31px", animationDelay: "-0.7s" }}>
              <path d="M28 31 L6 12 L13 31 L6 50 Z" fill="#12B886" stroke="#101010" strokeWidth="2.8" strokeLinejoin="round" />
            </g>
            <path d="M24 31 C38 9, 82 9, 106 31 C82 53, 38 53, 24 31 Z" fill="#FFFFFF" stroke="#101010" strokeWidth="2.8" />
            <path d="M58 18 C62 27, 62 35, 58 44" stroke="#2457FF" strokeWidth="3.2" strokeLinecap="round" />
            <circle cx="90" cy="27" r="4.2" fill="#101010" />
          </svg>
        </div>
      </div>

      {/* Patrol 3: Sunshine Butterflyfish with diamond body & bold ink stripes */}
      <div
        ref={(el) => {
          patrolRefs.current[2] = el;
        }}
        className="pop-fish-right absolute top-[72%] left-0 opacity-[0.28] sm:opacity-[0.34]"
        style={{ animationDuration: "58s", animationDelay: "-21s" }}
      >
        <svg width="86" height="62" viewBox="0 0 112 80" fill="none" className="w-14 h-auto sm:w-[86px]">
          <g className="pop-tail-wag" style={{ transformOrigin: "28px 40px" }}>
            <path d="M30 40 L6 20 L14 40 L6 60 Z" fill="#FFFFFF" stroke="#101010" strokeWidth="2.3" strokeLinejoin="round" />
          </g>
          {/* Diamond Butterflyfish silhouette */}
          <path d="M26 40 C38 8, 72 4, 96 34 L108 40 L96 46 C72 76, 38 72, 26 40 Z" fill="#FFD83D" stroke="#101010" strokeWidth="2.5" strokeLinejoin="round" />
          {/* Tall dorsal & anal red rim */}
          <path d="M44 16 C58 6, 76 10, 88 26" stroke="#FF3535" strokeWidth="4.5" strokeLinecap="round" fill="none" />
          <path d="M46 64 C60 72, 76 68, 88 54" stroke="#2457FF" strokeWidth="4" strokeLinecap="round" fill="none" />
          {/* Classic vertical stripes */}
          <path d="M50 16 L48 64" stroke="#101010" strokeWidth="3" strokeLinecap="round" />
          <path d="M68 12 L66 68" stroke="#101010" strokeWidth="3" strokeLinecap="round" />
          {/* False eye spot near tail (authentic butterflyfish detail!) */}
          <circle cx="40" cy="30" r="4.5" fill="#101010" />
          <circle cx="40" cy="30" r="2" fill="#FFFFFF" />
          {/* Real eye */}
          <circle cx="88" cy="35" r="4.5" fill="#FFFFFF" stroke="#101010" strokeWidth="2" />
          <circle cx="89" cy="35" r="2" fill="#101010" />
          <circle cx="87.4" cy="33.5" r="1" fill="#FFFFFF" />
        </svg>
      </div>

      {/* ─── DRIFTING MULTI-LAYERED JELLYFISH ─── */}
      <div className="pop-jelly absolute right-[4%] sm:right-[9%] top-[24%] opacity-[0.22] sm:opacity-[0.29]">
        <svg width="88" height="134" viewBox="0 0 88 134" fill="none" className="w-12 h-auto sm:w-[88px]">
          {/* Soft inner dome glow */}
          <path
            d="M14 48 C14 14, 74 14, 74 48 C62 42, 54 50, 44 43 C34 50, 26 42, 14 48 Z"
            fill="#2457FF"
            fillOpacity="0.28"
            stroke="#101010"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          {/* Translucent inner radial ribs */}
          <path d="M44 18 C36 28, 34 38, 34 45" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
          <path d="M44 18 C52 28, 54 38, 54 45" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
          <path d="M44 18 L44 43" stroke="#FFD83D" strokeWidth="1.8" strokeLinecap="round" opacity="0.7" />
          {/* Decorative Pop spots */}
          <circle cx="30" cy="31" r="3.2" fill="#FFD83D" stroke="#101010" strokeWidth="1.3" />
          <circle cx="56" cy="28" r="2.6" fill="#FF3535" stroke="#101010" strokeWidth="1.3" />
          <circle cx="44" cy="33" r="1.8" fill="#FFFFFF" />
          {/* 6 graceful ribbon tentacles */}
          <g className="pop-tentacles">
            <path d="M18 46 C10 68, 26 88, 16 118" stroke="#101010" strokeWidth="1.8" strokeLinecap="round" fill="none" />
            <path d="M29 47 C36 72, 20 94, 30 128" stroke="#2457FF" strokeWidth="2.2" strokeLinecap="round" fill="none" />
            <path d="M39 46 C32 68, 46 86, 38 114" stroke="#FFD83D" strokeWidth="1.8" strokeLinecap="round" fill="none" />
            <path d="M49 46 C56 68, 42 86, 50 116" stroke="#FF3535" strokeWidth="2" strokeLinecap="round" fill="none" />
            <path d="M59 47 C52 72, 68 94, 58 126" stroke="#2457FF" strokeWidth="1.8" strokeLinecap="round" fill="none" />
            <path d="M70 46 C78 68, 62 88, 72 114" stroke="#101010" strokeWidth="1.7" strokeLinecap="round" fill="none" />
          </g>
        </svg>
      </div>

      {/* ─── DETAILED POP ART OCTOPUS (with suction-cup dots!) ─── */}
      <div className="pop-octopus absolute bottom-5 sm:bottom-8 left-[12%] sm:left-[18%] opacity-[0.27] sm:opacity-[0.33]">
        <svg width="124" height="106" viewBox="0 0 124 106" fill="none" className="w-[72px] h-auto sm:w-[124px]">
          <g className="pop-tentacles">
            {/* Back curls */}
            <path d="M30 56 C14 68, 6 82, 18 94 C24 100, 32 90, 26 84" stroke="#FF3535" strokeWidth="8" strokeLinecap="round" fill="none" />
            <path d="M30 56 C14 68, 6 82, 18 94 C24 100, 32 90, 26 84" stroke="#101010" strokeWidth="1.8" strokeLinecap="round" fill="none" />
            <path d="M94 56 C110 68, 118 82, 106 94 C100 100, 92 90, 98 84" stroke="#FF3535" strokeWidth="8" strokeLinecap="round" fill="none" />
            <path d="M94 56 C110 68, 118 82, 106 94 C100 100, 92 90, 98 84" stroke="#101010" strokeWidth="1.8" strokeLinecap="round" fill="none" />
            {/* Mid curls */}
            <path d="M46 60 C34 76, 36 94, 50 96" stroke="#FF3535" strokeWidth="8" strokeLinecap="round" fill="none" />
            <path d="M46 60 C34 76, 36 94, 50 96" stroke="#101010" strokeWidth="1.8" strokeLinecap="round" fill="none" />
            <path d="M78 60 C90 76, 88 94, 74 96" stroke="#FF3535" strokeWidth="8" strokeLinecap="round" fill="none" />
            <path d="M78 60 C90 76, 88 94, 74 96" stroke="#101010" strokeWidth="1.8" strokeLinecap="round" fill="none" />
            {/* Center arm */}
            <path d="M62 62 C62 80, 54 94, 66 100" stroke="#FF3535" strokeWidth="8" strokeLinecap="round" fill="none" />
            <path d="M62 62 C62 80, 54 94, 66 100" stroke="#101010" strokeWidth="1.8" strokeLinecap="round" fill="none" />
            {/* Suction cup accents */}
            <circle cx="16" cy="80" r="1.8" fill="#FFD83D" />
            <circle cx="40" cy="82" r="1.8" fill="#FFD83D" />
            <circle cx="60" cy="86" r="1.8" fill="#FFD83D" />
            <circle cx="84" cy="82" r="1.8" fill="#FFD83D" />
            <circle cx="108" cy="80" r="1.8" fill="#FFD83D" />
          </g>
          {/* Expressive rounded mantle */}
          <path
            d="M32 52 C26 22, 46 8, 62 8 C78 8, 98 22, 92 52 C90 62, 76 65, 62 65 C48 65, 34 62, 32 52 Z"
            fill="#FF3535"
            stroke="#101010"
            strokeWidth="2.5"
          />
          {/* Mantle shine & Pop spots */}
          <path d="M44 24 C48 16, 56 14, 62 14" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.65" fill="none" />
          <circle cx="75" cy="24" r="4" fill="#FFD83D" stroke="#101010" strokeWidth="1.2" />
          <circle cx="82" cy="33" r="2.2" fill="#FFFFFF" opacity="0.9" />
          {/* Glossy dual-highlight eyes */}
          <circle cx="50" cy="44" r="5.8" fill="#FFFFFF" stroke="#101010" strokeWidth="2.2" />
          <circle cx="51.2" cy="44" r="2.6" fill="#101010" />
          <circle cx="49.4" cy="42.2" r="1.2" fill="#FFFFFF" />
          <circle cx="74" cy="44" r="5.8" fill="#FFFFFF" stroke="#101010" strokeWidth="2.2" />
          <circle cx="75.2" cy="44" r="2.6" fill="#101010" />
          <circle cx="73.4" cy="42.2" r="1.2" fill="#FFFFFF" />
        </svg>
      </div>

      {/* ─── FULL-WIDTH FACETED OCEAN ROCKS, MOSS, PEBBLES & SHELL (behind plants) ─── */}
      <svg
        viewBox="0 0 1440 88"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-0 right-0 w-full h-[44px] sm:h-[72px] opacity-[0.38] sm:opacity-[0.46]"
        fill="none"
      >
        {/* Back ridge boulders with two-tone shadow facets */}
        <path d="M-10 88 C12 28, 96 20, 138 50 C172 30, 238 34, 274 88 Z" fill="#D8D8D8" stroke="#101010" strokeWidth="2.1" />
        <path d="M84 26 C110 34, 132 54, 142 88 L274 88 C242 36, 174 32, 138 50 Z" fill="#C4C4C4" opacity="0.65" />
        {/* Moss cap */}
        <path d="M36 42 C56 26, 86 22, 108 32 C92 34, 68 38, 48 48 Z" fill="#12B886" opacity="0.8" />

        <path d="M294 88 C332 38, 412 30, 458 58 C490 42, 544 48, 572 88 Z" fill="#D2D2D2" stroke="#101010" strokeWidth="2.1" />
        <path d="M364 42 C398 44, 434 62, 452 88 L572 88 C544 48, 490 42, 458 58 Z" fill="#BDBDBD" opacity="0.6" />

        <path d="M616 88 C654 44, 742 32, 798 56 C836 38, 902 42, 938 88 Z" fill="#DBDBDB" stroke="#101010" strokeWidth="2.1" />
        <path d="M742 38 C768 44, 788 64, 798 88 L938 88 C902 42, 836 38, 798 56 Z" fill="#C6C6C6" opacity="0.6" />
        <path d="M668 48 C698 34, 728 32, 756 42 C730 44, 700 46, 678 54 Z" fill="#12B886" opacity="0.72" />

        <path d="M976 88 C1020 30, 1118 24, 1170 52 C1226 20, 1346 20, 1450 58 L1450 88 Z" fill="#CCCCCC" stroke="#101010" strokeWidth="2.1" />
        <path d="M1260 28 C1224 44, 1200 62, 1192 88 L1450 88 L1450 58 C1392 34, 1320 22, 1260 28 Z" fill="#B8B8B8" opacity="0.58" />
        <path d="M1238 34 C1268 20, 1308 18, 1340 28 C1308 30, 1272 34, 1248 42 Z" fill="#12B886" opacity="0.78" />

        {/* Front smooth rounded ocean stones + highlight arcs */}
        <ellipse cx="74" cy="78" rx="48" ry="22" fill="#BDBDBD" stroke="#101010" strokeWidth="2.1" />
        <path d="M44 69 C60 60, 88 60, 102 67" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.78" />
        <ellipse cx="192" cy="80" rx="34" ry="15" fill="#C8C8C8" stroke="#101010" strokeWidth="2" />
        <ellipse cx="384" cy="80" rx="44" ry="18" fill="#B7B7B7" stroke="#101010" strokeWidth="2.1" />
        <path d="M356 72 C372 64, 398 64, 412 71" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.75" />
        <ellipse cx="516" cy="82" rx="28" ry="12" fill="#CFCFCF" stroke="#101010" strokeWidth="1.9" />
        <ellipse cx="708" cy="78" rx="50" ry="20" fill="#BBBBBB" stroke="#101010" strokeWidth="2.1" />
        <path d="M678 69 C698 60, 724 60, 740 67" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.75" />
        <ellipse cx="868" cy="81" rx="34" ry="14" fill="#C5C5C5" stroke="#101010" strokeWidth="1.9" />
        <ellipse cx="1078" cy="78" rx="46" ry="19" fill="#B5B5B5" stroke="#101010" strokeWidth="2.1" />
        <path d="M1048 70 C1066 61, 1092 61, 1108 68" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" opacity="0.75" />
        <ellipse cx="1298" cy="77" rx="60" ry="23" fill="#C0C0C0" stroke="#101010" strokeWidth="2.1" />
        <path d="M1262 67 C1286 56, 1318 56, 1340 65" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.78" />

        {/* Tiny nestled Pop Art Scallop Shell on center-left rock */}
        <g transform="translate(556, 56)">
          <path d="M2 24 C0 10, 12 2, 22 2 C32 2, 44 10, 42 24 Z" fill="#FFD83D" stroke="#101010" strokeWidth="2" strokeLinejoin="round" />
          <path d="M22 24 L10 8 M22 24 L16 4 M22 24 L22 3 M22 24 L28 4 M22 24 L34 8" stroke="#101010" strokeWidth="1.3" opacity="0.65" />
        </g>

        {/* Tiny Coral Anemone Tuft on right boulder */}
        <g transform="translate(950, 52)">
          <path d="M8 28 C4 18, 2 10, 6 4 M16 28 C14 16, 14 8, 16 2 M24 28 C26 16, 28 8, 26 4 M32 28 C36 18, 38 12, 36 6" stroke="#FF3535" strokeWidth="4.2" strokeLinecap="round" />
          <path d="M8 28 C4 18, 2 10, 6 4 M16 28 C14 16, 14 8, 16 2 M24 28 C26 16, 28 8, 26 4 M32 28 C36 18, 38 12, 36 6" stroke="#101010" strokeWidth="1.2" strokeLinecap="round" />
        </g>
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
