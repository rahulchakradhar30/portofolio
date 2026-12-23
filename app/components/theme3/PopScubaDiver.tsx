"use client";

import React, { useEffect, useRef } from "react";

/**
 * Free-Roaming Scroll-Reactive Pop Art Scuba Diver.
 * - Swims smoothly across the ENTIRE viewport width (left ↔ right sinusoidal exploration)
 *   while descending deeper as the user scrolls down the portfolio.
 * - Auto-flips upright (`scaleX`) when changing direction so headlamp, mask,
 *   and exhaled bubble plume always lead naturally.
 * - Pure GPU `translate3d` / `scaleX` / `rotate` on a single fixed compositor layer
 *   (zero React re-renders, zero layout thrash, butter-smooth on mobile & desktop).
 */
export default function PopScubaDiver() {
  const diverRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = diverRef.current;
    if (!el) return;

    const w0 = window.innerWidth;
    const h0 = window.innerHeight;
    let currentX = w0 * 0.62;
    let currentY = h0 * 0.28;
    let targetY = currentY;
    let currentTilt = -3;
    let facingRight = false; // start swimming LEFT straight across the center!
    let vx = w0 < 640 ? -0.58 : -0.92;
    let lastScrollY = window.scrollY;
    let scrollPitch = 0;
    let time = 0;
    let rafId = 0;

    const updateScroll = () => {
      const h = window.innerHeight;
      const docHeight = Math.max(1, document.documentElement.scrollHeight - h);
      const progress = Math.max(0, Math.min(1, window.scrollY / docHeight));
      targetY = h * (0.18 + progress * 0.48);
      const delta = window.scrollY - lastScrollY;
      lastScrollY = window.scrollY;
      scrollPitch = Math.max(-14, Math.min(14, delta * 0.2));
    };

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll, { passive: true });

    const tick = () => {
      time += 0.016;
      const w = window.innerWidth;
      const isMobile = w < 640;
      const diverHalfW = isMobile ? 54 : 92;

      // Steady constant-speed full-ocean crossing (never camps on left/right edges!)
      const minX = diverHalfW + 8;
      const maxX = Math.max(minX + 60, w - diverHalfW - 8);
      const cruiseSpeed = isMobile ? 0.58 : 0.92;

      if (currentX <= minX) facingRight = true;
      else if (currentX >= maxX) facingRight = false;

      // Gentle deceleration only in the final 70px before turning smoothly
      const distToEdge = facingRight ? maxX - currentX : currentX - minX;
      const edgeEase = Math.min(1, Math.max(0.35, distToEdge / 70));
      const desiredVx = (facingRight ? 1 : -1) * cruiseSpeed * edgeEase;

      vx += (desiredVx - vx) * 0.08;
      currentX += vx;

      const buoyY = Math.sin(time * 1.15) * (isMobile ? 9 : 16);
      const buoyRot = Math.sin(time * 0.85) * 3;

      currentY += (targetY - currentY) * 0.04;
      scrollPitch *= 0.94;

      const desiredTilt = -2 + scrollPitch + buoyRot;
      currentTilt += (desiredTilt - currentTilt) * 0.06;

      // SVG naturally faces LEFT; mirror horizontally when swimming RIGHT
      const scaleX = facingRight ? -1 : 1;
      const drawX = currentX - diverHalfW;
      const drawY = currentY + buoyY - 56;

      el.style.transform = `translate3d(${drawX.toFixed(1)}px, ${drawY.toFixed(
        1
      )}px, 0) scaleX(${scaleX}) rotate(${currentTilt.toFixed(1)}deg)`;

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
    };
  }, []);

  return (
    <div
      ref={diverRef}
      className="fixed top-0 left-0 z-[-1] pointer-events-none select-none opacity-[0.25] sm:opacity-[0.34] will-change-transform"
    >
      {/* Exhaled Regulator Bubble Plume (auto-flips with diver direction!) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[18px] left-[18px] sm:top-[28px] sm:left-[30px]"
      >
        {[
          { delay: "0s", dur: "3.4s", size: 8, dx: "-6px" },
          { delay: "0.75s", dur: "3.9s", size: 5, dx: "-14px" },
          { delay: "1.5s", dur: "3.2s", size: 10, dx: "2px" },
          { delay: "2.15s", dur: "4.1s", size: 6, dx: "-10px" },
          { delay: "2.8s", dur: "3.6s", size: 7, dx: "6px" },
        ].map((b, idx) => (
          <span
            key={idx}
            className="pop-diver-bubble absolute rounded-full border-[1.6px] border-[#2457FF] bg-[#FFFFFF]/80"
            style={
              {
                width: `${b.size}px`,
                height: `${b.size}px`,
                animationDelay: b.delay,
                animationDuration: b.dur,
                "--diver-bx": b.dx,
              } as React.CSSProperties
            }
          >
            <span className="block h-[2px] w-[2px] rounded-full bg-[#FFFFFF] ml-[1.5px] mt-[1.5px]" />
          </span>
        ))}
      </div>

      {/* Screenprint Pop Art Scuba Diver Illustration (faces left naturally) */}
      <svg
        width="184"
        height="112"
        viewBox="0 0 220 132"
        fill="none"
        className="w-[108px] sm:w-[152px] lg:w-[184px] h-auto"
      >
        {/* Whisper-faint headlamp light cone sweeping ahead */}
        <path
          d="M52 44 L2 14 L2 78 Z"
          fill="#FFD83D"
          fillOpacity="0.16"
          className="pop-headlamp-beam"
        />

        {/* Back leg + articulated kicking flipper */}
        <g className="pop-fin-kick-b" style={{ transformOrigin: "132px 62px" }}>
          <path
            d="M132 62 C152 66, 170 74, 186 80 L182 91 C164 85, 146 78, 128 73 Z"
            fill="#1D44CC"
            stroke="#101010"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path
            d="M184 79 L214 82 C216 90, 212 97, 206 100 L180 90 Z"
            fill="#FF3535"
            stroke="#101010"
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <path d="M186 85 L208 90" stroke="#FFFFFF" strokeWidth="1.4" opacity="0.6" />
        </g>

        {/* Air hose sweeping from tank valve to regulator mouthpiece */}
        <path
          d="M98 22 C84 12, 62 18, 55 44 C53 51, 56 56, 62 56"
          stroke="#101010"
          strokeWidth="3.2"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M98 22 C84 12, 62 18, 55 44 C53 51, 56 56, 62 56"
          stroke="#FFD83D"
          strokeWidth="1.1"
          strokeLinecap="round"
          fill="none"
          strokeDasharray="3 3"
        />

        {/* Yellow twin-strap oxygen tank */}
        <g>
          <rect
            x="92"
            y="18"
            width="52"
            height="22"
            rx="11"
            transform="rotate(-8 92 18)"
            fill="#FFD83D"
            stroke="#101010"
            strokeWidth="2.5"
          />
          <rect
            x="87"
            y="22"
            width="8"
            height="10"
            rx="2"
            transform="rotate(-8 87 22)"
            fill="#101010"
          />
          <circle cx="94" cy="20" r="3" fill="#FF3535" stroke="#101010" strokeWidth="1.6" />
          <path
            d="M104 22 L132 18"
            stroke="#FFFFFF"
            strokeWidth="2.4"
            strokeLinecap="round"
            opacity="0.75"
          />
          <path d="M105 16 L108 40" stroke="#101010" strokeWidth="3" />
          <path d="M128 13 L131 37" stroke="#101010" strokeWidth="3" />
        </g>

        {/* Streamlined torso wetsuit */}
        <path
          d="M78 44 C92 34, 120 34, 138 48 L135 69 C116 74, 92 70, 74 61 Z"
          fill="#2457FF"
          stroke="#101010"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path
          d="M84 48 C100 42, 118 43, 134 53"
          stroke="#FFFFFF"
          strokeWidth="2.6"
          strokeLinecap="round"
          opacity="0.85"
        />
        <path
          d="M82 56 C100 52, 116 54, 132 62"
          stroke="#FFD83D"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path d="M125 43 L123 70" stroke="#101010" strokeWidth="5.5" />
        <rect x="120" y="52" width="6" height="7" fill="#FFD83D" stroke="#101010" strokeWidth="1.2" />

        {/* Front leg + articulated kicking flipper */}
        <g className="pop-fin-kick-a" style={{ transformOrigin: "130px 58px" }}>
          <path
            d="M130 56 C152 54, 172 52, 190 50 L191 63 C172 67, 152 69, 129 69 Z"
            fill="#2457FF"
            stroke="#101010"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path d="M136 60 C154 58, 172 56, 188 55" stroke="#FFFFFF" strokeWidth="1.8" opacity="0.7" />
          <path
            d="M188 50 L216 38 C220 45, 219 56, 214 62 L189 63 Z"
            fill="#FF3535"
            stroke="#101010"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path d="M192 55 L212 48" stroke="#FFD83D" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M193 59 L212 56" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" opacity="0.7" />
        </g>

        {/* Back trailing arm + glowing sonar beacon */}
        <path
          d="M90 58 C80 68, 68 74, 56 73"
          stroke="#101010"
          strokeWidth="11"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M90 58 C80 68, 68 74, 56 73"
          stroke="#2457FF"
          strokeWidth="6.5"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx="53" cy="73" r="5" fill="#101010" />
        <circle cx="48" cy="73" r="2.8" fill="#FFD83D" stroke="#101010" strokeWidth="1.4" />

        {/* Front bent arm + wrist dive computer */}
        <path
          d="M92 51 C76 58, 62 66, 48 62"
          stroke="#101010"
          strokeWidth="12"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M92 51 C76 58, 62 66, 48 62"
          stroke="#2457FF"
          strokeWidth="7"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx="47" cy="61" r="5.2" fill="#101010" />
        <rect x="52" y="59" width="7" height="5" rx="1" fill="#FFD83D" stroke="#101010" strokeWidth="1.2" />

        {/* Diver head + hood */}
        <circle cx="69" cy="45" r="16.5" fill="#101010" stroke="#101010" strokeWidth="2.4" />
        <path d="M62 32 C69 29, 76 31, 81 36" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.45" fill="none" />
        {/* Red mask frame */}
        <rect
          x="50"
          y="36"
          width="22"
          height="14"
          rx="5"
          transform="rotate(-6 50 36)"
          fill="#FF3535"
          stroke="#101010"
          strokeWidth="2.2"
        />
        {/* Panoramic glass visor with glossy reflection */}
        <rect
          x="52.5"
          y="38.5"
          width="16.5"
          height="9"
          rx="3"
          transform="rotate(-6 52.5 38.5)"
          fill="#FFFFFF"
          stroke="#101010"
          strokeWidth="1.6"
        />
        <path d="M55 46 L61 38" stroke="#2457FF" strokeWidth="2.6" strokeLinecap="round" opacity="0.5" />
        {/* Regulator mouthpiece */}
        <rect x="55" y="52" width="10" height="7" rx="2.5" fill="#FFD83D" stroke="#101010" strokeWidth="1.9" />
        <circle cx="58.5" cy="55.5" r="1.4" fill="#101010" />
        {/* Mask strap */}
        <path d="M72 41 L84 44" stroke="#FF3535" strokeWidth="3.2" strokeLinecap="round" />
        {/* Headlamp */}
        <rect x="57" y="27" width="10" height="6" rx="2" transform="rotate(-10 57 27)" fill="#FFD83D" stroke="#101010" strokeWidth="1.8" />
        <circle cx="57" cy="30" r="2.2" fill="#FFFFFF" stroke="#101010" strokeWidth="1.2" />
      </svg>
    </div>
  );
}
