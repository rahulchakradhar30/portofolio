"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Briefcase,
  Building2,
  Calendar,
  ChevronDown,
  ChevronUp,
  MapPin,
} from "lucide-react";
import type { Certification, ExperienceItem, Project, Skill } from "@/app/lib/types";
import SkillIcon from "../SkillIcon";
import { POP_EASE, POP_VIEWPORT } from "./motion/transitions";
import {
  PopTiltCard,
  PopTypewriterText,
  SectionIndexRule,
} from "./motion/motionPrimitives";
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
  const [skills, setSkills] = useState<Skill[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [certifications, setCertifications] = useState<Certification[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    Promise.all([
      fetch("/api/experiences").then((r) => (r.ok ? r.json() : { experiences: [] })),
      fetch("/api/admin/skills").then((r) => (r.ok ? r.json() : { skills: [] })),
      fetch("/api/admin/projects").then((r) => (r.ok ? r.json() : { projects: [] })),
      fetch("/api/admin/certifications").then((r) => (r.ok ? r.json() : { certifications: [] })),
    ])
      .then(([expData, skillData, projData, certData]) => {
        const list = Array.isArray(expData.experiences) ? expData.experiences : [];
        const visible = list
          .filter((e: ExperienceItem) => e.visible !== false)
          .sort((a: ExperienceItem, b: ExperienceItem) => (a.order ?? 0) - (b.order ?? 0));
        setItems(visible);
        setSkills(Array.isArray(skillData.skills) ? skillData.skills : []);
        setProjects(Array.isArray(projData.projects) ? projData.projects : []);
        setCertifications(Array.isArray(certData.certifications) ? certData.certifications : []);
      })
      .catch(() => setItems([]))
      .finally(() => setLoading(false));
  }, []);

  const skillMap = useMemo(() => {
    const map = new Map<string, Skill>();
    skills.forEach((s) => map.set(s.id, s));
    return map;
  }, [skills]);

  const projectMap = useMemo(() => {
    const map = new Map<string, Project>();
    projects.forEach((p) => map.set(p.id, p));
    return map;
  }, [projects]);

  const certMap = useMemo(() => {
    const map = new Map<string, Certification>();
    certifications.forEach((c) => map.set(c.id, c));
    return map;
  }, [certifications]);

  if (!loading && items.length === 0) return null;

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="experience"
      className="relative w-full bg-transparent py-8 pb-24 sm:py-20 md:py-28 border-b-2 border-[#101010] overflow-x-clip"
    >
      <div className="mx-auto max-w-[1600px] px-3 sm:px-6 lg:px-12">
        <SectionIndexRule
          index={sectionIndex}
          label="Experience / Career Log"
          accent="#2457FF"
          reducedMotion={reducedMotion}
        />

        {/* Editorial Header */}
        <div className="mb-5 sm:mb-10 md:mb-14 flex flex-row sm:items-end justify-between gap-3 sm:gap-6">
          <div>
            <h2
              id="experience-heading"
              className="font-bold uppercase leading-[0.9] tracking-[-0.035em] text-[#101010] text-[clamp(1.4rem,6.5vw,2.4rem)] sm:text-[clamp(2.2rem,5.2vw,4.8rem)]"
            >
              <span>CAREER </span>
              <span className="text-[#FF3535]">
                <PopTypewriterText
                  text="TIMELINE"
                  cursorColor="#2457FF"
                  speedMs={62}
                  reducedMotion={reducedMotion}
                />
              </span>
            </h2>
            <p className="mt-1.5 sm:mt-3 max-w-xl text-[11px] sm:text-base font-medium text-[#101010]/70 line-clamp-2 sm:line-clamp-none">
              Roles, engineering ownership, skills gained, and verified credentials.
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <span className="inline-flex items-center gap-1.5 border-[1.5px] sm:border-2 border-[#101010] bg-[#FFFFFF] px-2.5 py-1 sm:px-3.5 sm:py-2 text-[9px] sm:text-[10px] font-black uppercase tracking-[0.14em] sm:tracking-[0.18em] pop-shadow-sm whitespace-nowrap">
              <Briefcase className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-[#2457FF]" />
              {items.length} {items.length === 1 ? "Role" : "Roles"}
            </span>
          </div>
        </div>

        {loading ? (
          <div className="space-y-6">
            {[0, 1].map((n) => (
              <div
                key={n}
                className="h-44 border-2 border-[#101010] bg-[#F3F3F3] animate-pulse"
              />
            ))}
          </div>
        ) : (
          <div className="relative pl-7 sm:pl-12 md:pl-16">
            {/* Animated Vertical Ink Timeline Spine */}
            <motion.div
              aria-hidden="true"
              initial={reducedMotion ? { scaleY: 1 } : { scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={POP_VIEWPORT}
              transition={{ duration: 1.1, ease: POP_EASE.editorial }}
              style={{ transformOrigin: "top center" }}
              className="pointer-events-none absolute top-2 bottom-2 left-2.5 sm:left-4 md:left-5 w-[3px] bg-[#101010]"
            />

            <div className="space-y-5 sm:space-y-8">
              {items.map((item, idx) => {
                const accent = getPopAccent(idx);
                const isExpanded = Boolean(expandedIds[item.id]);
                const dateRange = `${item.startDate} — ${
                  item.isCurrent ? "PRESENT" : item.endDate || ""
                }`;
                const hasMore =
                  Boolean(item.detailedDescription && item.detailedDescription !== item.shortDescription) ||
                  Boolean(item.achievements && item.achievements.length > 0);

                // Resolve linked Skills & Technologies IDs against the Central Skills System
                const resolvedSkills = (item.skills || []).map((idOrName) => {
                  const found = skillMap.get(idOrName);
                  return found
                    ? { id: found.id, title: found.title, icon: found.icon }
                    : { id: idOrName, title: idOrName, icon: undefined };
                });

                const resolvedTechs = (item.technologies || []).map((idOrName) => {
                  const found = skillMap.get(idOrName);
                  return found
                    ? { id: found.id, title: found.title, icon: found.icon }
                    : { id: idOrName, title: idOrName, icon: undefined };
                });

                const relatedProject = item.relatedProjectId
                  ? projectMap.get(item.relatedProjectId)
                  : undefined;
                const relatedCert = item.relatedCertificationId
                  ? certMap.get(item.relatedCertificationId)
                  : undefined;

                const hoverShadow =
                  idx % 3 === 0
                    ? "hover:shadow-[9px_9px_0px_#2457FF]"
                    : idx % 3 === 1
                    ? "hover:shadow-[9px_9px_0px_#FF3535]"
                    : "hover:shadow-[9px_9px_0px_#FFD83D]";

                return (
                  <div key={item.id} className="relative">
                    {/* Timeline Node Dot */}
                    <motion.div
                      initial={reducedMotion ? false : { scale: 0 }}
                      whileInView={reducedMotion ? undefined : { scale: 1 }}
                      viewport={POP_VIEWPORT}
                      transition={{ duration: 0.4, delay: idx * 0.1, ease: POP_EASE.editorial }}
                      className="absolute -left-7 sm:-left-12 md:-left-16 top-5 sm:top-6 flex h-6 w-6 sm:h-9 sm:w-9 items-center justify-center rounded-full border-2 border-[#101010] text-[9px] sm:text-xs font-black pop-shadow-sm"
                      style={{
                        backgroundColor: item.isCurrent ? "#FF3535" : accent,
                        color: item.isCurrent ? "#FFFFFF" : getPopAccentText(accent),
                      }}
                    >
                      {item.isCurrent ? (
                        <span className="h-2.5 w-2.5 rounded-full bg-[#FFD83D] pop-pulse-scale" />
                      ) : (
                        `0${idx + 1}`
                      )}
                    </motion.div>

                    <PopTiltCard reducedMotion={reducedMotion}>
                      <motion.article
                        initial={reducedMotion ? false : { opacity: 0, x: -24, y: 12 }}
                        whileInView={reducedMotion ? undefined : { opacity: 1, x: 0, y: 0 }}
                        viewport={POP_VIEWPORT}
                        transition={{
                          duration: 0.58,
                          delay: idx * 0.08,
                          ease: POP_EASE.editorial,
                        }}
                        className={`group border-[1.5px] sm:border-2 border-[#101010] bg-[#FFFFFF] p-3 sm:p-7 md:p-8 pop-shadow-sm transition-shadow duration-300 ${hoverShadow}`}
                      >
                        {/* Card Top Meta Row */}
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-2.5 sm:gap-4 pb-2.5 sm:pb-5 border-b border-[#101010]/15 sm:border-b-2">
                          <div className="flex items-start gap-2.5 sm:gap-4">
                            {/* Company Logo or Monogram Box */}
                            <div
                              className="flex h-9 w-9 sm:h-14 sm:w-14 shrink-0 items-center justify-center overflow-hidden border-[1.5px] sm:border-2 border-[#101010] bg-[#F3F3F3] p-1"
                              style={{ boxShadow: `3px 3px 0px ${accent}` }}
                            >
                              {item.companyLogo ? (
                                // eslint-disable-next-line @next/next/no-img-element
                                <img
                                  src={item.companyLogo}
                                  alt={item.companyName}
                                  className="h-full w-full object-contain"
                                />
                              ) : (
                                <Building2 className="h-4 w-4 sm:h-6 sm:w-6 text-[#101010]" />
                              )}
                            </div>

                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                                <h3 className="text-sm sm:text-2xl md:text-3xl font-bold uppercase leading-tight tracking-[-0.02em] text-[#101010] group-hover:text-[#2457FF] transition-colors break-words">
                                  {item.role}
                                </h3>
                                {item.isCurrent && (
                                  <span className="inline-flex items-center gap-1 border border-[#101010] sm:border-2 bg-[#FFD83D] px-1.5 sm:px-2.5 py-0.5 text-[8px] sm:text-[9px] font-black uppercase tracking-[0.16em] sm:tracking-[0.2em] text-[#101010]">
                                    <span className="h-1.5 w-1.5 rounded-full bg-[#FF3535] pop-pulse-scale" />
                                    Current
                                  </span>
                                )}
                              </div>

                              <p className="mt-0.5 sm:mt-1 text-[10px] sm:text-sm font-black uppercase tracking-[0.1em] sm:tracking-[0.14em] text-[#2457FF]">
                                {item.companyName}
                                {item.employmentType ? ` · ${item.employmentType}` : ""}
                                {item.workMode ? ` · ${item.workMode}` : ""}
                              </p>
                            </div>
                          </div>

                          {/* Date & Location Cluster */}
                          <div className="flex flex-wrap items-center md:flex-col md:items-end gap-1.5 sm:gap-2 shrink-0">
                            <span
                              className="inline-flex items-center gap-1 border border-[#101010] sm:border-2 px-2 py-0.5 sm:px-3 sm:py-1 text-[8.5px] sm:text-[10px] font-black uppercase tracking-[0.12em] sm:tracking-[0.16em]"
                              style={{
                                backgroundColor: accent,
                                color: getPopAccentText(accent),
                              }}
                            >
                              <Calendar className="h-2.5 w-2.5 sm:h-3 sm:w-3 shrink-0" />
                              {dateRange}
                            </span>
                            {item.location && (
                              <span className="inline-flex items-center gap-1 text-[10px] sm:text-xs font-bold text-[#101010]/65">
                                <MapPin className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-[#FF3535]" />
                                {item.location}
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Short Description */}
                        {item.shortDescription && (
                          <p className="mt-2.5 sm:mt-5 max-w-4xl text-[11px] sm:text-base font-medium leading-snug sm:leading-relaxed text-[#101010]/80 line-clamp-3 sm:line-clamp-none">
                            {item.shortDescription}
                          </p>
                        )}

                        {/* Expandable Details & Achievements */}
                        <AnimatePresence initial={false}>
                          {isExpanded && hasMore && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.35, ease: POP_EASE.editorial }}
                              className="overflow-hidden"
                            >
                              <div className="mt-5 space-y-4 border-l-4 border-[#2457FF] bg-[#F3F3F3] p-4 sm:p-5">
                                {item.detailedDescription &&
                                  item.detailedDescription !== item.shortDescription && (
                                    <p className="text-sm leading-relaxed text-[#101010]/80">
                                      {item.detailedDescription}
                                    </p>
                                  )}

                                {item.achievements && item.achievements.length > 0 && (
                                  <div>
                                    <p className="mb-2 text-[10px] font-black uppercase tracking-[0.2em] text-[#101010]/60">
                                      Key Achievements
                                    </p>
                                    <ul className="space-y-1.5">
                                      {item.achievements.map((ach, aIdx) => (
                                        <li
                                          key={aIdx}
                                          className="flex items-start gap-2.5 text-sm font-medium text-[#101010]"
                                        >
                                          <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#FF3535]" />
                                          <span>{ach}</span>
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                )}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>

                        {/* Connected Skills Gained (Resolved from Central Skills System) */}
                        {resolvedSkills.length > 0 && (
                          <div className="mt-3 sm:mt-5">
                            <p className="mb-1.5 sm:mb-2 text-[8.5px] sm:text-[10px] font-black uppercase tracking-[0.16em] sm:tracking-[0.2em] text-[#101010]/55">
                              Skills Gained
                            </p>
                            <div className="flex flex-wrap gap-1.5 sm:gap-2">
                              {resolvedSkills.map((sk) => (
                                <Link
                                  key={`skill-${sk.id}`}
                                  href="/skills"
                                  className="inline-flex items-center gap-1 sm:gap-2 border border-[#101010] sm:border-2 bg-[#FFD83D]/30 px-1.5 py-0.5 sm:px-2.5 sm:py-1.5 text-[9px] sm:text-[11px] font-bold uppercase tracking-[0.06em] sm:tracking-[0.1em] text-[#101010] hover:bg-[#FFD83D] transition-colors"
                                >
                                  {sk.icon && (
                                    <SkillIcon icon={sk.icon} title={sk.title} className="h-4 w-4 shrink-0" />
                                  )}
                                  <span>{sk.title}</span>
                                </Link>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Connected Technologies Used */}
                        {resolvedTechs.length > 0 && (
                          <div className="mt-4">
                            <p className="mb-2 text-[10px] font-black uppercase tracking-[0.2em] text-[#101010]/55">
                              Technologies Used
                            </p>
                            <div className="flex flex-wrap gap-1.5">
                              {resolvedTechs.map((tech) => (
                                <span
                                  key={`tech-${tech.id}`}
                                  className="inline-flex items-center gap-1.5 border border-[#101010] bg-[#F3F3F3] px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.14em]"
                                >
                                  {tech.icon && (
                                    <SkillIcon icon={tech.icon} title={tech.title} className="h-3.5 w-3.5 shrink-0" />
                                  )}
                                  <span>{tech.title}</span>
                                </span>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Card Footer Actions (Details, Linked Project, Linked Certification, Company) */}
                        {(hasMore || item.companyUrl || item.relatedProjectId || item.relatedCertificationId) && (
                          <div className="mt-3.5 sm:mt-6 pt-2.5 sm:pt-4 border-t border-[#101010]/15 sm:border-t-2 flex flex-col sm:flex-row sm:flex-wrap sm:items-center sm:justify-between gap-1.5 sm:gap-3">
                            {hasMore && (
                              <div className="w-full sm:w-auto">
                                <button
                                  type="button"
                                  onClick={() => toggleExpand(item.id)}
                                  className="inline-flex w-full sm:w-auto min-h-[34px] sm:min-h-0 items-center justify-center gap-1 border-[1.5px] sm:border-2 border-[#101010] bg-[#F3F3F3] px-2.5 sm:px-3.5 py-1.5 sm:py-2 text-[9px] sm:text-[10px] font-black uppercase tracking-[0.12em] sm:tracking-[0.16em] hover:bg-[#FFD83D] transition-colors cursor-pointer"
                                >
                                  {isExpanded ? (
                                    <>
                                      Hide <ChevronUp className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                                    </>
                                  ) : (
                                    <>
                                      Details <ChevronDown className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                                    </>
                                  )}
                                </button>
                              </div>
                            )}

                            <div className="grid grid-cols-2 sm:flex sm:flex-wrap sm:items-center gap-1.5 sm:gap-2 w-full sm:w-auto">
                              {item.relatedCertificationId && (
                                <Link
                                  href={`/certifications/${item.relatedCertificationId}`}
                                  className="inline-flex min-h-[34px] sm:min-h-0 items-center justify-center gap-1 border-[1.5px] sm:border-2 border-[#101010] bg-[#FF3535] px-2.5 sm:px-3.5 py-1.5 sm:py-2 text-[9px] sm:text-[10px] font-black uppercase tracking-[0.1em] sm:tracking-[0.14em] text-[#FFFFFF] hover:bg-[#101010] transition-colors"
                                >
                                  <Award className="h-3 w-3 sm:h-3.5 sm:w-3.5 shrink-0" />
                                  <span className="truncate">{relatedCert ? relatedCert.title : "Certificate"}</span>
                                </Link>
                              )}
                              {item.relatedProjectId && (
                                <Link
                                  href={`/projects/${item.relatedProjectId}`}
                                  className="inline-flex min-h-[34px] sm:min-h-0 items-center justify-center gap-1 border-[1.5px] sm:border-2 border-[#101010] bg-[#101010] px-2.5 sm:px-3.5 py-1.5 sm:py-2 text-[9px] sm:text-[10px] font-black uppercase tracking-[0.1em] sm:tracking-[0.14em] text-[#FFFFFF] hover:bg-[#2457FF] transition-colors"
                                >
                                  <span className="truncate">{relatedProject ? relatedProject.title : "Project"}</span>
                                  <ArrowRight className="h-3 w-3 sm:h-3.5 sm:w-3.5 shrink-0" />
                                </Link>
                              )}
                              {item.companyUrl && (
                                <a
                                  href={item.companyUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex min-h-[34px] sm:min-h-0 items-center justify-center gap-1 border-[1.5px] sm:border-2 border-[#101010] bg-[#FFFFFF] px-2.5 sm:px-3.5 py-1.5 sm:py-2 text-[9px] sm:text-[10px] font-black uppercase tracking-[0.12em] sm:tracking-[0.16em] hover:bg-[#FFD83D] transition-colors"
                                >
                                  Company <ArrowUpRight className="h-3 w-3 sm:h-3.5 sm:w-3.5 shrink-0" />
                                </a>
                              )}
                            </div>
                          </div>
                        )}
                      </motion.article>
                    </PopTiltCard>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
