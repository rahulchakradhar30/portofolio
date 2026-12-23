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
          className="pop-marquee-wrapper relative z-10 -mx-8 sm:-mx-12 w-[calc(100%+4rem)] sm:w-[calc(100%+6rem)] my-5 sm:my-10 md:my-14 -rotate-[1.8deg] overflow-hidden border-y-[1.5px] sm:border-y-2 border-[#101010] bg-[#FFFFFF] py-1.5 sm:py-3.5 select-none pop-shadow-sm"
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
                      className="mx-1.5 sm:mx-3 flex shrink-0 items-center gap-1.5 sm:gap-2.5 border-[1.5px] sm:border-2 border-[#101010] bg-[#F3F3F3] px-2 py-1 sm:px-3.5 sm:py-2 pop-shadow-sm"
                    >
                      <span
                        className="h-1.5 w-1.5 sm:h-2.5 sm:w-2.5 rounded-full border border-[#101010] shrink-0"
                        style={{ backgroundColor: accent }}
                      />
                      <span className="whitespace-nowrap text-[9px] sm:text-[11px] font-black uppercase tracking-[0.11em] sm:tracking-[0.14em] text-[#101010]">
                        {project.title}
                      </span>
                      {project.category && (
                        <span className="whitespace-nowrap text-[8px] sm:text-[9px] font-bold uppercase tracking-[0.11em] sm:tracking-[0.14em] text-[#101010]/55">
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
          /* Mobile: Spacious 2-col editorial (#1 full-width + #2/#3 side-by-side) — Desktop locked: 6/3/3 */
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-12 gap-3 sm:gap-6">
            {primaryProjects.map((project, idx) => {
              const isHeroProject = idx === 0;
              const colSpan =
                primaryProjects.length === 1
                  ? "col-span-2 lg:col-span-12"
                  : primaryProjects.length === 2
                  ? "col-span-2 sm:col-span-1 md:col-span-1 lg:col-span-6"
                  : idx === 0
                  ? "col-span-2 md:col-span-2 lg:col-span-6"
                  : "col-span-1 md:col-span-1 lg:col-span-3";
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
                            isHeroProject ? "aspect-[16/10] sm:aspect-[16/9]" : "aspect-[4/3] sm:aspect-[16/10]"
                          }`}
                        >
                          {project.image ? (
                            <Image
                              src={project.image}
                              alt={project.title}
                              fill
                              sizes={isHeroProject ? "(max-width: 768px) 100vw, 66vw" : "(max-width: 768px) 50vw, 33vw"}
                              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                            />
                          ) : (
                            <div
                              className="flex h-full w-full items-center justify-center p-6 sm:p-8 font-black text-3xl sm:text-4xl uppercase tracking-tighter"
                              style={{
                                backgroundColor: accent,
                                color: getPopAccentText(accent),
                              }}
                            >
                              {project.title.slice(0, 2)}
                            </div>
                          )}

                          <div className="absolute top-2 left-2 sm:top-3 sm:left-3 flex flex-wrap items-center gap-1 sm:gap-2">
                            <span
                              className="border border-[#101010] sm:border-2 px-1.5 sm:px-2.5 py-0.5 sm:py-1 text-[8px] sm:text-[10px] font-black uppercase tracking-[0.14em] sm:tracking-[0.18em]"
                              style={{
                                backgroundColor: accent,
                                color: getPopAccentText(accent),
                              }}
                            >
                              {idx < 9 ? `0${idx + 1}` : idx + 1}
                            </span>
                            <span className="inline-flex items-center gap-1 border border-[#101010] sm:border-2 bg-[#FFD83D] px-1.5 sm:px-2.5 py-0.5 sm:py-1 text-[8px] sm:text-[10px] font-black uppercase tracking-[0.12em] sm:tracking-[0.16em] text-[#101010]">
                              <Star className="h-2.5 w-2.5 sm:h-3 sm:w-3 fill-[#101010]" />
                              {isHeroProject ? "Primary Spotlight" : `Spotlight 0${idx + 1}`}
                            </span>
                            {project.category && (
                              <span className="hidden sm:inline-block border-2 border-[#101010] bg-[#FFFFFF] px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.16em] text-[#101010]">
                                {project.category}
                              </span>
                            )}
                          </div>
                        </Link>
                      </motion.div>

                      {/* Editorial Body */}
                      <div className="flex flex-1 flex-col justify-between p-3 sm:p-7">
                        <div>
                          <Link href={`/projects/${project.id}`}>
                            <h3
                              className={`font-bold uppercase leading-[1.08] tracking-[-0.025em] text-[#101010] group-hover:text-[#2457FF] transition-colors break-words ${
                                isHeroProject ? "text-base sm:text-4xl" : "text-xs sm:text-2xl line-clamp-2"
                              }`}
                            >
                              {project.title}
                            </h3>
                          </Link>
                          <p
                            className={`mt-1.5 sm:mt-3 leading-relaxed text-[#101010]/75 ${
                              isHeroProject ? "text-xs sm:text-base line-clamp-2 sm:line-clamp-3 max-w-2xl" : "hidden sm:block sm:text-sm sm:line-clamp-2"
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

                        <div className="mt-3 pt-2.5 sm:mt-6 sm:pt-5 border-t-2 border-[#101010] flex flex-wrap items-center justify-between gap-2 sm:gap-3">
                          <Link
                            href={`/projects/${project.id}`}
                            className="inline-flex items-center gap-1 sm:gap-1.5 text-[10px] sm:text-xs font-black uppercase tracking-[0.14em] sm:tracking-[0.18em] text-[#101010] hover:text-[#FF3535] transition-colors"
                          >
                            Case Study
                            <ArrowRight className="h-3 w-3 sm:h-4 sm:w-4 transition-transform group-hover:translate-x-1" />
                          </Link>

                          <div className="flex items-center gap-1.5 sm:gap-2">
                            {project.github && (
                              <a
                                href={project.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`${project.title} source code`}
                                className="flex h-7 w-7 sm:h-9 sm:w-9 items-center justify-center border-[1.5px] sm:border-2 border-[#101010] bg-[#F3F3F3] hover:bg-[#101010] hover:text-[#FFFFFF] transition-colors"
                              >
                                <Code2 className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                              </a>
                            )}
                            {project.demo && (
                              <a
                                href={project.demo}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex h-7 sm:h-9 items-center gap-1 border-[1.5px] sm:border-2 border-[#101010] bg-[#101010] px-2 sm:px-3 text-[9px] sm:text-[10px] font-black uppercase tracking-[0.12em] sm:tracking-[0.16em] text-[#FFFFFF] hover:bg-[#2457FF] transition-colors"
                              >
                                Live
                                <ArrowUpRight className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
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
