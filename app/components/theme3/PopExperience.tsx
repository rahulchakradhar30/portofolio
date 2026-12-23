"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, MapPin } from "lucide-react";
import type { ExperienceItem } from "@/app/lib/types";
import { POP_EASE, POP_VIEWPORT } from "./motion/transitions";
import { PopTypewriterText, SectionIndexRule } from "./motion/motionPrimitives";
import { getPopAccent, getPopAccentText } from "./popArtTokens";

interface PopExperienceProps {
  sectionIndex?: string;
  reducedMotion?: boolean;
}

export default function PopExperience({
  sectionIndex = "03",
  reducedMotion = false,
}: PopExperienceProps) {
  const [items, setItems] = useState<ExperienceItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/experiences")
      .then((res) => (res.ok ? res.json() : { experiences: [] }))
      .then((data) => {
        const list = Array.isArray(data.experiences) ? data.experiences : [];
        setItems(list.filter((e: ExperienceItem) => e.visible !== false));
      })
      .catch(() => setItems([]))
      .finally(() => setLoading(false));
  }, []);

  if (!loading && items.length === 0) return null;

  return (
    <section
      id="experience"
      className="relative w-full bg-transparent py-14 sm:py-20 md:py-28 border-b-2 border-[#101010]"
    >
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-12">
        <SectionIndexRule
          index={sectionIndex}
          label="Experience / Roles"
          accent="#2457FF"
          reducedMotion={reducedMotion}
        />

        <h2
          id="experience-heading"
          className="mb-12 font-bold uppercase leading-[0.9] tracking-[-0.035em] text-[#101010] text-[clamp(2.2rem,5vw,4.5rem)]"
        >
          <span>TRACK </span>
          <span className="text-[#FF3535]">
            <PopTypewriterText
              text="RECORD"
              cursorColor="#2457FF"
              speedMs={65}
              reducedMotion={reducedMotion}
            />
          </span>
        </h2>

        {loading ? (
          <div className="space-y-4">
            {[0, 1].map((n) => (
              <div
                key={n}
                className="h-32 border-2 border-[#101010] bg-[#F3F3F3] animate-pulse"
              />
            ))}
          </div>
        ) : (
          <div className="border-t-2 border-[#101010]">
            {items.map((item, idx) => {
              const accent = getPopAccent(idx);
              const dateRange = `${item.startDate} — ${
                item.isCurrent ? "PRESENT" : item.endDate || ""
              }`;

              return (
                <motion.article
                  key={item.id}
                  initial={reducedMotion ? false : { opacity: 0, x: -36 }}
                  whileInView={reducedMotion ? undefined : { opacity: 1, x: 0 }}
                  viewport={POP_VIEWPORT}
                  transition={{
                    duration: 0.62,
                    delay: idx * 0.09,
                    ease: POP_EASE.editorial,
                  }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-6 py-8 md:py-10 border-b-2 border-[#101010] hover:bg-[#F3F3F3]/60 transition-colors px-2 sm:px-4"
                >
                  <div className="lg:col-span-3 flex flex-col gap-2">
                    <span
                      className="inline-flex w-fit border-2 border-[#101010] px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.18em]"
                      style={{
                        backgroundColor: accent,
                        color: getPopAccentText(accent),
                      }}
                    >
                      {dateRange}
                    </span>
                    {item.location && (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-[#101010]/65">
                        <MapPin className="h-3.5 w-3.5" />
                        {item.location}
                      </span>
                    )}
                  </div>

                  <div className="lg:col-span-9">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-[-0.025em] text-[#101010]">
                          {item.role}
                        </h3>
                        <p className="mt-1 text-sm font-black uppercase tracking-[0.14em] text-[#2457FF]">
                          {item.companyName}
                          {item.employmentType ? ` · ${item.employmentType}` : ""}
                        </p>
                      </div>

                      {item.companyUrl && (
                        <a
                          href={item.companyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 border-2 border-[#101010] bg-[#FFFFFF] px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.16em] hover:bg-[#FFD83D] transition-colors"
                        >
                          Company <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>

                    {(item.shortDescription || item.detailedDescription) && (
                      <p className="mt-4 max-w-3xl text-sm sm:text-base leading-relaxed text-[#101010]/75">
                        {item.shortDescription || item.detailedDescription}
                      </p>
                    )}

                    {(item.technologies || []).length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {item.technologies!.slice(0, 6).map((tech) => (
                          <span
                            key={tech}
                            className="border border-[#101010]/40 bg-[#FFFFFF] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-[0.12em]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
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
