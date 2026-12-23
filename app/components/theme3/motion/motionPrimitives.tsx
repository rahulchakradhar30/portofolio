"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { POP_EASE, POP_TRANSITION, POP_VIEWPORT } from "./transitions";
import { popClipRuleVariants } from "./variants";

interface PopRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  blur?: boolean;
  reducedMotion?: boolean;
}

export function PopReveal({
  children,
  className = "",
  delay = 0,
  y = 28,
  blur = false,
  reducedMotion = false,
}: PopRevealProps) {
  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{
        opacity: 0,
        y,
        ...(blur ? { filter: "blur(7px)" } : {}),
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        ...(blur ? { filter: "blur(0px)" } : {}),
      }}
      viewport={POP_VIEWPORT}
      transition={{
        duration: 0.72,
        delay,
        ease: POP_EASE.editorial,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface MaskLineRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  reducedMotion?: boolean;
  immediate?: boolean;
}

export function MaskLineReveal({
  children,
  className = "",
  delay = 0,
  reducedMotion = false,
  immediate = false,
}: MaskLineRevealProps) {
  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: "108%", skewY: 2, opacity: 0.01 }}
        {...(immediate
          ? { animate: { y: "0%", skewY: 0, opacity: 1 } }
          : {
              whileInView: { y: "0%", skewY: 0, opacity: 1 },
              viewport: POP_VIEWPORT,
            })}
        transition={{
          duration: 0.78,
          delay,
          ease: POP_EASE.editorial,
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}

interface SplitCharRevealProps {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  reducedMotion?: boolean;
  immediate?: boolean;
}

export function SplitCharReveal({
  text,
  className = "",
  delay = 0,
  stagger = 0.022,
  reducedMotion = false,
  immediate = false,
}: SplitCharRevealProps) {
  if (reducedMotion) {
    return <span className={className}>{text}</span>;
  }

  const chars = Array.from(text);

  return (
    <span className={`inline-block ${className}`} aria-label={text}>
      {chars.map((char, idx) => (
        <span
          key={`${char}-${idx}`}
          className="inline-block overflow-hidden align-top"
          aria-hidden="true"
        >
          <motion.span
            className="inline-block will-change-transform"
            initial={{ y: "105%", opacity: 0, filter: "blur(4px)" }}
            {...(immediate
              ? { animate: { y: "0%", opacity: 1, filter: "blur(0px)" } }
              : {
                  whileInView: { y: "0%", opacity: 1, filter: "blur(0px)" },
                  viewport: POP_VIEWPORT,
                })}
            transition={{
              duration: 0.56,
              delay: delay + idx * stagger,
              ease: POP_EASE.editorial,
            }}
          >
            {char === " " ? "\u00A0" : char}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
  reducedMotion?: boolean;
}

export function MagneticButton({
  children,
  className = "",
  strength = 0.24,
  reducedMotion = false,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, POP_TRANSITION.magnetic);
  const springY = useSpring(y, POP_TRANSITION.magnetic);

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(dx * strength);
    y.set(dy * strength);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      style={reducedMotion ? undefined : { x: springX, y: springY }}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}

interface PopTiltCardProps {
  children: React.ReactNode;
  className?: string;
  reducedMotion?: boolean;
}

export function PopTiltCard({
  children,
  className = "",
  reducedMotion = false,
}: PopTiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const sRotX = useSpring(rotateX, POP_TRANSITION.tilt);
  const sRotY = useSpring(rotateY, POP_TRANSITION.tilt);

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || !ref.current || e.pointerType === "touch") return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rotateX.set(-py * 5.5);
    rotateY.set(px * 5.5);
  };

  const handleLeave = () => {
    setHovered(false);
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onPointerEnter={() => setHovered(true)}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={
        reducedMotion
          ? undefined
          : {
              rotateX: sRotX,
              rotateY: sRotY,
              transformPerspective: 900,
              zIndex: hovered ? 10 : 1,
            }
      }
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ParallaxLayerProps {
  children: React.ReactNode;
  className?: string;
  speed?: number; // px offset across scroll
  reducedMotion?: boolean;
}

export function ParallaxLayer({
  children,
  className = "",
  speed = 48,
  reducedMotion = false,
}: ParallaxLayerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-speed, speed]);

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }}>{children}</motion.div>
    </div>
  );
}

interface PopMarqueeProps {
  items: string[];
  className?: string;
  direction?: "left" | "right";
  durationSeconds?: number;
  separator?: string;
  accentColor?: string;
}

