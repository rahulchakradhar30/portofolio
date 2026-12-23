"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { Skill } from "@/app/lib/types";
import { prioritizeFeatured } from "@/app/lib/contentOrdering";
import { usePortfolioContent } from "../PortfolioContentProvider";
import { getSiteCopy } from "@/app/lib/siteCopy";
import SkillIcon from "../SkillIcon";
import { POP_EASE, POP_VIEWPORT } from "./motion/transitions";
import { PopCounter, PopTypewriterText, SectionIndexRule } from "./motion/motionPrimitives";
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

  // Show Admin-selected featured skills on homepage (fallback to top 6 if none marked featured)
  const primarySkills = useMemo(() => {
    const ordered = prioritizeFeatured(skills);
    const featured = ordered.filter((s) => Boolean(s.featured));
    return featured.length > 0 ? featured : ordered.slice(0, 6);
  }, [skills]);

  return (
    <section
      id="skills"
      className="relative w-full bg-[#F3F3F3]/75 py-14 sm:py-20 md:py-28 border-b-2 border-[#101010] overflow-x-clip"
    >
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-12">
        <SectionIndexRule
          index={sectionIndex}
          label="Skills & Expertise"
          accent="#FFD83D"
          reducedMotion={reducedMotion}
        />

        {/* Header Row */}
        <div className="mb-10 md:mb-14 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <h2
              id="skills-heading"
              className="font-bold uppercase leading-[0.9] tracking-[-0.035em] text-[#101010] text-[clamp(2.2rem,5.2vw,4.8rem)]"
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
            {siteCopy.skillsSubtitle && (
              <p className="mt-3 max-w-xl text-sm sm:text-base font-medium text-[#101010]/70">
                {siteCopy.skillsSubtitle}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="border-2 border-[#101010] bg-[#FFFFFF] px-3 py-2 text-[10px] font-black uppercase tracking-[0.18em] text-[#101010]">
              {primarySkills.length} Featured · {skills.length} Total
            </span>
            <Link
              href="/skills"
              className="inline-flex w-fit items-center gap-2 border-2 border-[#101010] bg-[#FFFFFF] px-5 py-2.5 text-xs font-black uppercase tracking-[0.18em] text-[#101010] pop-shadow-sm hover:bg-[#101010] hover:text-[#FFFFFF] transition-colors"
            >
              {siteCopy.skillsViewMore || "All Skills"}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[0, 1, 2].map((n) => (
              <div
                key={n}
                className="h-48 border-2 border-[#101010] bg-[#FFFFFF] animate-pulse"
              />
            ))}
          </div>
        ) : skills.length === 0 ? (
          <div className="border-2 border-[#101010] bg-[#FFFFFF] p-10 text-center text-sm font-black uppercase tracking-[0.18em] text-[#101010]/60">
            {siteCopy.skillsEmpty || "No skills published yet."}
          </div>
        ) : (
          <>
            {/* Primary Admin-Selected Spotlight Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {primarySkills.map((skill, idx) => {
                const accent = getPopAccent(idx);
                const pct = Math.max(0, Math.min(100, Number(skill.proficiency) || 0));
                const hoverShadow =
                  idx % 3 === 0
                    ? "hover:shadow-[8px_8px_0px_#2457FF]"
                    : idx % 3 === 1
                    ? "hover:shadow-[8px_8px_0px_#FF3535]"
                    : "hover:shadow-[8px_8px_0px_#FFD83D]";

                return (
                  <motion.article
                    key={skill.id}
                    initial={reducedMotion ? false : { opacity: 0, y: 24, scale: 0.96 }}
                    whileInView={reducedMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
                    viewport={POP_VIEWPORT}
                    transition={{
                      duration: 0.52,
                      delay: (idx % 3) * 0.08,
                      ease: POP_EASE.editorial,
                    }}
                    className={`group flex flex-col justify-between border-2 border-[#101010] bg-[#FFFFFF] p-5 sm:p-6 pop-shadow-sm transition-all duration-300 hover:-translate-y-1 ${hoverShadow}`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3 mb-5">
                        <div className="flex items-center gap-3">
                          <div
                            className="flex h-12 w-12 items-center justify-center border-2 border-[#101010] bg-[#FFFFFF] p-1.5"
                            style={{ boxShadow: `4px 4px 0px ${accent}` }}
                          >
                            <SkillIcon icon={skill.icon} title={skill.title} className="h-7 w-7" />
                          </div>
                          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#101010]/45">
                            0{idx + 1}
                          </span>
                        </div>
                        <PopCounter
                          value={pct}
                          suffix="%"
                          reducedMotion={reducedMotion}
                          className="text-2xl font-bold tracking-[-0.03em] text-[#101010]"
                        />
                      </div>

                      <h3 className="text-xl font-bold uppercase tracking-[-0.02em] text-[#101010] group-hover:text-[#2457FF] transition-colors">
                        {skill.title}
                      </h3>
                      {skill.description && (
                        <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#101010]/70 line-clamp-2">
                          {skill.description}
                        </p>
                      )}
                    </div>

                    {/* Brutalist Progress Bar */}
                    <div className="mt-6">
                      <div className="h-3 w-full border-2 border-[#101010] bg-[#F3F3F3] overflow-hidden">
                        <motion.div
                          initial={reducedMotion ? { scaleX: pct / 100 } : { scaleX: 0 }}
                          whileInView={{ scaleX: pct / 100 }}
                          viewport={POP_VIEWPORT}
                          transition={{ duration: 0.78, delay: 0.1, ease: POP_EASE.editorial }}
                          style={{ transformOrigin: "left center", backgroundColor: accent }}
                          className="h-full w-full"
                        />
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
