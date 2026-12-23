"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, MapPin, Sparkles } from "lucide-react";
import type { PortfolioContent } from "@/app/lib/types";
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
  const stats = content?.aboutStats?.slice(0, 3) || [
    { label: "Major Projects", value: "3+" },
    { label: "Certifications", value: "5+" },
    { label: "Success Rate", value: "90%" },
  ];

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative w-full bg-transparent border-b-2 border-[#101010] overflow-x-clip"
    >
      {/* Swiss architectural grid layer */}
      <div className="popart-swiss-grid pointer-events-none absolute inset-0" />

      {/* Main Asymmetric Hero Canvas */}
      <div className="relative z-10 mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-12 pt-6 pb-10 md:pt-14 md:pb-20 lg:pt-16">
        {/* Top Metadata Strip */}
        <div className="mb-6 md:mb-12 flex flex-wrap items-center justify-between gap-2.5 sm:gap-4 border-b-2 border-[#101010] pb-3.5 sm:pb-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 border-2 border-[#101010] bg-[#FFD83D] px-3 py-1 text-[10px] sm:text-[11px] font-black uppercase tracking-[0.2em]">
              <Sparkles className="h-3.5 w-3.5" />
              {tagline}
            </span>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#101010]/70">
              <MapPin className="h-3.5 w-3.5 text-[#FF3535]" />
              {location}
            </span>
          </div>

          <div className="flex items-center gap-2 text-[11px] font-black uppercase tracking-[0.2em] text-[#101010]">
            <span className="h-2.5 w-2.5 rounded-full bg-[#2457FF] animate-pulse" />
            Available for Select Work
          </div>
        </div>

        {/* Asymmetric 12-Col Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
          {/* Left Typographic Monument (8 cols) */}
          <motion.div
            style={reducedMotion ? undefined : { y: titleY }}
            className="lg:col-span-8 relative"
          >
            {/* Decorative halftone patch anchored behind top-left */}
            <div
              aria-hidden="true"
              className="popart-halftone-blue pointer-events-none absolute -top-5 -left-3 h-24 w-24 opacity-25"
            />

            <h1
              id="hero-heading"
              className="relative font-bold uppercase leading-[0.9] tracking-[-0.035em] text-[#101010] text-[clamp(2.2rem,10vw,8.4rem)] break-words"
            >
              <MaskLineReveal delay={0.08} reducedMotion={reducedMotion} immediate>
                <span className="block">{firstLine}</span>
              </MaskLineReveal>
              <div className="mt-1.5 sm:mt-2 flex flex-wrap items-baseline gap-x-4 max-w-full">
                <span className="inline-block max-w-full bg-[#2457FF] px-2.5 sm:px-4 py-1 text-[#FFFFFF] border-2 border-[#101010] pop-shadow-sm">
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

            {/* Editorial Subtitle + Action Cluster */}
            <div className="mt-7 md:mt-12 grid grid-cols-1 sm:grid-cols-12 gap-6 items-end">
              <div className="sm:col-span-7 border-l-4 border-[#FF3535] pl-4 sm:pl-5">
                <MaskLineReveal delay={0.38} reducedMotion={reducedMotion} immediate>
                  <p className="text-base sm:text-lg md:text-xl font-bold leading-snug tracking-[-0.01em] text-[#101010]">
                    {subtitle}
                  </p>
                </MaskLineReveal>
                {content?.aboutText && (
                  <p className="mt-2.5 sm:mt-3 text-sm leading-relaxed text-[#101010]/70 max-w-xl line-clamp-2">
                    {content.aboutText}
                  </p>
                )}
              </div>

              <div className="sm:col-span-5 grid grid-cols-2 sm:flex sm:flex-wrap gap-2.5 sm:gap-3 sm:justify-end">
                <MagneticButton reducedMotion={reducedMotion} className="w-full sm:w-auto">
                  <a
                    href="#projects"
                    className="inline-flex w-full sm:w-auto min-h-[46px] items-center justify-center gap-1.5 sm:gap-2 border-2 border-[#101010] bg-[#101010] px-4 sm:px-6 py-3 text-[11px] sm:text-xs font-bold uppercase tracking-[0.14em] sm:tracking-[0.18em] text-[#FFFFFF] pop-shadow-yellow hover:bg-[#FF3535] transition-colors"
                  >
                    Explore
                    <ArrowDownRight className="h-4 w-4 shrink-0" />
                  </a>
                </MagneticButton>
                <MagneticButton reducedMotion={reducedMotion} className="w-full sm:w-auto">
                  <Link
                    href="/hire"
                    className="inline-flex w-full sm:w-auto min-h-[46px] items-center justify-center gap-1.5 sm:gap-2 border-2 border-[#101010] bg-[#FFFFFF] px-4 sm:px-5 py-3 text-[11px] sm:text-xs font-bold uppercase tracking-[0.14em] sm:tracking-[0.18em] text-[#101010] pop-shadow-sm hover:bg-[#FFD83D] transition-colors"
                  >
                    Hire Me
                    <ArrowUpRight className="h-4 w-4 shrink-0" />
                  </Link>
                </MagneticButton>
              </div>
            </div>

            {/* Key Metrics Row */}
            <div className="mt-8 md:mt-14 grid grid-cols-3 border-2 border-[#101010] bg-[#F3F3F3]">
              {stats.map((stat, idx) => (
                <div
                  key={`${stat.label}-${idx}`}
                  className={`p-3 sm:p-5 ${
                    idx !== 0 ? "border-l-2 border-[#101010]" : ""
                  }`}
                >
                  <div className="text-xl sm:text-3xl md:text-4xl font-bold tracking-[-0.03em] text-[#101010]">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-[9px] sm:text-[11px] font-bold uppercase tracking-[0.1em] sm:tracking-[0.16em] text-[#101010]/65 leading-tight">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Graphic Art & Portrait Frame (4 cols) */}
          <motion.div
            style={reducedMotion ? undefined : { y: portraitY }}
            className="lg:col-span-4 relative flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[300px] sm:max-w-[380px]">
              {/* Rotating Pop Art Starburst / Seal (scroll + ambient loop) */}
              <motion.div
                style={reducedMotion ? undefined : { rotate: shapeRotate }}
                className="pointer-events-none hidden sm:flex absolute -top-7 -right-6 z-20 h-20 w-20 items-center justify-center rounded-full border-2 border-[#101010] bg-[#FF3535] text-[#FFFFFF] text-[9px] font-bold uppercase tracking-[0.14em] text-center leading-tight p-2 pop-shadow-sm pop-spin-slow"
              >
                AI + CODE
                <br />
                2026
              </motion.div>

              {/* Offset Yellow Graphic Block with subtle floating loop */}
              <ParallaxLayer
                speed={-18}
                reducedMotion={reducedMotion}
                className="pointer-events-none absolute -bottom-5 -left-5 z-0 h-28 w-28 bg-[#FFD83D] border-2 border-[#101010] pop-float-y"
              >
                <div className="popart-halftone-black h-full w-full opacity-20" />
              </ParallaxLayer>

              {/* Framed Portrait Card */}
              <motion.div
                initial={
                  reducedMotion
                    ? false
                    : { clipPath: "inset(0% 0% 100% 0%)", scale: 1.04 }
                }
                animate={{ clipPath: "inset(0% 0% 0% 0%)", scale: 1 }}
                transition={{ duration: 0.9, delay: 0.2, ease: POP_EASE.kinetic }}
                className="relative z-10 aspect-[4/5] w-full overflow-hidden border-3 border-[#101010] bg-[#F3F3F3] pop-shadow-blue"
              >
                {profileImage ? (
                  <Image
                    src={profileImage}
                    alt={rawTitle}
                    fill
                    priority
                    sizes="(max-width: 1024px) 90vw, 380px"
                    className="object-cover object-top transition-transform duration-700 hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-[#2457FF] p-8 text-center text-[#FFFFFF]">
                    <span className="text-7xl font-black tracking-tighter">
                      {firstLine[0]}
                      {secondLine[0]}
                    </span>
                    <span className="mt-4 border-2 border-[#FFFFFF] px-3 py-1 text-[10px] font-black uppercase tracking-[0.22em]">
                      Creative Technologist
                    </span>
                  </div>
                )}

                {/* Bottom Caption Bar inside Portrait Frame */}
                <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between border-t-2 border-[#101010] bg-[#FFFFFF] px-3.5 py-2 text-[10px] font-black uppercase tracking-[0.18em]">
                  <span>FIG. 01</span>
                  <span className="text-[#2457FF]">STUDIO PORTRAIT</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Seamless Infinite Kinetic Pop Marquee Divider */}
      <div className="border-t-2 border-[#101010] bg-[#101010] py-3.5 text-[#FFFFFF]">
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
          durationSeconds={28}
          accentColor="#FFD83D"
          className="text-xs sm:text-sm font-black uppercase tracking-[0.24em]"
        />
      </div>
    </section>
  );
}