export function PopMarquee({
  items,
  className = "",
  direction = "left",
  durationSeconds = 26,
  separator = "✦",
  accentColor = "#2457FF",
}: PopMarqueeProps) {
  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div
      className={`pop-marquee-wrapper w-full overflow-hidden select-none ${className}`}
      style={{ "--marquee-duration": `${durationSeconds}s` } as React.CSSProperties}
      aria-hidden="true"
    >
      <div className={direction === "left" ? "pop-marquee-track-left" : "pop-marquee-track-right"}>
        {[0, 1].map((copyIdx) => (
          <div key={copyIdx} className="flex shrink-0 items-center">
            {repeated.map((item, idx) => (
              <span key={`${copyIdx}-${idx}`} className="flex items-center whitespace-nowrap">
                <span className="px-5">{item}</span>
                <span
                  className="inline-block text-[0.75em] font-black"
                  style={{ color: accentColor }}
                >
                  {separator}
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

interface SectionIndexRuleProps {
  index: string;
  label: string;
  accent?: string;
  reducedMotion?: boolean;
}

function OdometerDepth({
  value,
  reducedMotion = false,
}: {
  value: number;
  reducedMotion?: boolean;
}) {
  const containerRef = useRef<HTMLSpanElement>(null);
  const inView = useInView(containerRef, { once: false, amount: 0.2 });
  const digits = String(value).split("");
  const strip = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

  return (
    <span
      ref={containerRef}
      className="inline-flex items-center font-mono text-[9px] sm:text-[10px] font-bold tracking-[0.04em] text-[#101010]/75 whitespace-nowrap leading-none"
      aria-hidden="true"
    >
      <span>-</span>
      {digits.map((ch, idx) => {
        const d = parseInt(ch, 10) || 0;
        const targetIndex = 10 + d;
        return (
          <span
            key={idx}
            className="relative inline-block overflow-hidden h-[1.15em] w-[0.62em]"
          >
            {reducedMotion ? (
              <span className="block h-[1.15em] leading-[1.15em] text-center">
                {d}
              </span>
            ) : (
              <motion.span
                initial={{ y: 0 }}
                animate={{
                  y: inView ? `-${targetIndex * 1.15}em` : "0em",
                }}
                transition={{
                  duration: 0.95 + idx * 0.24,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex flex-col will-change-transform"
              >
                {strip.map((n, sIdx) => (
                  <span
                    key={sIdx}
                    className="block h-[1.15em] leading-[1.15em] text-center shrink-0"
                  >
                    {n}
                  </span>
                ))}
              </motion.span>
            )}
          </span>
        );
      })}
      <span>M</span>
    </span>
  );
}

export function SectionIndexRule({
  index,
  label,
  accent = "#2457FF",
  reducedMotion = false,
}: SectionIndexRuleProps) {
  const numIdx = Math.max(1, parseInt(index, 10) || 1);
  const depthMeters = numIdx * 120;
  const ticks = 7;
  const activeTick = Math.min(ticks - 1, numIdx - 1);

  return (
    <div className="mb-6 sm:mb-10 md:mb-14">
      <div className="flex items-center justify-between gap-2 sm:gap-4 pb-2 sm:pb-3">
        <div className="flex items-center gap-2 sm:gap-3">
          <span
            className="inline-flex h-5 sm:h-7 items-center px-1.5 sm:px-2.5 text-[9px] sm:text-[11px] font-bold tracking-[0.14em] sm:tracking-[0.16em] uppercase border-[1.5px] sm:border-2 border-[#101010]"
            style={{
              backgroundColor: accent,
              color: accent === "#FFD83D" ? "#101010" : "#FFFFFF",
            }}
          >
            {index}
          </span>
          <span className="text-[9px] sm:text-[11px] md:text-xs font-bold uppercase tracking-[0.16em] sm:tracking-[0.2em] text-[#101010]">
            {label}
          </span>
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full pop-pulse-scale"
            style={{ backgroundColor: accent }}
          />
        </div>
        {/* Nautical Ocean Depth Scale */}
        <div
          aria-label={`Ocean depth ${depthMeters} meters`}
          className="flex items-center gap-2 sm:gap-3 shrink-0"
        >
          <div className="flex items-end gap-[3px] sm:gap-[4px]" aria-hidden="true">
            {Array.from({ length: ticks }).map((_, i) => {
              const isActive = i === activeTick;
              const isPassed = i < activeTick;
              const hClass =
                isActive
                  ? "h-3.5 sm:h-4 w-[2.5px] sm:w-[3px]"
                  : i % 2 === 0
                  ? "h-2.5 sm:h-3 w-[1.5px]"
                  : "h-1.5 sm:h-2 w-[1.5px]";
              return (
                <span
                  key={i}
                  className={`${hClass} transition-colors`}
                  style={{
                    backgroundColor: isActive
                      ? accent
                      : isPassed
                      ? "#101010"
                      : "rgba(16, 16, 16, 0.25)",
                  }}
                />
              );
            })}
          </div>
          <OdometerDepth value={depthMeters} reducedMotion={reducedMotion} />
        </div>
      </div>
      {reducedMotion ? (
        <div className="h-[2px] w-full bg-[#101010]" />
      ) : (
        <motion.div
          variants={popClipRuleVariants}
          initial="hidden"
          whileInView="visible"
          viewport={POP_VIEWPORT}
          className="h-[2px] w-full bg-[#101010]"
        />
      )}
    </div>
  );
}

interface PopTypewriterTextProps {
  text: string;
  className?: string;
  cursorColor?: string;
  speedMs?: number;
  maxDurationMs?: number;
  startDelayMs?: number;
  repeatIntervalMs?: number;
  reserveSpace?: boolean;
  reducedMotion?: boolean;
  immediate?: boolean;
}

/**
 * Scroll-triggered typewriter animation with a crisp Pop Art block cursor.
 * Supports optional maxDurationMs (caps total typing time), repeatIntervalMs,
 * and reserveSpace (prevents layout shift while typing).
 */
export function PopTypewriterText({
  text,
  className = "",
  cursorColor = "#FF3535",
  speedMs = 55,
  maxDurationMs,
  startDelayMs = 120,
  repeatIntervalMs = 0,
  reserveSpace = false,
  reducedMotion = false,
  immediate = false,
}: PopTypewriterTextProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: repeatIntervalMs === 0, amount: "some" });
  const shouldStart = immediate || inView;
  const [displayedCount, setDisplayedCount] = useState(reducedMotion ? text.length : 0);

  useEffect(() => {
    if (reducedMotion) {
      setDisplayedCount(text.length);
      return;
    }
    if (!shouldStart) return;

    let intervalId: number | undefined;
    let delayId: number | undefined;
    let repeatId: number | undefined;
    let cancelled = false;

    const totalLen = Math.max(1, text.length);
    const tickMs = maxDurationMs ? 16 : speedMs;
    const stepSize = maxDurationMs
      ? Math.max(1, Math.ceil((totalLen * tickMs) / maxDurationMs))
      : 1;

    const runType = (delay: number) => {
      if (cancelled) return;
      if (intervalId !== undefined) window.clearInterval(intervalId);
      setDisplayedCount(0);

      delayId = window.setTimeout(() => {
        if (cancelled) return;
        let current = 0;
        intervalId = window.setInterval(() => {
          current = Math.min(text.length, current + stepSize);
          setDisplayedCount(current);
          if (current >= text.length && intervalId !== undefined) {
            window.clearInterval(intervalId);
            intervalId = undefined;
            if (repeatIntervalMs > 0 && !cancelled) {
              repeatId = window.setTimeout(() => runType(120), repeatIntervalMs);
            }
          }
        }, tickMs);
      }, delay);
    };

    runType(startDelayMs);

    return () => {
      cancelled = true;
      if (delayId !== undefined) window.clearTimeout(delayId);
      if (intervalId !== undefined) window.clearInterval(intervalId);
      if (repeatId !== undefined) window.clearTimeout(repeatId);
    };
  }, [shouldStart, text, speedMs, maxDurationMs, startDelayMs, repeatIntervalMs, reducedMotion]);

  const visibleText = text.slice(0, displayedCount);
  const isDone = displayedCount >= text.length;

  const cursorEl = !reducedMotion ? (
    <motion.span
      aria-hidden="true"
      animate={{ opacity: [1, 1, 0, 0] }}
      transition={{
        duration: isDone ? 0.9 : 0.45,
        repeat: Infinity,
        times: [0, 0.49, 0.5, 1],
      }}
      className="ml-1 inline-block h-[0.78em] w-[0.14em] shrink-0 translate-y-[0.06em]"
      style={{ backgroundColor: cursorColor }}
    />
  ) : null;

  if (reserveSpace) {
    return (
      <span ref={ref} className={`relative inline-block w-full ${className}`} aria-label={text}>
        <span aria-hidden="true" className="invisible select-none">
          {text}
        </span>
        <span aria-hidden="true" className="absolute inset-0">
          {visibleText || "\u200B"}
          {cursorEl}
        </span>
      </span>
    );
  }

  return (
    <span ref={ref} className={`inline-flex items-baseline ${className}`} aria-label={text}>
      <span aria-hidden="true">{visibleText || "\u200B"}</span>
      {cursorEl}
    </span>
  );
}

interface PopCounterProps {
  value: number;
  suffix?: string;
  durationMs?: number;
  className?: string;
  reducedMotion?: boolean;
}

/**
 * Scroll-triggered number count-up for stats and skill percentages.
 */
export function PopCounter({
  value,
  suffix = "",
  durationMs = 950,
  className = "",
  reducedMotion = false,
}: PopCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: "some" });
  const [display, setDisplay] = useState(reducedMotion ? value : 0);

  useEffect(() => {
    if (reducedMotion) {
      setDisplay(value);
      return;
    }
    if (!inView) return;

    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / durationMs);
      // Cubic ease-out
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [inView, value, durationMs, reducedMotion]);

  return (
    <span ref={ref} className={className}>
      {display}
      {suffix}
    </span>
  );
}
