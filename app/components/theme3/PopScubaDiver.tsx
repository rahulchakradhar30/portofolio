"use client";

import React, { useEffect, useRef } from "react";

/**
 * Editorial Screenprint Pop Art Scuba Diver.
 * - Pure White Pop Art palette (#101010 ink, #2457FF wetsuit, #FFD83D tank, #FF3535 mask/fin accents).
 * - Smoothly descends with page scroll (passive scroll listener + rAF lerp — zero React re-renders).
 * - Alternating articulated fin kicks, trailing air hose, subtle headlamp beam cone,
 *   and continuous exhaled bubble plume rising from the regulator mouthpiece.
 */
export default function PopScubaDiver() {
  const diverRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = diverRef.current;
    if (!el) return;

    let currentY = window.innerHeight * 0.19;
    let targetY = currentY;
    let currentX = 0;
    let targetX = 0;
    let currentTilt = -6;
    let targetTilt = -6;
    let lastScrollY = window.scrollY;
    let time = 0;
    let rafId = 0;

    const updateTargetFromScroll = () => {
      const h = window.innerHeight;
      const docHeight = Math.max(1, document.documentElement.scrollHeight - h);
      const progress = Math.max(0, Math.min(1, window.scrollY / docHeight));
      // Glide smoothly from 18vh near Hero down to 64vh near Contact/Footer
      targetY = h * (0.18 + progress * 0.46);
      const delta = window.scrollY - lastScrollY;
      lastScrollY = window.scrollY;
      // Pitch gently downward when scrolling down, upward when ascending
      targetTilt = Math.max(-16, Math.min(14, -6 + delta * 0.25));
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const nx = e.clientX / Math.max(1, window.innerWidth) - 0.5;
      targetX = nx * -16; // gentle counter-drift parallax
    };

    updateTargetFromScroll();
    window.addEventListener("scroll", updateTargetFromScroll, { passive: true });
    window.addEventListener("resize", updateTargetFromScroll, { passive: true });
    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    const tick = () => {
      time += 0.016;
      const buoyY = Math.sin(time * 0.85) * 11;
      const buoyX = Math.cos(time * 0.52) * 8;
      const buoyRot = Math.sin(time * 0.65) * 2.8;

      currentY += (targetY - currentY) * 0.045;
      currentX += (targetX - currentX) * 0.035;
      currentTilt += (targetTilt - currentTilt) * 0.04;
      // Relax scroll pitch back toward calm neutral hover
      targetTilt += (-6 - targetTilt) * 0.03;

      el.style.transform = `translate3d(${(currentX + buoyX).toFixed(1)}px, ${(
        currentY + buoyY
      ).toFixed(1)}px, 0) rotate(${(currentTilt + buoyRot).toFixed(1)}deg)`;

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", updateTargetFromScroll);
      window.removeEventListener("resize", updateTargetFromScroll);
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, []);

  return (
    <div
      ref={diverRef}
      className="fixed top-0 right-[1%] sm:right-[4%] lg:right-[6%] z-[-1] pointer-events-none select-none opacity-[0.26] sm:opacity-[0.34] will-change-transform"
    >
      {/* Exhaled Regulator Bubble Plume */}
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

      {/* Screenprint Pop Art Scuba Diver Illustration (facing left into the viewport) */}
      <svg
        width="184"
        height="112"
        viewBox="0 0 220 132"
        fill="none"
        className="w-[108px] sm:w-[152px] lg:w-[184px] h-auto"
      >
        {/* Whisper-faint headlamp light cone sweeping left */}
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
          {/* Back red-tipped fin */}
          <path
            d="M184 79 L214 82 C216 90, 212 97, 206 100 L180 90 Z"
            fill="#FF3535"
            stroke="#101010"
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <path d="M186 85 L208 90" stroke="#FFFFFF" strokeWidth="1.4" opacity="0.6" />
        </g>

        {/* Air hose sweeping from yellow tank valve to regulator mouthpiece */}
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
          {/* Tank valve manifold */}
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
          {/* Glossy highlight bar on tank */}
          <path
            d="M104 22 L132 18"
            stroke="#FFFFFF"
            strokeWidth="2.4"
            strokeLinecap="round"
            opacity="0.75"
          />
          {/* Tank harness straps */}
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
        {/* Crisp white & yellow athletic suit seam stripes */}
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
        {/* Utility weight belt */}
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
          {/* Front red-tipped flipper */}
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

        {/* Back trailing arm */}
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
        {/* Glove + mini glowing sonar beacon in hand */}
        <circle cx="53" cy="73" r="5" fill="#101010" />
        <circle cx="48" cy="73" r="2.8" fill="#FFD83D" stroke="#101010" strokeWidth="1.4" />

        {/* Front bent arm holding torch/compass */}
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
        {/* Wrist dive computer dial */}
        <rect x="52" y="59" width="7" height="5" rx="1" fill="#FFD83D" stroke="#101010" strokeWidth="1.2" />

        {/* Diver head + classic wetsuit hood */}
        <circle
          cx="69"
          cy="45"
          r="16.5"
          fill="#101010"
          stroke="#101010"
          strokeWidth="2.4"
        />
        {/* Top hood highlight */}
        <path
          d="M62 32 C69 29, 76 31, 81 36"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.45"
          fill="none"
        />
        {/* Red diving mask frame */}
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
        {/* Panoramic visor glass with crisp diagonal Pop reflection */}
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
        <path
          d="M55 46 L61 38"
          stroke="#2457FF"
          strokeWidth="2.6"
          strokeLinecap="round"
          opacity="0.5"
        />
        {/* Regulator mouthpiece */}
        <rect x="55" y="52" width="10" height="7" rx="2.5" fill="#FFD83D" stroke="#101010" strokeWidth="1.9" />
        <circle cx="58.5" cy="55.5" r="1.4" fill="#101010" />
        {/* Mask strap */}
        <path d="M72 41 L84 44" stroke="#FF3535" strokeWidth="3.2" strokeLinecap="round" />
        {/* Headlamp mounted on hood */}
        <rect x="57" y="27" width="10" height="6" rx="2" transform="rotate(-10 57 27)" fill="#FFD83D" stroke="#101010" strokeWidth="1.8" />
        <circle cx="57" cy="30" r="2.2" fill="#FFFFFF" stroke="#101010" strokeWidth="1.2" />
      </svg>
    </div>
  );
}
