"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Code2, Star } from "lucide-react";
import type { Project } from "@/app/lib/types";
import { prioritizeFeatured } from "@/app/lib/contentOrdering";
import { usePortfolioContent } from "../PortfolioContentProvider";
import { getSiteCopy } from "@/app/lib/siteCopy";
import { POP_EASE, POP_VIEWPORT } from "./motion/transitions";
import {
  PopTiltCard,
  PopTypewriterText,
  SectionIndexRule,
} from "./motion/motionPrimitives";
import { getPopAccent, getPopAccentText } from "./popArtTokens";

interface PopProjectsProps {
  sectionIndex?: string;
  reducedMotion?: boolean;
}

export default function PopProjects({
  sectionIndex = "05",
  reducedMotion = false,
}: PopProjectsProps) {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  const { content } = usePortfolioContent();
  const siteCopy = getSiteCopy(content);

  const headingParts = (content?.siteCopy?.projectsHeading?.trim() || "FEATURED WORKS").split(/\s+/);
  const headingLead = headingParts.length > 1 ? headingParts.slice(0, -1).join(" ") : headingParts[0];
  const headingAccent = headingParts.length > 1 ? headingParts[headingParts.length - 1] : "";

  useEffect(() => {
    fetch("/api/admin/projects")
      .then((res) => (res.ok ? res.json() : { projects: [] }))
      .then((data) => setProjects(Array.isArray(data.projects) ? data.projects : []))
      .catch(() => setProjects([]))
      .finally(() => setLoading(false));
  }, []);

  // Show Admin-selected top 3 spotlight projects on homepage (fallback to first 3 if none marked featured)
  const primaryProjects = useMemo(() => {
    const ordered = prioritizeFeatured(projects);
    const featured = ordered.filter((p) => Boolean(p.featured));
    return (featured.length > 0 ? featured : ordered).slice(0, 3);
  }, [projects]);

  const marqueeProjects = useMemo(() => {
    if (projects.length === 0) return [];
    return projects.length < 5 ? [...projects, ...projects, ...projects] : projects;
  }, [projects]);

  return (
    <section
      id="projects"
      className="relative w-full bg-transparent py-8 pb-24 sm:py-20 md:py-28 border-b-2 border-[#101010] overflow-x-clip"
    >
      <div className="mx-auto max-w-[1600px] px-3 sm:px-6 lg:px-12">
        <SectionIndexRule
          index={sectionIndex}
          label="Selected Projects / Case Studies"
          accent="#2457FF"
          reducedMotion={reducedMotion}
        />

        {/* Header Row */}
        <div className="mb-6 sm:mb-10 md:mb-12 flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-6">
          <div>
            <h2
              id="projects-heading"
              className="font-bold uppercase leading-[0.88] tracking-[-0.035em] text-[#101010] text-[clamp(1.7rem,7.5vw,2.8rem)] sm:text-[clamp(2.4rem,5.8vw,5.4rem)]"
            >
              <span>{headingLead} </span>
              {headingAccent && (
                <span className="text-[#FF3535]">
                  <PopTypewriterText
                    text={headingAccent}
                    cursorColor="#2457FF"
                    speedMs={70}
                    reducedMotion={reducedMotion}
                  />
                </span>
              )}
            </h2>
            {siteCopy.projectsSubtitle && (
              <p className="mt-3 max-w-xl text-sm sm:text-base font-medium text-[#101010]/70">
                {siteCopy.projectsSubtitle}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <span className="hidden sm:inline-flex border-2 border-[#101010] bg-[#FFFFFF] px-3 py-2 text-[10px] font-black uppercase tracking-[0.18em] text-[#101010]">
              {primaryProjects.length} Spotlight · {projects.length} Total
            </span>
            <Link
              href="/projects"
              className="inline-flex w-fit items-center gap-1.5 sm:gap-2 border-[1.5px] sm:border-2 border-[#101010] bg-[#FFD83D] px-2.5 py-1.5 sm:px-5 sm:py-2.5 text-[9px] sm:text-xs font-black uppercase tracking-[0.12em] sm:tracking-[0.18em] text-[#101010] pop-shadow-sm hover:bg-[#101010] hover:text-[#FFFFFF] transition-colors"
            >
              {siteCopy.projectsViewMore || "All Projects"} ({projects.length})
              <ArrowRight className="h-3 w-3 sm:h-4 sm:w-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Full-Bleed Horizontal Looping Project Showcase Marquee */}
      {!loading && marqueeProjects.length > 0 && (
        <div
          className="pop-marquee-wrapper mb-8 sm:mb-10 md:mb-14 w-full overflow-hidden border-y-2 border-[#101010] bg-[#FFFFFF] py-2.5 sm:py-3.5 select-none"
          style={{ "--marquee-duration": "34s" } as React.CSSProperties}
          aria-hidden="true"
        >
          <div className="pop-marquee-track-right">
            {[0, 1].map((copyIdx) => (
              <div key={copyIdx} className="flex shrink-0 items-center">
                {marqueeProjects.map((project, idx) => {
                  const accent = getPopAccent(idx);
                  return (
                    <div
                      key={`${copyIdx}-${project.id}-${idx}`}
                      className="mx-2 sm:mx-3 flex shrink-0 items-center gap-2 sm:gap-2.5 border-2 border-[#101010] bg-[#F3F3F3] px-2.5 py-1.5 sm:px-3.5 sm:py-2 pop-shadow-sm"
                    >
                      <span
                        className="h-2.5 w-2.5 rounded-full border border-[#101010] shrink-0"
                        style={{ backgroundColor: accent }}
                      />
                      <span className="whitespace-nowrap text-[11px] font-black uppercase tracking-[0.14em] text-[#101010]">
                        {project.title}
                      </span>
                      {project.category && (
                        <span className="whitespace-nowrap text-[9px] font-bold uppercase tracking-[0.14em] text-[#101010]/55">
                          / {project.category}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="mx-auto max-w-[1600px] px-3 sm:px-6 lg:px-12">
        {loading ? (
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
            <div className="col-span-2 h-72 sm:h-96 border-2 border-[#101010] bg-[#F3F3F3] animate-pulse" />
            <div className="h-72 sm:h-96 border-2 border-[#101010] bg-[#F3F3F3] animate-pulse" />
          </div>
        ) : primaryProjects.length === 0 ? (
          <div className="border-2 border-[#101010] bg-[#F3F3F3] p-8 sm:p-12 text-center">
            <p className="text-xs sm:text-sm font-black uppercase tracking-[0.2em] text-[#101010]/60">
              {siteCopy.projectsEmpty || "No projects published yet."}
            </p>
          </div>
        ) : (
          /* Mobile: Left Big Spotlight (7 cols, 2 rows) + Right 2 Stacked Small (5 cols) — Desktop locked: 6/3/3 */
          <div className="grid grid-cols-12 md:grid-cols-2 lg:grid-cols-12 gap-2 sm:gap-6">
            {primaryProjects.map((project, idx) => {
              const isHeroProject = idx === 0;
              const colSpan =
                primaryProjects.length === 1
                  ? "col-span-12 lg:col-span-12"
                  : primaryProjects.length === 2
                  ? idx === 0
                    ? "col-span-7 md:col-span-1 lg:col-span-7"
                    : "col-span-5 md:col-span-1 lg:col-span-5"
                  : idx === 0
                  ? "col-span-7 row-span-2 md:col-span-2 md:row-span-1 lg:col-span-6"
                  : "col-span-5 md:col-span-1 lg:col-span-3";
              const accent = getPopAccent(idx);
              const shadowClass =
                idx % 3 === 0
                  ? "hover:shadow-[9px_9px_0px_#2457FF]"
                  : idx % 3 === 1
                  ? "hover:shadow-[9px_9px_0px_#FF3535]"
                  : "hover:shadow-[9px_9px_0px_#FFD83D]";

              return (
                <div
                  key={project.id}
                  className={colSpan}
                >
                  <PopTiltCard reducedMotion={reducedMotion} className="h-full">
                    <motion.article
                      initial={reducedMotion ? false : { opacity: 0, y: 32 }}
                      whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
                      viewport={POP_VIEWPORT}
                      transition={{
                        duration: 0.65,
                        delay: (idx % 3) * 0.08,
                        ease: POP_EASE.editorial,
                      }}
                      className={`group flex h-full flex-col border-2 border-[#101010] bg-[#FFFFFF] transition-shadow duration-300 ${shadowClass} ${
                        isHeroProject ? "pop-shadow-blue" : "pop-shadow-sm"
                      }`}
                    >
                      {/* Project Image Preview with clip-path shutter wipe */}
                      <motion.div
                        initial={
                          reducedMotion
                            ? false
                            : { clipPath: "inset(0% 0% 100% 0%)" }
                        }
                        whileInView={
                          reducedMotion
                            ? undefined
                            : { clipPath: "inset(0% 0% 0% 0%)" }
                        }
                        viewport={POP_VIEWPORT}
                        transition={{
                          duration: 0.78,
                          delay: (idx % 3) * 0.08,
                          ease: POP_EASE.kinetic,
                        }}
                      >
                        <Link
                          href={`/projects/${project.id}`}
                          className={`relative block w-full overflow-hidden border-b-2 border-[#101010] bg-[#F3F3F3] ${
                            isHeroProject ? "aspect-[4/3] sm:aspect-[16/9]" : "aspect-[16/10]"
                          }`}
                        >
                          {project.image ? (
                            <Image
                              src={project.image}
                              alt={project.title}
                              fill
                              sizes={isHeroProject ? "(max-width: 768px) 100vw, 66vw" : "(max-width: 768px) 100vw, 33vw"}
                              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                            />
                          ) : (
                            <div
                              className="flex h-full w-full items-center justify-center p-8 font-black text-4xl uppercase tracking-tighter"
                              style={{
                                backgroundColor: accent,
                                color: getPopAccentText(accent),
                              }}
                            >
                              {project.title.slice(0, 2)}
                            </div>
                          )}

                          <div className="absolute top-3 left-3 flex flex-wrap items-center gap-2">
                            <span
                              className="border-2 border-[#101010] px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.18em]"
                              style={{
                                backgroundColor: accent,
                                color: getPopAccentText(accent),
                              }}
                            >
                              {idx < 9 ? `0${idx + 1}` : idx + 1}
                            </span>
                            <span className="inline-flex items-center gap-1 border-2 border-[#101010] bg-[#FFD83D] px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.16em] text-[#101010]">
                              <Star className="h-3 w-3 fill-[#101010]" />
                              {isHeroProject ? "Primary Spotlight" : `Spotlight 0${idx + 1}`}
                            </span>
                            {project.category && (
                              <span className="border-2 border-[#101010] bg-[#FFFFFF] px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.16em] text-[#101010]">
                                {project.category}
                              </span>
                            )}
                          </div>
                        </Link>
                      </motion.div>

                      {/* Editorial Body */}
                      <div className="flex flex-1 flex-col justify-between p-2 sm:p-7">
                        <div>
                          <Link href={`/projects/${project.id}`}>
                            <h3
                              className={`font-bold uppercase leading-[1.05] tracking-[-0.025em] text-[#101010] group-hover:text-[#2457FF] transition-colors break-words ${
                                isHeroProject ? "text-sm sm:text-4xl" : "text-[10px] sm:text-2xl"
                              }`}
                            >
                              {project.title}
                            </h3>
                          </Link>
                          <p
                            className={`mt-1.5 sm:mt-3 leading-snug sm:leading-relaxed text-[#101010]/75 ${
                              isHeroProject ? "text-[10px] sm:text-base line-clamp-3 max-w-2xl" : "hidden sm:block sm:text-sm sm:line-clamp-2"
                            }`}
                          >
                            {project.description}
                          </p>

                          {(project.tech || []).length > 0 && (
                            <div className="mt-2 sm:mt-5 hidden sm:flex flex-wrap gap-1.5">
                              {project.tech.slice(0, isHeroProject ? 6 : 4).map((tech) => (
                                <span
                                  key={tech}
                                  className="border border-[#101010] bg-[#F3F3F3] px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.14em]"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>

                        <div className="mt-6 pt-5 border-t-2 border-[#101010] flex flex-wrap items-center justify-between gap-3">
                          <Link
                            href={`/projects/${project.id}`}
                            className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-[0.18em] text-[#101010] hover:text-[#FF3535] transition-colors"
                          >
                            Case Study
                            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                          </Link>

                          <div className="flex items-center gap-2">
                            {project.github && (
                              <a
                                href={project.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`${project.title} source code`}
                                className="flex h-9 w-9 items-center justify-center border-2 border-[#101010] bg-[#F3F3F3] hover:bg-[#101010] hover:text-[#FFFFFF] transition-colors"
                              >
                                <Code2 className="h-4 w-4" />
                              </a>
                            )}
                            {project.demo && (
                              <a
                                href={project.demo}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex h-9 items-center gap-1 border-2 border-[#101010] bg-[#101010] px-3 text-[10px] font-black uppercase tracking-[0.16em] text-[#FFFFFF] hover:bg-[#2457FF] transition-colors"
                              >
                                Live
                                <ArrowUpRight className="h-3.5 w-3.5" />
                              </a>
                            )}
                          </div>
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
