"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, GraduationCap } from "lucide-react";
import type { PortfolioContent } from "@/app/lib/types";
import { POP_EASE, POP_VIEWPORT } from "./motion/transitions";
import {
  PopReveal,
  PopTypewriterText,
  SectionIndexRule,
} from "./motion/motionPrimitives";
import { getPopAccent, getPopAccentText } from "./popArtTokens";

interface PopAboutProps {
  content: PortfolioContent | null;
  sectionIndex?: string;
  reducedMotion?: boolean;
}

export function PopAbout({
  content,
  sectionIndex = "01",
  reducedMotion = false,
}: PopAboutProps) {
  const heading = content?.aboutHeading || "BUILDING SYSTEMS WITH CLARITY & CRAFT.";
  const body1 =
    content?.aboutBody1 ||
    content?.aboutText ||
    "I design and engineer intelligent software products that merge rigorous full-stack architecture with expressive digital craft.";
  const body2 = content?.aboutBody2 || "";
  const tags =
    content?.aboutTags && content.aboutTags.length > 0
      ? content.aboutTags
      : ["AI / ML", "Full Stack", "System Design", "Creative Tech", "Product UI"];

  return (
    <section
      id="about"
      className="relative w-full bg-transparent py-14 sm:py-20 md:py-28 border-b-2 border-[#101010]"
    >
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-12">
        <SectionIndexRule
          index={sectionIndex}
          label="About / Manifesto"
          accent="#FFD83D"
          reducedMotion={reducedMotion}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Statement Headline */}
          <div className="lg:col-span-7">
            <h2
              id="about-heading"
              className="font-bold uppercase leading-[0.94] tracking-[-0.03em] text-[#101010] text-[clamp(2.2rem,5vw,4.6rem)]"
            >
              <PopTypewriterText
                text={heading}
                cursorColor="#2457FF"
                speedMs={32}
                startDelayMs={80}
                reducedMotion={reducedMotion}
              />
            </h2>

            <div className="mt-8 flex flex-wrap gap-2.5">
              {tags.map((tag, idx) => {
                const bg = getPopAccent(idx);
                return (
                  <PopReveal
                    key={`${tag}-${idx}`}
                    delay={0.04 * idx}
                    y={16}
                    reducedMotion={reducedMotion}
                  >
                    <span
                      className="inline-block border-2 border-[#101010] px-3.5 py-1.5 text-[11px] font-black uppercase tracking-[0.16em]"
                      style={{ backgroundColor: bg, color: getPopAccentText(bg) }}
                    >
                      {tag}
                    </span>
                  </PopReveal>
                );
              })}
            </div>
          </div>

          {/* Editorial Narrative Column */}
          <div className="lg:col-span-5">
            <PopReveal
              blur
              delay={0.12}
              reducedMotion={reducedMotion}
              className="border-2 border-[#101010] bg-[#F3F3F3] p-6 sm:p-8 pop-shadow-md"
            >
              <p className="text-base sm:text-lg font-bold leading-relaxed text-[#101010]">
                {body1}
              </p>
              {body2 && (
                <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#101010]/75">
                  {body2}
                </p>
              )}

              <div className="mt-8 pt-6 border-t-2 border-[#101010] flex flex-wrap items-center justify-between gap-4">
                <span className="text-[11px] font-black uppercase tracking-[0.2em] text-[#101010]/65">
                  {content?.location || "Bengaluru, India"}
                </span>
                {content?.resumeUrl && (
                  <a
                    href={content.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 border-2 border-[#101010] bg-[#101010] px-4 py-2 text-[11px] font-black uppercase tracking-[0.16em] text-[#FFFFFF] hover:bg-[#2457FF] transition-colors"
                  >
                    Download CV
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </PopReveal>
          </div>
        </div>
      </div>
    </section>
  );
}

export function PopRoadmap({
  content,
  sectionIndex = "02",
  reducedMotion = false,
}: PopAboutProps) {
  const items = content?.studyRoadmap || [];
  const metrics = content?.studyRoadmapMetrics || [];

  if (!items.length) return null;

  const gridColsClass =
    items.length === 1
      ? "md:grid-cols-1"
      : items.length === 2
      ? "md:grid-cols-2"
      : items.length === 3
      ? "md:grid-cols-3"
      : "md:grid-cols-2 lg:grid-cols-4";

  return (
    <section
      id="roadmap"
      className="relative w-full bg-[#F3F3F3]/75 py-14 sm:py-20 md:py-28 border-b-2 border-[#101010] overflow-x-clip"
    >
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-12">
        <SectionIndexRule
          index={sectionIndex}
          label="Academic Track"
          accent="#FF3535"
          reducedMotion={reducedMotion}
        />

        {/* Desktop Paper Rocket & Animated Dashed Flight Path (- - - - >) */}
        <div className="relative mb-8 hidden md:block">
          <div className="relative h-16 w-full flex items-center">
            {/* Base faint guide line */}
            <div className="absolute left-4 right-4 top-1/2 -translate-y-1/2 border-t-2 border-dashed border-[#101010]/20" />

            {/* Animated drawing dashed path (- - - - >) */}
            <svg
              className="absolute inset-0 h-full w-full overflow-visible"
              viewBox="0 0 1000 64"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <motion.path
                d="M 20 32 L 972 32"
                fill="none"
                stroke="#101010"
                strokeWidth="3"
                strokeDasharray="12 10"
                strokeLinecap="round"
                initial={reducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={POP_VIEWPORT}
                transition={{ duration: 1.9, ease: POP_EASE.editorial }}
              />
              {/* Arrowhead at destination */}
              <motion.path
                d="M 960 22 L 978 32 L 960 42"
                fill="none"
                stroke="#FF3535"
                strokeWidth="4"
                strokeLinecap="square"
                strokeLinejoin="miter"
                initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={POP_VIEWPORT}
                transition={{ duration: 0.35, delay: 1.75 }}
              />
            </svg>

            {/* Flying Pop Art Paper Rocket */}
            {!reducedMotion && (
              <motion.div
                aria-hidden="true"
                initial={{ left: "1%", opacity: 0, rotate: -6, scale: 0.85 }}
                whileInView={{ left: "96%", opacity: 1, rotate: 0, scale: 1 }}
                viewport={POP_VIEWPORT}
                transition={{ duration: 1.95, ease: POP_EASE.editorial }}
                className="pointer-events-none absolute top-1/2 z-20 -translate-x-1/2 -translate-y-1/2"
              >
                <motion.div
                  animate={{ y: [0, -4, 0, 3, 0], rotate: [0, -3, 0, 2, 0] }}
                  transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
                  className="flex h-12 w-12 items-center justify-center border-2 border-[#101010] bg-[#FFD83D] pop-shadow-sm"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-6 w-6 text-[#101010]"
                    fill="#FF3535"
                    stroke="#101010"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  >
                    <path d="M22 12L3 3l4 9-4 9 19-9z" />
                    <path d="M7 12h15" fill="none" />
                  </svg>
                </motion.div>
              </motion.div>
            )}

            {/* Milestone Nodes aligned across columns */}
            <div
              className={`relative z-10 grid w-full ${gridColsClass} gap-6`}
            >
              {items.map((item, idx) => {
                const accent = getPopAccent(idx);
                return (
                  <div key={`node-${item.id}`} className="flex items-center justify-start pl-6">
                    <motion.div
                      initial={reducedMotion ? false : { scale: 0, opacity: 0 }}
                      whileInView={reducedMotion ? undefined : { scale: 1, opacity: 1 }}
                      viewport={POP_VIEWPORT}
                      transition={{
                        duration: 0.45,
                        delay: 0.25 + idx * (1.4 / Math.max(1, items.length)),
                        ease: POP_EASE.editorial,
                      }}
                      className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#101010] text-[11px] font-black pop-shadow-sm"
                      style={{
                        backgroundColor: accent,
                        color: getPopAccentText(accent),
                      }}
                    >
                      {idx + 1}
                    </motion.div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Cards Grid (Dynamic columns — zero empty slot!) */}
        <div className="relative">
          {/* Mobile Vertical Dashed Flight Line */}
          <div
            aria-hidden="true"
            className="pointer-events-none md:hidden absolute top-0 bottom-0 left-5 border-l-2 border-dashed border-[#101010]/40"
          />

          <div className={`grid grid-cols-1 ${gridColsClass} gap-5 sm:gap-6`}>
            {items.map((item, idx) => {
              const metric = metrics.find(
                (m) => m.roadmapItemId === item.id && m.enabled && m.value
              );
              const accent = getPopAccent(idx);
              const hoverShadow =
                idx % 3 === 0
                  ? "hover:shadow-[8px_8px_0px_#2457FF]"
                  : idx % 3 === 1
                  ? "hover:shadow-[8px_8px_0px_#FF3535]"
                  : "hover:shadow-[8px_8px_0px_#FFD83D]";

              return (
                <motion.article
                  key={item.id}
                  initial={
                    reducedMotion
                      ? false
                      : { opacity: 0, y: 28, scale: 0.96 }
                  }
                  whileInView={
                    reducedMotion ? undefined : { opacity: 1, y: 0, scale: 1 }
                  }
                  viewport={POP_VIEWPORT}
                  transition={{
                    duration: 0.58,
                    delay: 0.15 + idx * 0.22,
                    ease: POP_EASE.editorial,
                  }}
                  className={`relative ml-10 md:ml-0 flex flex-col justify-between border-2 border-[#101010] bg-[#FFFFFF] p-5 sm:p-7 pop-shadow-sm transition-all duration-300 hover:-translate-y-1 ${hoverShadow}`}
                >
                  {/* Mobile Connector Node */}
                  <span
                    aria-hidden="true"
                    className="md:hidden absolute -left-[31px] top-6 flex h-6 w-6 items-center justify-center rounded-full border-2 border-[#101010] text-[10px] font-black"
                    style={{
                      backgroundColor: accent,
                      color: getPopAccentText(accent),
                    }}
                  >
                    {idx + 1}
                  </span>

                  <div>
                    <div className="flex items-center justify-between gap-2 mb-5">
                      <span
                        className="inline-flex h-8 items-center justify-center border-2 border-[#101010] px-2.5 text-xs font-black"
                        style={{
                          backgroundColor: accent,
                          color: getPopAccentText(accent),
                        }}
                      >
                        0{idx + 1}
                      </span>
                      <span className="border border-[#101010]/25 bg-[#F3F3F3] px-2.5 py-0.5 text-[10px] font-black uppercase tracking-[0.16em] text-[#101010]/70">
                        {item.period}
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold uppercase leading-[1.08] tracking-[-0.025em] text-[#101010]">
                      {item.stage}
                    </h3>
                    <p className="mt-2 flex items-center gap-1.5 text-xs font-extrabold text-[#2457FF]">
                      <GraduationCap className="h-3.5 w-3.5 shrink-0" />
                      {item.institution}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-[#101010]/75">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t-2 border-[#101010]/15">
                    {metric ? (
                      <div className="flex items-baseline justify-between">
                        <span className="text-[10px] font-black uppercase tracking-[0.18em] text-[#101010]/60">
                          {metric.label}
                        </span>
                        <span className="text-2xl font-bold tracking-[-0.03em] text-[#101010]">
                          {metric.value}
                        </span>
                      </div>
                    ) : (
                      <div className="flex flex-wrap gap-1.5">
                        {(item.tags || []).slice(0, 3).map((t) => (
                          <span
                            key={t}
                            className="border border-[#101010] bg-[#F3F3F3] px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
