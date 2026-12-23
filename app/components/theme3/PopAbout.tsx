"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, FileText, GraduationCap, MapPin } from "lucide-react";
import type { PortfolioContent } from "@/app/lib/types";
import { POP_EASE, POP_VIEWPORT } from "./motion/transitions";
import {
  MagneticButton,
  PopCounter,
  PopReveal,
  PopTypewriterText,
  SectionIndexRule,
} from "./motion/motionPrimitives";
import { getPopAccent, getPopAccentText } from "./popArtTokens";

function parseStat(raw: string): { num: number | null; suffix: string } {
  const match = String(raw || "").trim().match(/^(\d+(?:\.\d+)?)(.*)$/);
  if (!match) return { num: null, suffix: "" };
  return { num: Math.round(parseFloat(match[1])), suffix: match[2] || "" };
}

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
  const footerNote = content?.aboutFooter || "";
  const tags =
    content?.aboutTags && content.aboutTags.length > 0
      ? content.aboutTags
      : ["AI / ML", "Full Stack", "System Design", "Creative Tech", "Product UI"];
  const stats =
    content?.aboutStats && content.aboutStats.length > 0
      ? content.aboutStats.slice(0, 4)
      : [
          { label: "Major Projects", value: "3+" },
          { label: "Certifications", value: "5+" },
          { label: "Websites Published", value: "2+" },
          { label: "Success Rate", value: "90%" },
        ];

  const dossierRows = [
    { label: "Focus", value: content?.heroSubtitle?.split("|")[0]?.trim() || "AI / ML Engineering" },
    { label: "Base", value: content?.location || "Bengaluru, India" },
    ...(content?.availabilityEnabled !== false
      ? [{ label: "Status", value: content?.availabilityStatus?.trim() || "Open for Select Work", highlight: true }]
      : []),
  ];

  return (
    <section
      id="about"
      className="relative w-full bg-transparent py-10 sm:py-24 md:py-32 border-b-2 border-[#101010] overflow-x-clip"
    >
      <div className="mx-auto max-w-[1600px] px-3 sm:px-6 lg:px-12">
        <SectionIndexRule
          index={sectionIndex}
          label="About / Manifesto"
          accent="#FFD83D"
          reducedMotion={reducedMotion}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Pull-Quote Manifesto + Narrative + Interactive Tags */}
          <div className="lg:col-span-7 relative">
            {/* Oversized editorial quotation mark accent */}
            <span
              aria-hidden="true"
              className="pointer-events-none select-none absolute -top-8 -left-2 sm:-top-14 sm:-left-6 font-bold leading-none text-[#FFD83D] text-[6.5rem] sm:text-[12rem] opacity-65 z-0"
            >
              &ldquo;
            </span>

            <div className="relative z-10">
              <h2
                id="about-heading"
                className="font-bold uppercase leading-[0.93] tracking-[-0.03em] text-[#101010] text-[clamp(1.3rem,5.2vw,2.6rem)] sm:text-[clamp(2rem,4.9vw,4.5rem)] break-words"
              >
                <PopTypewriterText
                  text={heading}
                  cursorColor="#2457FF"
                  maxDurationMs={1100}
                  startDelayMs={60}
                  repeatIntervalMs={11000}
                  reserveSpace
                  reducedMotion={reducedMotion}
                />
              </h2>

              {/* Narrative Manifesto with Electric Blue vertical rule & typing animation */}
              <PopReveal
                blur
                delay={0.14}
                reducedMotion={reducedMotion}
                className="mt-5 sm:mt-10 border-l-[3px] sm:border-l-4 border-[#2457FF] pl-3 sm:pl-7 max-w-2xl space-y-3 sm:space-y-4"
              >
                <p className="text-[clamp(0.82rem,3.3vw,1.05rem)] sm:text-xl font-bold leading-relaxed text-[#101010]">
                  <PopTypewriterText
                    text={body1}
                    cursorColor="#FF3535"
                    maxDurationMs={1400}
                    startDelayMs={100}
                    repeatIntervalMs={14000}
                    reserveSpace
                    reducedMotion={reducedMotion}
                  />
                </p>
                {body2 && (
                  <p className="text-sm sm:text-base leading-relaxed text-[#101010]/75">
                    {body2}
                  </p>
                )}
                {footerNote && (
                  <p className="pt-2 text-xs sm:text-sm font-bold uppercase tracking-[0.14em] text-[#FF3535]">
                    — {footerNote}
                  </p>
                )}
              </PopReveal>

              {/* Interactive Pop Art Identity Tags */}
              <div className="mt-9 sm:mt-11">
                <div className="mb-3 text-[10px] font-black uppercase tracking-[0.22em] text-[#101010]/55">
                  Core Disciplines
                </div>
                <div className="flex flex-wrap gap-2.5 sm:gap-3">
                  {tags.map((tag, idx) => {
                    const bg = getPopAccent(idx);
                    return (
                      <motion.span
                        key={`${tag}-${idx}`}
                        initial={reducedMotion ? false : { opacity: 0, y: 14, rotate: idx % 2 === 0 ? -2 : 2 }}
                        whileInView={reducedMotion ? undefined : { opacity: 1, y: 0, rotate: 0 }}
                        viewport={POP_VIEWPORT}
                        transition={{
                          duration: 0.45,
                          delay: 0.05 * idx,
                          ease: POP_EASE.editorial,
                        }}
                        whileHover={reducedMotion ? undefined : { y: -3, x: -2 }}
                        className="inline-flex items-center gap-2 border-2 border-[#101010] px-3.5 py-2 text-[11px] font-black uppercase tracking-[0.16em] pop-shadow-sm cursor-default"
                        style={{ backgroundColor: bg, color: getPopAccentText(bg) }}
                      >
                        <span
                          className="h-1.5 w-1.5 rounded-full"
                          style={{
                            backgroundColor: bg === "#FFD83D" ? "#101010" : "#FFD83D",
                          }}
                        />
                        {tag}
                      </motion.span>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Sharp Editorial Dossier / Spec Sheet */}
          <div className="lg:col-span-5">
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 32, rotate: 1 }}
              whileInView={reducedMotion ? undefined : { opacity: 1, y: 0, rotate: 0 }}
              viewport={POP_VIEWPORT}
              transition={{ duration: 0.72, delay: 0.1, ease: POP_EASE.editorial }}
              className="border-2 border-[#101010] bg-[#FFFFFF] pop-shadow-blue"
            >
              {/* Dossier Top Strip */}
              <div className="flex items-center justify-between border-b-2 border-[#101010] bg-[#101010] px-5 py-3 text-[#FFFFFF]">
                <div className="flex items-center gap-2.5 text-[10px] font-black uppercase tracking-[0.22em]">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FF3535] pop-pulse-scale" />
                  <span>DOSSIER / 01</span>
                </div>
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#FFD83D]">
                  PROFILE SPEC
                </span>
              </div>

              {/* Structured Metadata Rows */}
              <div className="divide-y-2 divide-[#101010]">
                {dossierRows.map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between gap-4 px-5 py-3.5 text-xs"
                  >
                    <span className="font-black uppercase tracking-[0.2em] text-[#101010]/55 shrink-0">
                      {row.label}
                    </span>
                    <span
                      className={`font-bold text-right flex items-center gap-1.5 ${
                        row.highlight ? "text-[#2457FF]" : "text-[#101010]"
                      }`}
                    >
                      {row.label === "Base" && <MapPin className="h-3.5 w-3.5 text-[#FF3535] shrink-0" />}
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>

              {/* Live 2x2 Stats Grid */}
              <div className="grid grid-cols-2 border-t-2 border-[#101010] bg-[#F3F3F3]">
                {stats.map((stat, idx) => {
                  const parsed = parseStat(stat.value);
                  const borderClasses = [
                    idx % 2 === 1 ? "border-l-2 border-[#101010]" : "",
                    idx >= 2 ? "border-t-2 border-[#101010]" : "",
                  ].join(" ");
                  const accent = getPopAccent(idx);

                  return (
                    <div key={`${stat.label}-${idx}`} className={`p-4 sm:p-5 ${borderClasses}`}>
                      <div
                        className="mb-2 h-1.5 w-8 border border-[#101010]"
                        style={{ backgroundColor: accent }}
                      />
                      <div className="text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[#101010]">
                        {parsed.num !== null ? (
                          <PopCounter
                            value={parsed.num}
                            suffix={parsed.suffix}
                            reducedMotion={reducedMotion}
                          />
                        ) : (
                          stat.value
                        )}
                      </div>
                      <div className="mt-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#101010]/65 leading-tight">
                        {stat.label}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Dossier Footer Actions */}
              <div
                className={`grid gap-2 sm:gap-3 border-t-2 border-[#101010] bg-[#FFFFFF] p-3 sm:p-5 ${
                  content?.resumeUrl ? "grid-cols-2" : "grid-cols-1"
                }`}
              >
                {content?.resumeUrl && (
                  <MagneticButton reducedMotion={reducedMotion} strength={0.14} className="w-full !block">
                    <a
                      href={content.resumeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full min-h-[44px] items-center justify-center gap-2 border-2 border-[#101010] bg-[#101010] px-4 py-2.5 text-[11px] font-black uppercase tracking-[0.16em] text-[#FFFFFF] hover:bg-[#2457FF] transition-colors whitespace-nowrap"
                    >
                      <FileText className="h-3.5 w-3.5 shrink-0" />
                      Download CV
                    </a>
                  </MagneticButton>
                )}
                <MagneticButton reducedMotion={reducedMotion} strength={0.14} className="w-full !block">
                  <Link
                    href="/hire"
                    className="inline-flex w-full min-h-[44px] items-center justify-center gap-1.5 border-2 border-[#101010] bg-[#FFD83D] px-4 py-2.5 text-[11px] font-black uppercase tracking-[0.16em] text-[#101010] hover:bg-[#FF3535] hover:text-[#FFFFFF] transition-colors whitespace-nowrap"
                  >
                    Work With Me
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                  </Link>
                </MagneticButton>
              </div>
            </motion.div>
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
      className="relative w-full bg-transparent py-8 pb-24 sm:py-20 md:py-28 border-b-2 border-[#101010] overflow-x-clip"
    >
      <div className="mx-auto w-full max-w-[1600px] px-2.5 sm:px-6 lg:px-12">
        <SectionIndexRule
          index={sectionIndex}
          label="Academic Track"
          accent="#FF3535"
          reducedMotion={reducedMotion}
        />

        {/* Bold Editorial Heading matching Skills, Projects & Certifications */}
        <div className="mb-6 sm:mb-10 md:mb-12 text-left">
          <h2
            id="roadmap-heading"
            className="font-bold uppercase leading-[0.9] tracking-[-0.035em] text-[#101010] text-[clamp(1.65rem,7.2vw,2.6rem)] sm:text-[clamp(2.2rem,5.2vw,4.8rem)]"
          >
            <span>ACADEMIC </span>
            <span className="text-[#FF3535]">
              <PopTypewriterText
                text="TRACK"
                cursorColor="#2457FF"
                speedMs={70}
                reducedMotion={reducedMotion}
              />
            </span>
          </h2>
        </div>

        {/* Paper Rocket & Animated Dashed Flight Path (- - - - >) — Tablet/Desktop only (mobile uses corner badges) */}
        <div className="relative mb-4 sm:mb-8 hidden sm:block">
          <div className="relative h-11 sm:h-16 w-full flex items-center">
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
                  className="flex h-8 w-8 sm:h-12 sm:w-12 items-center justify-center border-2 border-[#101010] bg-[#FFD83D] pop-shadow-sm"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4 sm:h-6 sm:w-6 text-[#101010]"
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
              className={`relative z-10 grid w-full ${
                items.length === 3 ? "grid-cols-3" : items.length === 2 ? "grid-cols-2" : gridColsClass
              } gap-1.5 sm:gap-6`}
            >
              {items.map((item, idx) => {
                const accent = getPopAccent(idx);
                return (
                  <div key={`node-${item.id}`} className="flex items-center justify-start pl-2 sm:pl-6">
                    <motion.div
                      initial={reducedMotion ? false : { scale: 0, opacity: 0 }}
                      whileInView={reducedMotion ? undefined : { scale: 1, opacity: 1 }}
                      viewport={POP_VIEWPORT}
                      transition={{
                        duration: 0.45,
                        delay: 0.25 + idx * (1.4 / Math.max(1, items.length)),
                        ease: POP_EASE.editorial,
                      }}
                      className="flex h-6 w-6 sm:h-8 sm:w-8 items-center justify-center rounded-full border-2 border-[#101010] text-[9px] sm:text-[11px] font-black pop-shadow-sm"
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

        {/* Cards Grid — Spacious Floating Diagonal Staircase on Mobile, 3-in-a-row on Tablet/Desktop */}
        <div className="relative pt-2 sm:pt-0">
          <div
            className={`flex flex-col gap-8 sm:grid ${
              items.length === 3
                ? "sm:grid-cols-3"
                : items.length === 2
                ? "sm:grid-cols-2"
                : `sm:grid-cols-2 ${gridColsClass}`
            } sm:gap-6`}
          >
            {items.map((item, idx) => {
              const isLast = idx === items.length - 1;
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

              // Mobile-only diagonal stepping alignment (locked off on sm:/md:/lg:)
              const stepPos = idx % 3;
              const mobileStepClass =
                items.length >= 3
                  ? stepPos === 0
                    ? "w-[82%] self-start sm:w-auto sm:self-auto"
                    : stepPos === 1
                    ? "w-[82%] self-center sm:w-auto sm:self-auto"
                    : "w-[82%] self-end sm:w-auto sm:self-auto"
                  : idx === 0
                  ? "w-[85%] self-start sm:w-auto sm:self-auto"
                  : "w-[85%] self-end sm:w-auto sm:self-auto";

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
                  className={`relative flex flex-col justify-between border-[1.5px] sm:border-2 border-[#101010] bg-[#FFFFFF] p-4 sm:p-7 pop-shadow-sm transition-all duration-300 hover:-translate-y-1 ${hoverShadow} ${mobileStepClass}`}
                >
                  {/* Mobile-only numbered circle pinned at top-left corner edge */}
                  <span
                    aria-hidden="true"
                    className="sm:hidden absolute -top-3.5 -left-3 z-20 flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#101010] text-[11px] font-black pop-shadow-sm"
                    style={{
                      backgroundColor: accent,
                      color: getPopAccentText(accent),
                    }}
                  >
                    {idx + 1}
                  </span>

                  {/* Mobile-only continuous journey arrow on the right corner of the last card */}
                  {isLast && (
                    <span
                      aria-hidden="true"
                      className="sm:hidden absolute -bottom-3 -right-2.5 z-20 flex h-7 w-7 items-center justify-center border-2 border-[#101010] bg-[#FFD83D] text-[#101010] pop-shadow-sm"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        className="h-4 w-4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.8"
                        strokeLinecap="square"
                      >
                        <path d="M5 12h13" />
                        <path d="M13 6l6 6-6 6" />
                      </svg>
                    </span>
                  )}
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-1.5 mb-2.5 sm:mb-5">
                      <span
                        className="inline-flex h-6 sm:h-8 items-center justify-center border border-[#101010] sm:border-2 px-2 sm:px-2.5 text-[10px] sm:text-xs font-black"
                        style={{
                          backgroundColor: accent,
                          color: getPopAccentText(accent),
                        }}
                      >
                        0{idx + 1}
                      </span>
                      <span className="border border-[#101010]/25 bg-[#F3F3F3] px-2 sm:px-2.5 py-0.5 text-[9px] sm:text-[10px] font-black uppercase tracking-[0.1em] sm:tracking-[0.16em] text-[#101010]/70 whitespace-nowrap">
                        {item.period}
                      </span>
                    </div>

                    <h3 className="text-xs sm:text-2xl font-bold uppercase leading-[1.12] tracking-[-0.02em] text-[#101010] break-words">
                      {item.stage}
                    </h3>
                    <p className="mt-1.5 sm:mt-2 flex items-start gap-1.5 text-[10px] sm:text-xs font-extrabold text-[#2457FF] leading-snug">
                      <GraduationCap className="h-3.5 w-3.5 shrink-0 mt-0.5" />
                      <span>{item.institution}</span>
                    </p>
                    <p className="mt-2 sm:mt-4 text-[11px] sm:text-sm leading-relaxed text-[#101010]/75">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-3 sm:mt-6 pt-2.5 sm:pt-4 border-t border-[#101010]/15 sm:border-t-2">
                    {metric ? (
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-[9px] sm:text-[10px] font-black uppercase tracking-[0.12em] sm:tracking-[0.18em] text-[#101010]/60">
                          {metric.label}
                        </span>
                        <span className="text-base sm:text-2xl font-bold tracking-[-0.03em] text-[#101010]">
                          {metric.value}
                        </span>
                      </div>
                    ) : (
                      <div className="flex flex-wrap gap-1.5">
                        {(item.tags || []).slice(0, 3).map((t) => (
                          <span
                            key={t}
                            className="border border-[#101010] bg-[#F3F3F3] px-2 py-0.5 text-[8px] sm:text-[10px] font-bold uppercase tracking-[0.08em] sm:tracking-[0.12em]"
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
