"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";
import type { Skill } from "@/app/lib/types";
import { prioritizeFeatured } from "@/app/lib/contentOrdering";
import { usePortfolioContent } from "../PortfolioContentProvider";
import { getSiteCopy } from "@/app/lib/siteCopy";
import SkillIcon from "../SkillIcon";
import { POP_EASE, POP_VIEWPORT } from "./motion/transitions";
import {
  PopCounter,
  PopTiltCard,
  PopTypewriterText,
  SectionIndexRule,
} from "./motion/motionPrimitives";
import { getPopAccent } from "./popArtTokens";

interface PopSkillsProps {
  sectionIndex?: string;
  reducedMotion?: boolean;
}

export default function PopSkills({
  sectionIndex = "04",
  reducedMotion = false,
}: PopSkillsProps) {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [loading, setLoading] = useState(true);

  const { content } = usePortfolioContent();
  const siteCopy = getSiteCopy(content);

  const headingParts = (content?.siteCopy?.skillsHeading?.trim() || "CORE ARSENAL").split(/\s+/);
  const headingLead = headingParts.length > 1 ? headingParts.slice(0, -1).join(" ") : headingParts[0];
  const headingAccent = headingParts.length > 1 ? headingParts[headingParts.length - 1] : "";

  useEffect(() => {
    fetch("/api/admin/skills")
      .then((res) => (res.ok ? res.json() : { skills: [] }))
      .then((data) => setSkills(Array.isArray(data.skills) ? data.skills : []))
      .catch(() => setSkills([]))
      .finally(() => setLoading(false));
  }, []);

  // Show Admin-selected featured skills on homepage (fallback to top 5 if none marked featured)
  const primarySkills = useMemo(() => {
    const ordered = prioritizeFeatured(skills);
    const featured = ordered.filter((s) => Boolean(s.featured));
    return featured.length > 0 ? featured : ordered.slice(0, 5);
  }, [skills]);

  // Duplicate skills for a seamless infinite logo marquee
  const marqueeSkills = useMemo(() => {
    if (skills.length === 0) return [];
    const base = skills.length < 6 ? [...skills, ...skills, ...skills] : skills;
    return base;
  }, [skills]);

  return (
    <section
      id="skills"
      className="relative w-full bg-[#F3F3F3]/75 py-8 pb-24 sm:py-20 md:py-28 border-b-2 border-[#101010] overflow-x-clip"
    >
      <div className="mx-auto max-w-[1600px] px-3 sm:px-6 lg:px-12">
        <SectionIndexRule
          index={sectionIndex}
          label="Skills & Expertise"
          accent="#FFD83D"
          reducedMotion={reducedMotion}
        />

        {/* Header Row */}
        <div className="mb-6 sm:mb-10 md:mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-6">
          <div>
            <h2
              id="skills-heading"
              className="font-bold uppercase leading-[0.9] tracking-[-0.035em] text-[#101010] text-[clamp(1.65rem,7.2vw,2.6rem)] sm:text-[clamp(2.2rem,5.2vw,4.8rem)]"
            >
              <span>{headingLead} </span>
              {headingAccent && (
                <span className="text-[#2457FF]">
                  <PopTypewriterText
                    text={headingAccent}
                    cursorColor="#FF3535"
                    speedMs={65}
                    reducedMotion={reducedMotion}
                  />
                </span>
              )}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <span className="hidden sm:inline-flex border-2 border-[#101010] bg-[#FFFFFF] px-3 py-2 text-[10px] font-black uppercase tracking-[0.18em] text-[#101010]">
              {primarySkills.length} Featured · {skills.length} Total
            </span>
            <Link
              href="/skills"
              className="inline-flex w-fit items-center gap-1.5 sm:gap-2 border-[1.5px] sm:border-2 border-[#101010] bg-[#FFFFFF] px-2.5 py-1.5 sm:px-5 sm:py-2.5 text-[9px] sm:text-xs font-black uppercase tracking-[0.12em] sm:tracking-[0.18em] text-[#101010] pop-shadow-sm hover:bg-[#101010] hover:text-[#FFFFFF] transition-colors"
            >
              {siteCopy.skillsViewMore || "All Skills"}
              <ArrowRight className="h-3 w-3 sm:h-4 sm:w-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Full-Bleed Horizontal Looping Skill Logo Marquee */}
      {!loading && marqueeSkills.length > 0 && (
        <div
          className="pop-marquee-wrapper relative z-10 -mx-8 sm:-mx-12 w-[calc(100%+4rem)] sm:w-[calc(100%+6rem)] my-5 sm:my-10 md:my-14 -rotate-[2deg] overflow-hidden border-y-[1.5px] sm:border-y-2 border-[#101010] bg-[#FFFFFF] py-1.5 sm:py-3.5 select-none pop-shadow-sm"
          style={{ "--marquee-duration": "32s" } as React.CSSProperties}
          aria-hidden="true"
        >
          <div className="pop-marquee-track-left">
            {[0, 1].map((copyIdx) => (
              <div key={copyIdx} className="flex shrink-0 items-center">
                {marqueeSkills.map((skill, idx) => (
                  <div
                    key={`${copyIdx}-${skill.id}-${idx}`}
                    className="mx-1.5 sm:mx-3 flex shrink-0 items-center gap-1.5 sm:gap-2.5 border-[1.5px] sm:border-2 border-[#101010] bg-[#F3F3F3] px-2 py-1 sm:px-3.5 sm:py-2 pop-shadow-sm"
                  >
                    <SkillIcon icon={skill.icon} title={skill.title} className="h-3.5 w-3.5 sm:h-5 sm:w-5 shrink-0" />
                    <span className="whitespace-nowrap text-[9px] sm:text-[11px] font-black uppercase tracking-[0.11em] sm:tracking-[0.14em] text-[#101010]">
                      {skill.title}
                    </span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="mx-auto max-w-[1600px] px-3 sm:px-6 lg:px-12">
        {loading ? (
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-5">
            <div className="col-span-2 h-44 sm:h-56 border-2 border-[#101010] bg-[#FFFFFF] animate-pulse" />
            <div className="h-44 sm:h-56 border-2 border-[#101010] bg-[#FFFFFF] animate-pulse" />
          </div>
        ) : skills.length === 0 ? (
          <div className="border-2 border-[#101010] bg-[#FFFFFF] p-8 sm:p-10 text-center text-xs sm:text-sm font-black uppercase tracking-[0.18em] text-[#101010]/60">
            {siteCopy.skillsEmpty || "No skills published yet."}
          </div>
        ) : (
          /* Spacious 2-col Bento on mobile (#1 spans full width) — Desktop locked: 3-col */
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
            {primarySkills.map((skill, idx) => {
              const isHeroSkill = idx === 0 && primarySkills.length >= 2;
              const accent = getPopAccent(idx);
              const pct = Math.max(0, Math.min(100, Number(skill.proficiency) || 0));
              const hoverShadow =
                idx % 3 === 0
                  ? "hover:shadow-[9px_9px_0px_#2457FF]"
                  : idx % 3 === 1
                  ? "hover:shadow-[9px_9px_0px_#FF3535]"
                  : "hover:shadow-[9px_9px_0px_#FFD83D]";

              return (
                <div
                  key={skill.id}
                  className={isHeroSkill ? "col-span-2 lg:col-span-2" : "col-span-1"}
                >
                  <PopTiltCard reducedMotion={reducedMotion} className="h-full">
                    <motion.article
                      initial={reducedMotion ? false : { opacity: 0, y: 26, scale: 0.96 }}
                      whileInView={reducedMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
                      viewport={POP_VIEWPORT}
                      transition={{
                        duration: 0.55,
                        delay: (idx % 3) * 0.08,
                        ease: POP_EASE.editorial,
                      }}
                      className={`group flex h-full flex-col justify-between border-[1.5px] sm:border-2 border-[#101010] p-3.5 sm:p-7 pop-shadow-sm transition-shadow duration-300 ${hoverShadow} ${
                        isHeroSkill
                          ? "min-h-[156px] sm:min-h-0 bg-[#FFFFFF] pop-shadow-blue"
                          : "min-h-[132px] sm:min-h-0 bg-[#FFFFFF]"
                      }`}
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2 sm:gap-4 mb-3 sm:mb-5">
                          <div className="flex items-center gap-2 sm:gap-3.5 min-w-0">
                            <div
                              className={`flex shrink-0 items-center justify-center border-[1.5px] sm:border-2 border-[#101010] bg-[#FFFFFF] p-1.5 sm:p-2 ${
                                isHeroSkill ? "h-11 w-11 sm:h-16 sm:w-16" : "h-9 w-9 sm:h-12 sm:w-12"
                              }`}
                              style={{ boxShadow: `3px 3px 0px ${accent}` }}
                            >
                              <SkillIcon
                                icon={skill.icon}
                                title={skill.title}
                                className={isHeroSkill ? "h-7 w-7 sm:h-10 sm:w-10" : "h-5 w-5 sm:h-7 sm:w-7"}
                              />
                            </div>
                            <div className="flex flex-col gap-0.5 sm:gap-1 min-w-0">
                              {isHeroSkill && (
                                <span className="inline-flex w-fit items-center gap-1 border border-[#101010] sm:border-2 bg-[#FFD83D] px-2 sm:px-2.5 py-0.5 text-[8px] sm:text-[10px] font-black uppercase tracking-[0.12em] sm:tracking-[0.18em] text-[#101010]">
                                  <Star className="h-2.5 w-2.5 sm:h-3 sm:w-3 fill-[#101010]" />
                                  Top
                                </span>
                              )}
                              <span className="text-[9px] sm:text-[10px] font-black uppercase tracking-[0.14em] sm:tracking-[0.2em] text-[#101010]/45">
                                {idx < 9 ? `0${idx + 1}` : idx + 1}
                              </span>
                            </div>
                          </div>

                          <PopCounter
                            value={pct}
                            suffix="%"
                            reducedMotion={reducedMotion}
                            className={`font-bold tracking-[-0.03em] text-[#101010] shrink-0 ${
                              isHeroSkill ? "text-2xl sm:text-5xl" : "text-base sm:text-2xl"
                            }`}
                          />
                        </div>

                        <h3
                          className={`font-bold uppercase tracking-[-0.02em] text-[#101010] group-hover:text-[#2457FF] transition-colors leading-tight break-words ${
                            isHeroSkill ? "text-base sm:text-4xl" : "text-xs sm:text-xl"
                          }`}
                        >
                          {skill.title}
                        </h3>
                        {skill.description && (
                          <p
                            className={`mt-1.5 sm:mt-2.5 leading-relaxed text-[#101010]/75 ${
                              isHeroSkill
                                ? "text-[11px] sm:text-base line-clamp-2 sm:line-clamp-none max-w-2xl"
                                : "hidden sm:block sm:text-sm sm:line-clamp-2"
                            }`}
                          >
                            {skill.description}
                          </p>
                        )}
                      </div>

                      {/* Brutalist Progress Bar */}
                      <div className="mt-3.5 sm:mt-6">
                        <div className={`w-full border border-[#101010] sm:border-2 bg-[#F3F3F3] overflow-hidden ${isHeroSkill ? "h-2.5 sm:h-4" : "h-2 sm:h-3"}`}>
                          <motion.div
                            initial={reducedMotion ? { scaleX: pct / 100 } : { scaleX: 0 }}
                            whileInView={{ scaleX: pct / 100 }}
                            viewport={POP_VIEWPORT}
                            transition={{ duration: 0.82, delay: 0.1, ease: POP_EASE.editorial }}
                            style={{ transformOrigin: "left center", backgroundColor: accent }}
                            className="h-full w-full"
                          />
                        </div>
                      </div>
                    </motion.article>
                  </PopTiltCard>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
