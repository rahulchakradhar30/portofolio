"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Code2,
  Expand,
  GitBranch,
  Play,
  Sparkles,
  Star,
  UserCheck,
} from "lucide-react";
import type { Project } from "@/app/lib/types";
import ImageLightbox from "@/app/components/ImageLightbox";
import { getYouTubeEmbedUrl } from "@/app/lib/youtube";
import { BackButton } from "@/app/components/NavigationContext";
import { usePortfolioContent } from "@/app/components/PortfolioContentProvider";
import { getActiveThemeMode } from "@/app/lib/themeResolver";
import { sanitizeRichHtml, stripRichHtml } from "@/app/lib/sanitizeRichHtml";
import { getPopAccent, getPopAccentText } from "@/app/components/theme3/popArtTokens";

interface ProjectDetailClientProps {
  project: Project;
  nextProject?: Project | null;
}

const EASE = [0.16, 1, 0.3, 1] as const;

export default function ProjectDetailClient({
  project,
  nextProject = null,
}: ProjectDetailClientProps) {
  const { content } = usePortfolioContent();
  const isTheme3 = getActiveThemeMode(content?.themeConfig) === "popart";
  const defaultTab = project.showDetails || project.longDescription ? "details" : "code";
  const [activeTab, setActiveTab] = useState<"details" | "code">(defaultTab);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxImages, setLightboxImages] = useState<string[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const safeLongHtml = useMemo(
    () => (isTheme3 ? sanitizeRichHtml(project.longDescription || "") : ""),
    [isTheme3, project.longDescription]
  );
  const plainLongText = useMemo(
    () => stripRichHtml(project.longDescription || ""),
    [project.longDescription]
  );

  const openLightbox = (images: string[], index: number) => {
    setLightboxImages(images.filter(Boolean));
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  const youtubeEmbedUrl = project.youtubeUrl ? getYouTubeEmbedUrl(project.youtubeUrl) : null;
  const extraYouTubeEmbedUrls = (project.youtubeLinks || [])
    .map((link) => getYouTubeEmbedUrl(link))
    .filter((embedUrl): embedUrl is string => Boolean(embedUrl));

  const specRows = [
    project.category ? { label: "Category", value: project.category } : null,
    project.role ? { label: "Role", value: project.role, icon: UserCheck } : null,
    project.timeline ? { label: "Timeline", value: project.timeline, icon: Calendar } : null,
    project.status ? { label: "Status", value: project.status, highlight: true } : null,
  ].filter(Boolean) as {
    label: string;
    value: string;
    icon?: typeof Calendar;
    highlight?: boolean;
  }[];

  const hasChallengeOrSolution = Boolean(project.problem?.trim() || project.solution?.trim());
  const highlights = Array.isArray(project.highlights)
    ? project.highlights.filter((h) => Boolean(h?.trim()))
    : [];
  const metrics = Array.isArray(project.metrics)
    ? project.metrics.filter((m) => m && (m.value?.trim() || m.label?.trim()))
    : [];

  const hasDetailsTab = Boolean(project.showDetails || project.longDescription?.trim());
  const hasCodeTab = Boolean(project.showCode || project.codeUrl?.trim());

  return (
    <div className="min-h-screen bg-transparent pb-24 pt-10 sm:pt-14 md:pt-20 overflow-x-clip">
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-12">
        {/* Top Navigation Strip */}
        <div className="mb-8 sm:mb-10 flex flex-wrap items-center justify-between gap-3 border-b-2 border-[#101010] pb-4">
          <BackButton
            fallback="/projects"
            className="group inline-flex items-center gap-2 border-2 border-[#101010] bg-[#FFFFFF] px-4 py-2 text-[11px] font-black uppercase tracking-[0.18em] text-[#101010] shadow-[3px_3px_0px_#101010] hover:bg-[#FFD83D] transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            Back to Projects
          </BackButton>

          <div className="flex flex-wrap items-center gap-2">
            {project.featured && (
              <span className="inline-flex items-center gap-1 border-2 border-[#101010] bg-[#FFD83D] px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.16em] text-[#101010]">
                <Star className="h-3 w-3 fill-[#101010]" />
                Featured Case Study
              </span>
            )}
            {project.category && (
              <span className="border-2 border-[#101010] bg-[#2457FF] px-3 py-1 text-[10px] font-black uppercase tracking-[0.18em] text-[#FFFFFF]">
                {project.category}
              </span>
            )}
          </div>
        </div>

        {/* ─── EDITORIAL HERO ─── */}
        <section className="mb-14 sm:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="mb-6 sm:mb-10"
          >
            <h1 className="font-bold uppercase leading-[0.9] tracking-[-0.035em] text-[#101010] text-[clamp(2rem,8.2vw,5.6rem)] break-words">
              {project.title}
            </h1>
            <p className="mt-4 sm:mt-6 max-w-3xl border-l-4 border-[#FF3535] pl-4 sm:pl-6 text-sm sm:text-lg md:text-xl font-medium leading-relaxed text-[#101010]/80">
              {project.description}
            </p>
          </motion.div>

          {/* Action CTA Row + Spec Sheet Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            {/* Hero Cover Image Frame (8 cols) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: EASE }}
              className="lg:col-span-8"
            >
              <div className="border-2 sm:border-[3px] border-[#101010] bg-[#FFFFFF] shadow-[7px_7px_0px_#2457FF]">
                {project.image ? (
                  <button
                    type="button"
                    onClick={() => openLightbox([project.image], 0)}
                    className="group relative block aspect-[16/10] w-full overflow-hidden bg-[#F3F3F3] cursor-zoom-in"
                    title="Click to expand full image"
                  >
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 66vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 border-2 border-[#101010] bg-[#FFFFFF]/95 px-2.5 py-1 text-[9px] font-black uppercase tracking-[0.16em] text-[#101010] opacity-0 group-hover:opacity-100 transition-opacity">
                      <Expand className="h-3 w-3" />
                      Expand
                    </span>
                  </button>
                ) : (
                  <div className="flex aspect-[16/10] w-full items-center justify-center bg-[#2457FF] p-8 text-[#FFFFFF]">
                    <span className="text-4xl sm:text-6xl font-black uppercase tracking-tighter">
                      {project.category || "CASE STUDY"}
                    </span>
                  </div>
                )}
                <div className="flex items-center justify-between border-t-2 border-[#101010] bg-[#FFFFFF] px-4 py-2 text-[9px] sm:text-[10px] font-black uppercase tracking-[0.18em]">
                  <span>FIG. 01 — PRIMARY PREVIEW</span>
                  <span className="text-[#2457FF]">{project.image ? "CLICK TO ZOOM" : "NO MEDIA"}</span>
                </div>
              </div>
            </motion.div>

            {/* Right Editorial Dossier Spec Sheet + Actions (4 cols) */}
            <motion.aside
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16, ease: EASE }}
              className="lg:col-span-4 flex flex-col gap-5"
            >
              <div className="border-2 border-[#101010] bg-[#FFFFFF] shadow-[6px_6px_0px_#101010]">
                <div className="flex items-center justify-between border-b-2 border-[#101010] bg-[#101010] px-4 py-2.5 text-[#FFFFFF]">
                  <span className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em]">
                    <span className="h-2 w-2 rounded-full bg-[#FF3535]" />
                    CASE / SPEC
                  </span>
                  <span className="font-mono text-[10px] font-bold text-[#FFD83D]">
                    BRIEF
                  </span>
                </div>

                {specRows.length > 0 && (
                  <div className="divide-y-2 divide-[#101010]/15">
                    {specRows.map((row) => (
                      <div
                        key={row.label}
                        className="flex items-start justify-between gap-3 px-4 py-3 text-xs"
                      >
                        <span className="font-black uppercase tracking-[0.16em] text-[#101010]/55 shrink-0">
                          {row.label}
                        </span>
                        <span
                          className={`text-right font-bold ${
                            row.highlight
                              ? "border border-[#101010] bg-[#FFD83D] px-2 py-0.5 text-[10px] uppercase tracking-[0.12em] text-[#101010]"
                              : "text-[#101010]"
                          }`}
                        >
                          {row.value}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex flex-col gap-2.5 border-t-2 border-[#101010] bg-[#F3F3F3] p-4">
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 border-2 border-[#101010] bg-[#101010] px-5 py-2.5 text-xs font-black uppercase tracking-[0.18em] text-[#FFFFFF] shadow-[3px_3px_0px_#FFD83D] hover:bg-[#2457FF] transition-colors"
                    >
                      Live Demo
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 border-2 border-[#101010] bg-[#FFFFFF] px-5 py-2.5 text-xs font-black uppercase tracking-[0.18em] text-[#101010] shadow-[3px_3px_0px_#101010] hover:bg-[#FFD83D] transition-colors"
                    >
                      <GitBranch className="h-4 w-4" />
                      Source Code
                    </a>
                  )}
                  {!project.demo && !project.github && (
                    <p className="text-center text-[10px] font-bold uppercase tracking-[0.16em] text-[#101010]/55 py-1">
                      Private / Internal Showcase
                    </p>
                  )}
                </div>
              </div>

              {/* Tech Stack Block */}
              {project.tech && project.tech.length > 0 && (
                <div className="border-2 border-[#101010] bg-[#FFFFFF] p-4 shadow-[5px_5px_0px_#FFD83D]">
                  <div className="mb-3 text-[10px] font-black uppercase tracking-[0.2em] text-[#101010]/60">
                    Stack / Technologies
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((tech, idx) => (
                      <span
                        key={`${tech}-${idx}`}
                        className="border-2 border-[#101010] bg-[#F3F3F3] px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.12em] text-[#101010]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </motion.aside>
          </div>
        </section>

        {/* ─── IMPACT METRICS KPI STRIP ─── */}
        {metrics.length > 0 && (
          <section className="mb-14 sm:mb-20">
            <div className="mb-4 flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.22em] text-[#101010]/60">
              <Sparkles className="h-3.5 w-3.5 text-[#FF3535]" />
              <span>Measured Impact</span>
            </div>
            <div
              className={`grid gap-3 sm:gap-5 ${
                metrics.length === 1
                  ? "grid-cols-1 sm:max-w-sm"
                  : metrics.length === 2
                  ? "grid-cols-2"
                  : metrics.length === 3
                  ? "grid-cols-2 sm:grid-cols-3"
                  : "grid-cols-2 lg:grid-cols-4"
              }`}
            >
              {metrics.map((m, idx) => {
                const accent = getPopAccent(idx);
                return (
                  <motion.div
                    key={`${m.label}-${idx}`}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE }}
                    className="border-2 border-[#101010] bg-[#FFFFFF] p-5 sm:p-6 shadow-[5px_5px_0px_#101010]"
                  >
                    <div
                      className="mb-3 h-2 w-10 border border-[#101010]"
                      style={{ backgroundColor: accent }}
                    />
                    <div className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#101010]">
                      {m.value}
                    </div>
                    <div className="mt-1 text-[10px] sm:text-xs font-black uppercase tracking-[0.16em] text-[#101010]/65">
                      {m.label}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </section>
        )}

        {/* ─── CHALLENGE / SOLUTION EDITORIAL SPREAD ─── */}
        {hasChallengeOrSolution && (
          <section className="mb-14 sm:mb-20 grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-8">
            {project.problem && (
              <motion.article
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, ease: EASE }}
                className="border-2 border-[#101010] bg-[#FFFFFF] p-6 sm:p-8 shadow-[6px_6px_0px_#FF3535]"
              >
                <div className="mb-4 flex items-center gap-2.5">
                  <span className="border-2 border-[#101010] bg-[#FF3535] px-2.5 py-0.5 text-[10px] font-black uppercase tracking-[0.16em] text-[#FFFFFF]">
                    01
                  </span>
                  <h2 className="text-lg sm:text-2xl font-bold uppercase tracking-[-0.02em] text-[#101010]">
                    The Challenge
                  </h2>
                </div>
                <p className="whitespace-pre-line text-sm sm:text-base leading-relaxed text-[#101010]/80">
                  {project.problem}
                </p>
              </motion.article>
            )}

            {project.solution && (
              <motion.article
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: 0.08, ease: EASE }}
                className="border-2 border-[#101010] bg-[#FFFFFF] p-6 sm:p-8 shadow-[6px_6px_0px_#2457FF]"
              >
                <div className="mb-4 flex items-center gap-2.5">
                  <span className="border-2 border-[#101010] bg-[#2457FF] px-2.5 py-0.5 text-[10px] font-black uppercase tracking-[0.16em] text-[#FFFFFF]">
                    02
                  </span>
                  <h2 className="text-lg sm:text-2xl font-bold uppercase tracking-[-0.02em] text-[#101010]">
                    The Solution
                  </h2>
                </div>
                <p className="whitespace-pre-line text-sm sm:text-base leading-relaxed text-[#101010]/80">
                  {project.solution}
                </p>
              </motion.article>
            )}
          </section>
        )}

        {/* ─── KEY HIGHLIGHTS ─── */}
        {highlights.length > 0 && (
          <section className="mb-14 sm:mb-20">
            <div className="mb-5 flex items-center gap-3 border-b-2 border-[#101010] pb-3">
              <span className="border-2 border-[#101010] bg-[#FFD83D] px-2.5 py-0.5 text-[10px] font-black uppercase tracking-[0.16em] text-[#101010]">
                Key Features
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold uppercase tracking-[-0.03em] text-[#101010]">
                Engineering Highlights
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {highlights.map((item, idx) => {
                const accent = getPopAccent(idx);
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.4, delay: (idx % 3) * 0.05, ease: EASE }}
                    className="flex items-start gap-3 border-2 border-[#101010] bg-[#FFFFFF] p-4 sm:p-5 shadow-[4px_4px_0px_#101010]"
                  >
                    <span
                      className="flex h-7 w-7 shrink-0 items-center justify-center border-2 border-[#101010] text-[10px] font-black"
                      style={{
                        backgroundColor: accent,
                        color: getPopAccentText(accent),
                      }}
                    >
                      {idx < 9 ? `0${idx + 1}` : idx + 1}
                    </span>
                    <p className="text-sm font-semibold leading-snug text-[#101010]">
                      {item}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </section>
        )}

        {/* ─── PRIMARY VIDEO SHOWCASE ─── */}
        {project.youtubeUrl && (
          <section className="mb-14 sm:mb-20">
            <div className="border-2 sm:border-[3px] border-[#101010] bg-[#FFFFFF] shadow-[7px_7px_0px_#FF3535]">
              <div className="flex items-center justify-between border-b-2 border-[#101010] bg-[#101010] px-5 py-3.5 text-[#FFFFFF]">
                <h2 className="flex items-center gap-2.5 text-sm sm:text-lg font-bold uppercase tracking-[0.06em]">
                  <Play className="h-4 w-4 fill-[#FFD83D] text-[#FFD83D]" />
                  {project.youtubeTitle || "Demo Video"}
                </h2>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FFD83D]">
                  HD PLAYBACK
                </span>
              </div>
              {youtubeEmbedUrl ? (
                <div className="aspect-video w-full bg-[#101010]">
                  <iframe
                    className="h-full w-full"
                    src={youtubeEmbedUrl}
                    title={project.youtubeTitle || "Project Video"}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  />
                </div>
              ) : (
                <div className="flex min-h-[240px] flex-col items-center justify-center gap-4 p-8 text-center">
                  <p className="max-w-md text-sm font-medium text-[#101010]/70">
                    This video URL cannot be embedded directly. Open it on YouTube below.
                  </p>
                  <a
                    href={project.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border-2 border-[#101010] bg-[#FF3535] px-5 py-2.5 text-xs font-black uppercase tracking-[0.16em] text-[#FFFFFF] hover:bg-[#101010] transition-colors"
                  >
                    Watch on YouTube
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              )}
            </div>
          </section>
        )}

        {/* ─── SCREENSHOT GALLERY ─── */}
        {project.galleryImages && project.galleryImages.length > 0 && (
          <section className="mb-14 sm:mb-20">
            <div className="mb-5 flex items-center justify-between border-b-2 border-[#101010] pb-3">
              <h2 className="text-2xl sm:text-3xl font-bold uppercase tracking-[-0.03em] text-[#101010]">
                Visual <span className="text-[#2457FF]">Gallery</span>
              </h2>
              <span className="border-2 border-[#101010] bg-[#F3F3F3] px-2.5 py-0.5 text-[10px] font-black uppercase tracking-[0.16em] text-[#101010]">
                {project.galleryImages.length} Shots
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {project.galleryImages.map((image, index) => (
                <button
                  key={`${image}-${index}`}
                  type="button"
                  onClick={() => openLightbox(project.galleryImages || [], index)}
                  className="group relative aspect-[16/10] w-full overflow-hidden border-2 border-[#101010] bg-[#F3F3F3] shadow-[5px_5px_0px_#101010] hover:shadow-[7px_7px_0px_#2457FF] transition-shadow cursor-zoom-in"
                  title="Click to open and zoom"
                >
                  <Image
                    src={image}
                    alt={`${project.title} gallery ${index + 1}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-2.5 left-2.5 border-2 border-[#101010] bg-[#FFD83D] px-2 py-0.5 text-[9px] font-black text-[#101010]">
                    {index < 9 ? `0${index + 1}` : index + 1}
                  </span>
                </button>
              ))}
            </div>
          </section>
        )}

        {/* ─── MORE VIDEOS ─── */}
        {extraYouTubeEmbedUrls.length > 0 && (
          <section className="mb-14 sm:mb-20">
            <h2 className="mb-5 border-b-2 border-[#101010] pb-3 text-2xl sm:text-3xl font-bold uppercase tracking-[-0.03em] text-[#101010]">
              More <span className="text-[#FF3535]">Videos</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {extraYouTubeEmbedUrls.map((embedUrl, index) => (
                <div
                  key={`${embedUrl}-${index}`}
                  className="aspect-video overflow-hidden border-2 border-[#101010] bg-[#101010] shadow-[5px_5px_0px_#101010]"
                >
                  <iframe
                    className="h-full w-full"
                    src={embedUrl}
                    title={`${project.title} extra video ${index + 1}`}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  />
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ─── DEEP-DIVE DETAILS & CODE TABS ─── */}
        {(hasDetailsTab || hasCodeTab) && (
          <section className="mb-14 sm:mb-20">
            <div className="border-2 border-[#101010] bg-[#FFFFFF] shadow-[7px_7px_0px_#101010]">
              <div className="flex border-b-2 border-[#101010] bg-[#F3F3F3]">
                {hasDetailsTab && (
                  <button
                    type="button"
                    onClick={() => setActiveTab("details")}
                    className={`relative flex-1 px-5 py-3.5 text-xs font-black uppercase tracking-[0.18em] transition-colors cursor-pointer ${
                      activeTab === "details"
                        ? "bg-[#FFD83D] text-[#101010]"
                        : "text-[#101010]/65 hover:text-[#101010]"
                    }`}
                  >
                    Case Study Notes
                  </button>
                )}
                {hasCodeTab && (
                  <button
                    type="button"
                    onClick={() => setActiveTab("code")}
                    className={`relative flex-1 border-l-2 border-[#101010] px-5 py-3.5 text-xs font-black uppercase tracking-[0.18em] transition-colors cursor-pointer ${
                      activeTab === "code"
                        ? "bg-[#2457FF] text-[#FFFFFF]"
                        : "text-[#101010]/65 hover:text-[#101010]"
                    }`}
                  >
                    Repository & Code
                  </button>
                )}
              </div>

              <div className="p-6 sm:p-8 md:p-10">
                <AnimatePresence mode="wait">
                  {activeTab === "details" && project.longDescription && (
                    <motion.div
                      key="details"
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -14 }}
                      transition={{ duration: 0.25 }}
                    >
                      {isTheme3 ? (
                        <div
                          className="pop-rich-content max-w-4xl text-sm sm:text-base md:text-lg leading-relaxed text-[#101010]/88"
                          dangerouslySetInnerHTML={{ __html: safeLongHtml }}
                        />
                      ) : (
                        <p className="whitespace-pre-line max-w-4xl text-sm sm:text-base md:text-lg leading-relaxed text-[#101010]/85">
                          {plainLongText}
                        </p>
                      )}
                    </motion.div>
                  )}

                  {activeTab === "code" && project.codeUrl && (
                    <motion.div
                      key="code"
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -14 }}
                      transition={{ duration: 0.25 }}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-5"
                    >
                      <p className="max-w-xl text-sm sm:text-base font-medium text-[#101010]/80">
                        Explore the complete implementation, architecture, and source files.
                      </p>
                      <a
                        href={project.codeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-fit items-center gap-2 border-2 border-[#101010] bg-[#101010] px-6 py-3.5 text-xs font-black uppercase tracking-[0.18em] text-[#FFFFFF] shadow-[4px_4px_0px_#2457FF] hover:bg-[#2457FF] transition-colors"
                      >
                        <Code2 className="h-4 w-4" />
                        {project.codeName || "View Source Code"}
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </section>
        )}

        {/* ─── NEXT CASE STUDY / CTA FOOTER ─── */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-5 border-t-2 border-[#101010] pt-10">
          {nextProject ? (
            <Link
              href={`/projects/${nextProject.id}`}
              className="group md:col-span-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-2 border-[#101010] bg-[#FFFFFF] p-6 sm:p-8 shadow-[6px_6px_0px_#2457FF] hover:bg-[#FFD83D] transition-colors"
            >
              <div>
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#101010]/60">
                  Next Case Study →
                </span>
                <h3 className="mt-1 text-2xl sm:text-3xl font-bold uppercase tracking-[-0.03em] text-[#101010]">
                  {nextProject.title}
                </h3>
              </div>
              <span className="flex h-12 w-12 shrink-0 items-center justify-center border-2 border-[#101010] bg-[#101010] text-[#FFFFFF] group-hover:translate-x-1 transition-transform">
                <ArrowRight className="h-5 w-5" />
              </span>
            </Link>
          ) : (
            <Link
              href="/projects"
              className="md:col-span-8 flex items-center justify-between border-2 border-[#101010] bg-[#FFFFFF] p-6 sm:p-8 shadow-[6px_6px_0px_#2457FF] hover:bg-[#FFD83D] transition-colors"
            >
              <span className="text-2xl font-bold uppercase tracking-[-0.03em] text-[#101010]">
                Browse All Projects
              </span>
              <ArrowRight className="h-5 w-5" />
            </Link>
          )}

          <Link
            href="/hire"
            className="md:col-span-4 flex flex-col justify-between border-2 border-[#101010] bg-[#101010] p-6 sm:p-8 text-[#FFFFFF] shadow-[6px_6px_0px_#FF3535] hover:bg-[#2457FF] transition-colors"
          >
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#FFD83D]">
              Build Something Similar?
            </span>
            <span className="mt-3 inline-flex items-center gap-2 text-xl font-bold uppercase tracking-[-0.02em]">
              Let&apos;s Talk
              <ArrowUpRight className="h-5 w-5" />
            </span>
          </Link>
        </section>

        {lightboxOpen && (
          <ImageLightbox
            images={lightboxImages}
            open={lightboxOpen}
            initialIndex={lightboxIndex}
            onClose={() => setLightboxOpen(false)}
          />
        )}
      </div>
    </div>
  );
}
