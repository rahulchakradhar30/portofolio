"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { MapPin, Sparkles } from "lucide-react";
import type { PortfolioContent } from "@/app/lib/types";
import { getSiteCopy } from "@/app/lib/siteCopy";
import { POP_EASE } from "./motion/transitions";
import {
  MagneticButton,
  MaskLineReveal,
  ParallaxLayer,
  PopMarquee,
  PopTypewriterText,
} from "./motion/motionPrimitives";

interface PopHeroProps {
  content: PortfolioContent | null;
  reducedMotion?: boolean;
}

export default function PopHero({ content, reducedMotion = false }: PopHeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const check = () => setIsDesktop(window.innerWidth >= 1024);
    check();
    window.addEventListener("resize", check, { passive: true });
    return () => window.removeEventListener("resize", check);
  }, []);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const shapeRotate = useTransform(scrollYProgress, [0, 1], [0, 55]);
  const titleY = useTransform(scrollYProgress, [0, 1], [0, 64]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, -40]);

  const rawTitle = (content?.heroTitle || "RAHUL CHAKRADHAR").trim().toUpperCase();
  const words = rawTitle.split(/\s+/);
  const firstLine = words.length > 2 ? words.slice(0, 2).join(" ") : words[0] || "RAHUL";
  const secondLine =
    words.length > 2
      ? words.slice(2).join(" ")
      : words.slice(1).join(" ") || "CHAKRADHAR";

  const tagline = content?.heroTagline || "CREATE YOUR OWN";
  const subtitle =
    content?.heroSubtitle ||
    "AI/ML Engineer • Full Stack Developer • Creative Technologist";
  const location = content?.location || "Bengaluru, Karnataka";
  const profileImage = content?.profileImage;
  const siteCopy = getSiteCopy(content);
  const heroCta1 = content?.siteCopy?.heroCTA1?.trim() || siteCopy.heroCTA1 || "Explore";
  const heroCta2 = content?.siteCopy?.heroCTA2?.trim() || siteCopy.headerHireCta || "Hire Me";
  const showAvailability = content?.availabilityEnabled !== false;
  const statusLabel =
    content?.availabilityStatus?.trim() ||
    content?.siteCopy?.heroBadge?.trim() ||
    "Open for Select Work";

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative w-full bg-transparent border-b-2 border-[#101010] overflow-x-clip"
    >
      {/* Main Asymmetric Hero Canvas */}
      <div className="relative z-10 w-full mx-auto max-w-[1600px] px-3 sm:px-6 lg:px-12 pt-5 pb-4 sm:pt-6 sm:pb-10 md:pt-14 md:pb-20 lg:pt-16 my-auto md:my-0">
        {/* Top Metadata Strip — 2 clean rows on mobile so full location is never truncated; single row on sm:+ */}
        <div className="mb-5 sm:mb-6 md:mb-12 flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-2 sm:gap-4 border-b border-[#101010] sm:border-b-2 pb-2.5 sm:pb-4">
          <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2 sm:gap-3 min-w-0">
            <span className="inline-flex w-fit items-center gap-1 sm:gap-2 border border-[#101010] sm:border-2 bg-[#FFD83D] px-2 py-0.5 sm:px-3 sm:py-1 text-[9px] sm:text-[11px] font-black uppercase tracking-[0.08em] sm:tracking-[0.2em] whitespace-nowrap shrink-0">
              <Sparkles className="h-2.5 w-2.5 sm:h-3.5 sm:w-3.5 shrink-0" />
              {tagline}
            </span>
            <div className="flex items-center justify-between sm:justify-start gap-2 w-full sm:w-auto min-w-0">
              <span className="inline-flex items-center gap-1 sm:gap-1.5 text-[9px] sm:text-[11px] font-bold uppercase tracking-[0.08em] sm:tracking-[0.16em] text-[#101010]/75 whitespace-nowrap">
                <MapPin className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-[#FF3535] shrink-0" />
                <span>{location}</span>
              </span>
              {showAvailability && (
                <div className="flex sm:hidden items-center gap-1.5 text-[8.5px] font-black uppercase tracking-[0.07em] text-[#101010] whitespace-nowrap shrink-0">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#2457FF] animate-pulse shrink-0" />
                  {statusLabel}
                </div>
              )}
            </div>
          </div>

          {showAvailability && (
            <div className="hidden sm:flex items-center gap-2 text-[11px] font-black uppercase tracking-[0.2em] text-[#101010] whitespace-nowrap shrink-0">
              <span className="h-2.5 w-2.5 rounded-full bg-[#2457FF] animate-pulse shrink-0" />
              {statusLabel}
            </div>
          )}
        </div>

        {/* Asymmetric 12-Col Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-8 items-start">
          {/* Left Typographic Monument (8 cols) — scroll parallax locked to desktop only */}
          <motion.div
            style={isDesktop && !reducedMotion ? { y: titleY } : undefined}
            className="lg:col-span-8 relative z-20"
          >
            {/* Decorative halftone patch anchored behind top-left */}
            <div
              aria-hidden="true"
              className="popart-halftone-blue pointer-events-none absolute -top-3 -left-2 h-16 w-16 sm:-top-5 sm:-left-3 sm:h-24 sm:w-24 opacity-25"
            />

            <h1
              id="hero-heading"
              className="relative font-bold uppercase leading-[0.9] tracking-[-0.035em] text-[#101010] text-[clamp(1.65rem,7.8vw,3.8rem)] sm:text-[clamp(2.2rem,10vw,8.4rem)]"
            >
              <MaskLineReveal delay={0.08} reducedMotion={reducedMotion} immediate>
                <span className="block whitespace-nowrap sm:whitespace-normal">{firstLine}</span>
              </MaskLineReveal>
              <div className="mt-1.5 sm:mt-2 flex flex-wrap items-baseline gap-x-4 max-w-full">
                <span className="inline-block max-w-full bg-[#2457FF] px-2.5 sm:px-4 py-0.5 sm:py-1 !text-[#FFFFFF] border-2 border-[#101010] pop-shadow-sm text-[clamp(1.9rem,9.2vw,3.8rem)] sm:text-[1em]">
                  <PopTypewriterText
                    text={secondLine}
                    cursorColor="#FFD83D"
                    speedMs={68}
                    startDelayMs={320}
                    reducedMotion={reducedMotion}
                    immediate
                  />
                </span>
              </div>
            </h1>

            {/* Editorial Subtitle + Stacked Right Action Cluster on Mobile */}
            <div className="mt-5 sm:mt-7 md:mt-12 grid grid-cols-12 gap-3 sm:gap-6 items-center sm:items-end">
              <div className="col-span-7 sm:col-span-7 border-l-[3px] sm:border-l-4 border-[#FF3535] pl-2.5 sm:pl-5 min-w-0">
                <MaskLineReveal delay={0.38} reducedMotion={reducedMotion} immediate>
                  <p className="text-[clamp(0.7rem,2.9vw,1rem)] sm:text-lg md:text-xl font-bold leading-snug tracking-[-0.01em] text-[#101010]">
                    {subtitle}
                  </p>
                </MaskLineReveal>
              </div>

              <div className="col-span-5 sm:col-span-5 flex flex-col sm:flex-row sm:flex-wrap gap-1.5 sm:gap-3 items-stretch sm:justify-end">
                <MagneticButton reducedMotion={reducedMotion} className="w-full sm:w-auto">
                  <a
                    href="#projects"
                    className="inline-flex w-full sm:w-auto min-h-[32px] sm:min-h-[46px] items-center justify-center border-[1.5px] sm:border-2 border-[#101010] bg-[#101010] px-3 sm:px-6 py-1.5 sm:py-3 text-[clamp(7px,1.95vw,10px)] sm:text-xs font-bold uppercase tracking-[0.06em] sm:tracking-[0.18em] text-[#FFFFFF] pop-shadow-yellow hover:bg-[#FF3535] transition-colors whitespace-nowrap"
                  >
                    {heroCta1}
                  </a>
                </MagneticButton>
                <MagneticButton reducedMotion={reducedMotion} className="w-full sm:w-auto">
                  <Link
                    href="/hire"
                    className="inline-flex w-full sm:w-auto min-h-[32px] sm:min-h-[46px] items-center justify-center border-[1.5px] sm:border-2 border-[#101010] bg-[#FFFFFF] px-3 sm:px-5 py-1.5 sm:py-3 text-[clamp(7px,1.95vw,10px)] sm:text-xs font-bold uppercase tracking-[0.06em] sm:tracking-[0.18em] text-[#101010] pop-shadow-sm hover:bg-[#FFD83D] transition-colors whitespace-nowrap"
                  >
                    {heroCta2}
                  </Link>
                </MagneticButton>
              </div>
            </div>
          </motion.div>

          {/* Right Graphic Art & Portrait Frame (4 cols) */}
          <motion.div
            style={isDesktop && !reducedMotion ? { y: portraitY } : undefined}
            className="lg:col-span-4 relative z-10 flex justify-center lg:justify-end pt-4 sm:pt-0"
          >
            <div className="relative w-[58vw] max-w-[260px] sm:w-full sm:max-w-[380px]">
              {/* Rotating Pop Art Starburst / Seal (scroll on desktop + ambient loop) */}
              <motion.div
                style={isDesktop && !reducedMotion ? { rotate: shapeRotate } : undefined}
                className="pointer-events-none flex absolute -top-5 -right-4 sm:-top-7 sm:-right-6 z-20 h-14 w-14 sm:h-20 sm:w-20 items-center justify-center rounded-full border-2 border-[#101010] bg-[#FF3535] text-[#FFFFFF] text-[7px] sm:text-[9px] font-bold uppercase tracking-[0.12em] sm:tracking-[0.14em] text-center leading-tight p-1.5 sm:p-2 pop-shadow-sm pop-spin-slow"
              >
                AI + CODE
                <br />
                2026
              </motion.div>

              {/* Offset Yellow Graphic Block with subtle floating loop */}
              <ParallaxLayer
                speed={-18}
                reducedMotion={reducedMotion}
                className="pointer-events-none absolute -bottom-3.5 -left-3.5 sm:-bottom-5 sm:-left-5 z-0 h-20 w-20 sm:h-28 sm:w-28 bg-[#FFD83D] border-2 border-[#101010] pop-float-y"
              >
                <div className="popart-halftone-black h-full w-full opacity-20" />
              </ParallaxLayer>

              {/* Framed Portrait Card — clean fade-in so mobile never glitches/jumps onto hero text */}
              <motion.div
                initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.12, ease: POP_EASE.editorial }}
                className="relative z-10 aspect-[4/5] w-full overflow-hidden border-2 sm:border-3 border-[#101010] bg-[#F3F3F3] pop-shadow-blue"
              >
                {profileImage ? (
                  <Image
                    src={profileImage}
                    alt={rawTitle}
                    fill
                    priority
                    sizes="(max-width: 640px) 60vw, (max-width: 1024px) 90vw, 380px"
                    className="object-cover object-top transition-transform duration-700 hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-[#2457FF] p-8 text-center text-[#FFFFFF]">
                    <span className="text-5xl sm:text-7xl font-black tracking-tighter">
                      {firstLine[0]}
                      {secondLine[0]}
                    </span>
                    <span className="mt-4 border-2 border-[#FFFFFF] px-3 py-1 text-[10px] font-black uppercase tracking-[0.22em]">
                      Creative Technologist
                    </span>
                  </div>
                )}

                {/* Bottom Caption Bar inside Portrait Frame */}
                <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between border-t-2 border-[#101010] bg-[#FFFFFF] px-2.5 py-1.5 sm:px-3.5 sm:py-2 text-[8px] sm:text-[10px] font-black uppercase tracking-[0.14em] sm:tracking-[0.18em]">
                  <span>FIG. 01</span>
                  <span className="text-[#2457FF]">STUDIO PORTRAIT</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Criss-Cross Crime-Scene Tape Marquee Dividers — clearly spaced & calm speed */}
      <div className="relative z-20 my-6 sm:my-10">
        {/* Band 1: Black, angled slightly, scrolling left slowly */}
        <div className="relative z-20 -mx-8 sm:-mx-12 w-[calc(100%+4rem)] sm:w-[calc(100%+6rem)] -rotate-[1.6deg] border-y-2 border-[#101010] bg-[#101010] py-2 sm:py-3.5 text-[#FFFFFF] pop-shadow-sm">
          <PopMarquee
            items={[
              "AI / ML SYSTEMS",
              "FULL STACK ENGINEERING",
              "CREATIVE TECHNOLOGY",
              "NEXT.JS ARCHITECTURE",
              "INTERACTIVE DESIGN",
              "PRODUCT STRATEGY",
            ]}
            direction="left"
            durationSeconds={82}
            accentColor="#FFD83D"
            className="text-xs sm:text-sm font-black uppercase tracking-[0.24em]"
          />
        </div>

        {/* Band 2: Sunshine Yellow, spaced clearly below so all text stays 100% legible */}
        <div className="relative z-10 -mx-8 sm:-mx-12 mt-3 sm:mt-4 w-[calc(100%+4rem)] sm:w-[calc(100%+6rem)] rotate-[1.5deg] border-y-2 border-[#101010] bg-[#FFD83D] py-2 sm:py-3.5 text-[#101010] pop-shadow-sm">
          <PopMarquee
            items={[
              "BUILD. SHIP. ITERATE.",
              "WHITE POP ART EDITION",
              "AVAILABLE FOR SELECT WORK",
              "ENGINEERED WITH PRECISION",
              "BENGALURU · INDIA",
              "DESIGN + CODE",
            ]}
            direction="right"
            durationSeconds={88}
            accentColor="#FF3535"
            className="text-xs sm:text-sm font-black uppercase tracking-[0.24em]"
          />
        </div>
      </div>
    </section>
  );
}
