"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Code2 } from "lucide-react";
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

  const ordered = prioritizeFeatured(projects).slice(0, 6);

  return (
    <section
      id="projects"
      className="relative w-full bg-transparent py-14 sm:py-20 md:py-28 border-b-2 border-[#101010]"
    >
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-12">
        <SectionIndexRule
          index={sectionIndex}
          label="Selected Projects / Case Studies"
          accent="#2457FF"
          reducedMotion={reducedMotion}
        />

        <div className="mb-12 md:mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <h2
            id="projects-heading"
            className="font-bold uppercase leading-[0.88] tracking-[-0.035em] text-[#101010] text-[clamp(2.4rem,5.8vw,5.4rem)]"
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

          <Link
            href="/projects"
            className="inline-flex w-fit items-center gap-2 border-2 border-[#101010] bg-[#FFD83D] px-5 py-3 text-xs font-black uppercase tracking-[0.18em] text-[#101010] pop-shadow-sm hover:bg-[#101010] hover:text-[#FFFFFF] transition-colors"
          >
            {siteCopy.projectsViewMore || "All Projects"} ({projects.length})
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[0, 1].map((n) => (
              <div
                key={n}
                className="h-96 border-2 border-[#101010] bg-[#F3F3F3] animate-pulse"
              />
            ))}
          </div>
        ) : ordered.length === 0 ? (
          <div className="border-2 border-[#101010] bg-[#F3F3F3] p-12 text-center">
            <p className="text-sm font-black uppercase tracking-[0.2em] text-[#101010]/60">
              No projects published yet.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10">
            {ordered.map((project, idx) => {
              // Asymmetric editorial layout cadence: 7/5, 5/7, 6/6
              const colSpan =
                idx === 0
                  ? "md:col-span-7"
                  : idx === 1
                  ? "md:col-span-5"
                  : idx === 2
                  ? "md:col-span-5"
                  : idx === 3
                  ? "md:col-span-7"
                  : "md:col-span-6";

              const accent = getPopAccent(idx);
              const shadowClass =
                idx % 3 === 0
                  ? "hover:shadow-[9px_9px_0px_#2457FF]"
                  : idx % 3 === 1
                  ? "hover:shadow-[9px_9px_0px_#FF3535]"
                  : "hover:shadow-[9px_9px_0px_#FFD83D]";

              return (
                <div key={project.id} className={colSpan}>
                  <PopTiltCard reducedMotion={reducedMotion} className="h-full">
                    <motion.article
                      initial={reducedMotion ? false : { opacity: 0, y: 36 }}
                      whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
                      viewport={POP_VIEWPORT}
                      transition={{
                        duration: 0.72,
                        delay: (idx % 2) * 0.1,
                        ease: POP_EASE.editorial,
                      }}
                      className={`group flex h-full flex-col border-2 border-[#101010] bg-[#FFFFFF] pop-shadow-sm transition-shadow duration-300 ${shadowClass}`}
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
                          delay: (idx % 2) * 0.1,
                          ease: POP_EASE.kinetic,
                        }}
                      >
                        <Link
                          href={`/projects/${project.id}`}
                          className="relative block aspect-[16/10] w-full overflow-hidden border-b-2 border-[#101010] bg-[#F3F3F3]"
                        >
                        {project.image ? (
                          <Image
                            src={project.image}
                            alt={project.title}
                            fill
                            sizes="(max-width: 768px) 100vw, 60vw"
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

                        <div className="absolute top-3 left-3 flex items-center gap-2">
                          <span
                            className="border-2 border-[#101010] px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.18em]"
                            style={{
                              backgroundColor: accent,
                              color: getPopAccentText(accent),
                            }}
                          >
                            0{idx + 1}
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
                      <div className="flex flex-1 flex-col justify-between p-4 sm:p-7">
                        <div>
                          <Link href={`/projects/${project.id}`}>
                            <h3 className="text-2xl sm:text-3xl font-black uppercase leading-[1.02] tracking-[-0.03em] text-[#101010] group-hover:text-[#2457FF] transition-colors">
                              {project.title}
                            </h3>
                          </Link>
                          <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#101010]/75 line-clamp-3">
                            {project.description}
                          </p>

                          {(project.tech || []).length > 0 && (
                            <div className="mt-5 flex flex-wrap gap-1.5">
                              {project.tech.slice(0, 5).map((tech) => (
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
