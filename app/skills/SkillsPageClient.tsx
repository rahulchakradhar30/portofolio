"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import type { Skill } from "@/app/lib/types";
import { BackButton } from "@/app/components/NavigationContext";
import SkillIcon from "@/app/components/SkillIcon";
import { usePortfolioContent } from "@/app/components/PortfolioContentProvider";
import { getActiveThemeMode } from "@/app/lib/themeResolver";
import { getPopAccent } from "@/app/components/theme3/popArtTokens";
import { PopCounter, PopTypewriterText } from "@/app/components/theme3/motion/motionPrimitives";
import "@/app/components/theme3/theme3.css";

interface SkillsPageClientProps {
  initialSkills: Skill[];
}

export default function SkillsPageClient({ initialSkills }: SkillsPageClientProps) {
  const [skills] = useState<Skill[]>(initialSkills);
  const { content } = usePortfolioContent();
  const isPopArt = getActiveThemeMode(content?.themeConfig) === "popart";

  if (isPopArt) {
    return (
      <main className="popart-root min-h-screen px-4 pb-24 pt-12 sm:px-6 sm:pt-16 lg:px-12 border-b-2 border-[#101010]">
        <div className="mx-auto max-w-[1600px]">
          <BackButton
            fallback="/"
            className="mb-8 inline-flex items-center gap-2 border-2 border-[#101010] bg-[#FFFFFF] px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-[#101010] pop-shadow-sm hover:bg-[#FFD83D] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </BackButton>

          <div className="mb-12 border-b-2 border-[#101010] pb-8">
            <span className="inline-block border-2 border-[#101010] bg-[#FFD83D] px-3 py-1 text-[10px] font-black uppercase tracking-[0.22em] text-[#101010] mb-4">
              CAPABILITY INDEX / {skills.length} SKILLS
            </span>
            <h1 className="font-bold uppercase leading-[0.9] tracking-[-0.035em] text-[#101010] text-[clamp(2.8rem,7vw,6.2rem)]">
              <span>ALL </span>
              <span className="text-[#2457FF]">
                <PopTypewriterText text="SKILLS" cursorColor="#FF3535" speedMs={75} immediate />
              </span>
            </h1>
            <p className="mt-4 max-w-2xl text-sm sm:text-base font-medium leading-relaxed text-[#101010]/75">
              A complete directory of technical, engineering, and creative capabilities.
            </p>
          </div>

          {skills.length === 0 ? (
            <div className="border-2 border-[#101010] bg-[#F3F3F3] p-12 text-center text-sm font-black uppercase tracking-[0.2em]">
              No skills found.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {skills.map((skill, index) => {
                const accent = getPopAccent(index);
                const pct = Math.max(0, Math.min(100, Number(skill.proficiency) || 80));
                return (
                  <motion.article
                    key={skill.id || index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: Math.min(index * 0.03, 0.25) }}
                    className="flex flex-col justify-between border-2 border-[#101010] bg-[#FFFFFF] p-6 pop-shadow-sm hover:-translate-y-1 transition-transform"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3 mb-5">
                        <div
                          className="flex h-12 w-12 items-center justify-center border-2 border-[#101010] bg-[#FFFFFF] p-1.5"
                          style={{ boxShadow: `3px 3px 0px ${accent}` }}
                        >
                          <SkillIcon title={skill.title} icon={skill.icon} className="h-7 w-7" />
                        </div>
                        <PopCounter value={pct} suffix="%" className="text-xl font-bold tracking-[-0.03em] text-[#101010]" />
                      </div>
                      <h2 className="text-lg font-black uppercase tracking-[-0.02em] text-[#101010]">
                        {skill.title}
                      </h2>
                      <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#101010]/70">
                        {skill.description}
                      </p>
                    </div>
                    <div className="mt-6 h-2.5 w-full border-2 border-[#101010] bg-[#F3F3F3] overflow-hidden">
                      <div
                        className="h-full"
                        style={{ width: `${pct}%`, backgroundColor: accent }}
                      />
                    </div>
                  </motion.article>
                );
              })}
            </div>
          )}
        </div>
      </main>
    );
  }

  return (
    <main className="section-soft min-h-screen px-4 pb-20 pt-24 sm:px-6 sm:pt-28 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <BackButton fallback="/" className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#7a5f47]/12 bg-white px-4 py-2 text-sm font-semibold text-[#5f4a38] hover:bg-[#f7efe4] sm:mb-8">
          <ArrowLeft className="h-4 w-4" />
          Back
        </BackButton>

        <h1 className="mb-3 bg-gradient-to-r from-[#7a5f47] via-[#b6926d] to-[#9b7a5b] bg-clip-text text-4xl font-black text-transparent sm:text-5xl md:text-6xl">All Skills</h1>
        <p className="mb-10 max-w-2xl text-sm leading-relaxed text-[#6a5846] sm:text-base">A complete list of technical and creative capabilities.</p>

        {skills.length === 0 ? (
          <div className="rounded-2xl border border-[#7a5f47]/12 bg-white p-10 text-center text-[#6a5846] shadow-sm">
            No skills found.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 sm:gap-6">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.id || index}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="rounded-2xl border border-[#7a5f47]/12 bg-white p-5 shadow-md sm:rounded-3xl sm:p-6"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#eadbbf] to-[#c4a884] sm:h-14 sm:w-14">
                  <SkillIcon title={skill.title} icon={skill.icon} className="h-8 w-8 sm:h-9 sm:w-9" />
                </div>
                <h2 className="text-lg font-bold text-[#2f241b] sm:text-xl">{skill.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-[#6a5846]">{skill.description}</p>
                <div className="mt-4 h-2 rounded-full bg-[#f1e5d2]">
                  <div className="h-2 rounded-full bg-gradient-to-r from-[#8d6b4e] to-[#c4a884]" style={{ width: `${skill.proficiency || 80}%` }} />
                </div>
                <p className="mt-1 text-right text-xs text-[#7a5f47]">{skill.proficiency || 80}%</p>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
