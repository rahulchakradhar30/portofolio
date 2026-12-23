"use client";

import React, { useEffect, useState } from "react";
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

  const visible = prioritizeFeatured(skills).slice(0, 12);

  return (
    <section
      id="skills"
      className="relative w-full bg-[#F3F3F3]/75 py-14 sm:py-20 md:py-28 border-b-2 border-[#101010]"
    >
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-12">
        <SectionIndexRule
          index={sectionIndex}
          label="Capabilities & Stack"
          accent="#FFD83D"
          reducedMotion={reducedMotion}
        />

        <div className="mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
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

          <Link
            href="/skills"
            className="inline-flex w-fit items-center gap-2 border-2 border-[#101010] bg-[#FFFFFF] px-5 py-3 text-xs font-black uppercase tracking-[0.18em] text-[#101010] pop-shadow-sm hover:bg-[#101010] hover:text-[#FFFFFF] transition-colors"
          >
            {siteCopy.skillsViewMore || "View All Skills"}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {[0, 1, 2, 3].map((n) => (
              <div
                key={n}
                className="h-44 border-2 border-[#101010] bg-[#FFFFFF] animate-pulse"
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {visible.map((skill, idx) => {
              const accent = getPopAccent(idx);
              const pct = Math.max(0, Math.min(100, Number(skill.proficiency) || 0));

              return (
                <motion.article
                  key={skill.id}
                  initial={reducedMotion ? false : { opacity: 0, scale: 0.92, y: 20 }}
                  whileInView={reducedMotion ? undefined : { opacity: 1, scale: 1, y: 0 }}
                  viewport={POP_VIEWPORT}
                  transition={{
                    duration: 0.5,
                    delay: (idx % 4) * 0.07,
                    ease: POP_EASE.editorial,
                  }}
                  whileHover={reducedMotion ? undefined : { y: -5 }}
                  className="group flex flex-col justify-between border-2 border-[#101010] bg-[#FFFFFF] p-3.5 sm:p-5 pop-shadow-sm"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <div
                        className="flex h-11 w-11 items-center justify-center border-2 border-[#101010] bg-[#FFFFFF] p-1.5"
                        style={{
                          boxShadow: `3px 3px 0px ${accent}`,
                        }}
                      >
                        <SkillIcon icon={skill.icon} title={skill.title} className="h-6 w-6" />
                      </div>
                      <PopCounter
                        value={pct}
                        suffix="%"
                        reducedMotion={reducedMotion}
                        className="text-lg font-bold tracking-[-0.03em] text-[#101010]"
                      />
                    </div>

                    <h3 className="text-lg font-black uppercase tracking-[-0.02em] text-[#101010]">
                      {skill.title}
                    </h3>
                    {skill.description && (
                      <p className="mt-2 text-xs leading-relaxed text-[#101010]/70 line-clamp-2">
                        {skill.description}
                      </p>
                    )}
                  </div>

                  {/* Brutalist Progress Bar */}
                  <div className="mt-5 h-2.5 w-full border-2 border-[#101010] bg-[#F3F3F3] overflow-hidden">
                    <motion.div
                      initial={reducedMotion ? { scaleX: pct / 100 } : { scaleX: 0 }}
                      whileInView={{ scaleX: pct / 100 }}
                      viewport={POP_VIEWPORT}
                      transition={{ duration: 0.75, delay: 0.1, ease: POP_EASE.editorial }}
                      style={{ transformOrigin: "left center", backgroundColor: accent }}
                      className="h-full w-full"
                    />
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
