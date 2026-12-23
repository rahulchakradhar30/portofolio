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
      className="relative w-full bg-[#FFFFFF] py-14 sm:py-20 md:py-28 border-b-2 border-[#101010]"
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

  return (
    <section
      id="roadmap"
      className="relative w-full bg-[#F3F3F3] py-14 sm:py-20 md:py-28 border-b-2 border-[#101010]"
    >
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-12">
        <SectionIndexRule
          index={sectionIndex}
          label="Academic Track"
          accent="#FF3535"
          reducedMotion={reducedMotion}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 border-2 border-[#101010] bg-[#FFFFFF]">
          {items.map((item, idx) => {
            const metric = metrics.find(
              (m) => m.roadmapItemId === item.id && m.enabled && m.value
            );
            const accent = getPopAccent(idx);

            return (
              <motion.article
                key={item.id}
                initial={
                  reducedMotion
                    ? false
                    : { opacity: 0, x: idx % 2 === 0 ? -28 : 28, y: 16 }
                }
                whileInView={
                  reducedMotion ? undefined : { opacity: 1, x: 0, y: 0 }
                }
                viewport={POP_VIEWPORT}
                transition={{
                  duration: 0.62,
                  delay: idx * 0.08,
                  ease: POP_EASE.editorial,
                }}
                className={`flex flex-col justify-between p-6 sm:p-7 transition-colors hover:bg-[#FFD83D]/15 ${
                  idx !== 0
                    ? "border-t-2 md:border-t-0 md:border-l-2 border-[#101010]"
                    : ""
                } ${idx === 2 ? "md:border-t-2 lg:border-t-0 md:border-l-0 lg:border-l-2" : ""} ${
                  idx === 3 ? "md:border-t-2 lg:border-t-0" : ""
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <span
                      className="inline-flex h-8 w-8 items-center justify-center border-2 border-[#101010] text-xs font-black"
                      style={{
                        backgroundColor: accent,
                        color: getPopAccentText(accent),
                      }}
                    >
                      0{idx + 1}
                    </span>
                    <span className="text-[10px] font-black uppercase tracking-[0.18em] text-[#101010]/60">
                      {item.period}
                    </span>
                  </div>

                  <h3 className="text-xl font-black uppercase tracking-[-0.02em] text-[#101010]">
                    {item.stage}
                  </h3>
                  <p className="mt-1 flex items-center gap-1.5 text-xs font-extrabold text-[#2457FF]">
                    <GraduationCap className="h-3.5 w-3.5 shrink-0" />
                    {item.institution}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[#101010]/75">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#101010]/20">
                  {metric ? (
                    <div className="flex items-baseline justify-between">
                      <span className="text-[10px] font-black uppercase tracking-[0.18em] text-[#101010]/60">
                        {metric.label}
                      </span>
                      <span className="text-xl font-black text-[#101010]">
                        {metric.value}
                      </span>
                    </div>
                  ) : (
                    <div className="flex flex-wrap gap-1.5">
                      {(item.tags || []).slice(0, 3).map((t) => (
                        <span
                          key={t}
                          className="border border-[#101010]/30 bg-[#F3F3F3] px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em]"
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
    </section>
  );
}
