"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Code2, Eye, Star } from "lucide-react";
import { useMemo, useState } from "react";
import Image from "next/image";
import type { Project } from "@/app/lib/types";
import { useMotionPreferences } from "../components/MotionProvider";
import { BackButton } from "../components/NavigationContext";
import { usePortfolioContent } from "../components/PortfolioContentProvider";
import { getActiveThemeMode } from "@/app/lib/themeResolver";
import { getPopAccent, getPopAccentText } from "../components/theme3/popArtTokens";
import { PopTypewriterText } from "../components/theme3/motion/motionPrimitives";
import "@/app/components/theme3/theme3.css";

interface AllProjectsClientProps {
  initialProjects: Project[];
}

export default function AllProjectsClient({ initialProjects }: AllProjectsClientProps) {
  const { reducedMotion } = useMotionPreferences();
  const { content } = usePortfolioContent();
  const isPopArt = getActiveThemeMode(content?.themeConfig) === "popart";
  const [projects] = useState<Project[]>(initialProjects);
  const [filter, setFilter] = useState("All");

  const filterOptions = useMemo(() => {
    const categories = Array.from(new Set(projects.map((project) => project.category).filter(Boolean)));
    return ["All", "Featured", ...categories];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (filter === "All") return projects;
    if (filter === "Featured") return projects.filter((project) => project.featured);
    return projects.filter((project) => project.category === filter);
  }, [projects, filter]);

  if (isPopArt) {
    return (
      <section className="popart-root min-h-screen px-4 pb-24 pt-12 sm:px-6 sm:pt-16 lg:px-12 border-b-2 border-[#101010]">
        <div className="mx-auto max-w-[1600px]">
          <BackButton
            fallback="/"
            className="mb-8 inline-flex items-center gap-2 border-2 border-[#101010] bg-[#FFFFFF] px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-[#101010] pop-shadow-sm hover:bg-[#FFD83D] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </BackButton>

          <div className="mb-10 border-b-2 border-[#101010] pb-8">
            <span className="inline-block border-2 border-[#101010] bg-[#2457FF] px-3 py-1 text-[10px] font-black uppercase tracking-[0.22em] text-[#FFFFFF] mb-4">
              ARCHIVE / {projects.length} WORKS
            </span>
            <h1 className="font-bold uppercase leading-[0.9] tracking-[-0.035em] text-[#101010] text-[clamp(2.8rem,7vw,6.2rem)]">
              <span>ALL </span>
              <span className="text-[#FF3535]">
                <PopTypewriterText text="PROJECTS" cursorColor="#2457FF" speedMs={65} reducedMotion={reducedMotion} immediate />
              </span>
            </h1>
            <p className="mt-4 max-w-2xl text-sm sm:text-base font-medium leading-relaxed text-[#101010]/75">
              Complete archive of shipped AI systems, full-stack applications, and creative engineering case studies.
            </p>
          </div>

          <div className="mb-12 flex flex-wrap gap-2.5">
            {filterOptions.map((item) => {
              const active = filter === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setFilter(item)}
                  className={`border-2 border-[#101010] px-4 py-2 text-xs font-black uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                    active
                      ? "bg-[#101010] text-[#FFFFFF] pop-shadow-yellow"
                      : "bg-[#FFFFFF] text-[#101010] hover:bg-[#FFD83D]"
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>

          {filteredProjects.length === 0 ? (
            <div className="border-2 border-[#101010] bg-[#F3F3F3] p-12 text-center text-sm font-black uppercase tracking-[0.2em]">
              No projects found for this filter.
            </div>
          ) : (
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProjects.map((project, index) => {
                const accent = getPopAccent(index);
                return (
                  <motion.article
                    key={project.id || index}
                    initial={reducedMotion ? false : { opacity: 0, y: 24 }}
                    animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
                    transition={reducedMotion ? undefined : { duration: 0.45, delay: Math.min(index * 0.04, 0.3) }}
                    className="group flex h-full flex-col border-2 border-[#101010] bg-[#FFFFFF] pop-shadow-sm hover:shadow-[8px_8px_0px_#2457FF] transition-shadow"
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
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div
                          className="flex h-full w-full items-center justify-center font-black text-4xl uppercase"
                          style={{ backgroundColor: accent, color: getPopAccentText(accent) }}
                        >
                          {project.title.slice(0, 2)}
                        </div>
                      )}
                      <div className="absolute top-3 left-3 flex items-center gap-2">
                        {project.featured && (
                          <span className="inline-flex items-center gap-1 border-2 border-[#101010] bg-[#FFD83D] px-2.5 py-0.5 text-[10px] font-black uppercase tracking-[0.16em] text-[#101010]">
                            <Star className="h-3 w-3" />
                            Featured
                          </span>
                        )}
                      </div>
                      <span className="absolute top-3 right-3 border-2 border-[#101010] bg-[#FFFFFF] px-2.5 py-0.5 text-[10px] font-black uppercase tracking-[0.16em] text-[#101010]">
                        {project.category || "Project"}
                      </span>
                    </Link>

                    <div className="flex flex-1 flex-col p-6">
                      <Link href={`/projects/${project.id}`}>
                        <h3 className="text-xl font-black uppercase leading-tight tracking-[-0.02em] text-[#101010] group-hover:text-[#2457FF] transition-colors">
                          {project.title}
                        </h3>
                      </Link>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#101010]/75 line-clamp-3">
                        {project.description}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {Array.isArray(project.tech) &&
                          project.tech.slice(0, 4).map((tech) => (
                            <span
                              key={tech}
                              className="border border-[#101010] bg-[#F3F3F3] px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-[0.12em]"
                            >
                              {tech}
                            </span>
                          ))}
                      </div>

                      <div className="mt-auto pt-5 flex items-center justify-between border-t-2 border-[#101010] mt-6">
                        <Link
                          href={`/projects/${project.id}`}
                          className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-[0.16em] hover:text-[#FF3535] transition-colors"
                        >
                          Case Study <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                        <div className="flex items-center gap-2">
                          {project.github && (
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label="Source code"
                              className="flex h-8 w-8 items-center justify-center border-2 border-[#101010] bg-[#F3F3F3] hover:bg-[#101010] hover:text-[#FFFFFF] transition-colors"
                            >
                              <Code2 className="h-3.5 w-3.5" />
                            </a>
                          )}
                          {project.demo && (
                            <a
                              href={project.demo}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex h-8 items-center gap-1 border-2 border-[#101010] bg-[#101010] px-2.5 text-[10px] font-black uppercase tracking-[0.14em] text-[#FFFFFF] hover:bg-[#2457FF] transition-colors"
                            >
                              Live <ArrowUpRight className="h-3 w-3" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          )}

          <div className="mt-20 border-2 border-[#101010] bg-[#FFD83D] p-8 sm:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6 pop-shadow-md">
            <div>
              <h2 className="text-2xl sm:text-4xl font-black uppercase tracking-[-0.03em] text-[#101010]">
                Interested in Collaboration?
              </h2>
              <p className="mt-2 text-sm sm:text-base font-medium text-[#101010]/80 max-w-xl">
                Open to discussing ambitious AI products, web engineering, and creative collaborations.
              </p>
            </div>
            <Link
              href="/#contact"
              className="inline-flex w-fit items-center gap-2 border-2 border-[#101010] bg-[#101010] px-7 py-3.5 text-xs font-black uppercase tracking-[0.2em] text-[#FFFFFF] hover:bg-[#2457FF] transition-colors shrink-0"
            >
              Get In Touch <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section-surface relative min-h-screen px-4 pb-20 pt-24 sm:px-6 sm:pt-28 md:pt-32 lg:px-10">
      <div className="absolute top-0 right-0 h-1 w-full bg-gradient-to-l from-[#8d6b4e] via-[#eadbbf] to-[#c4a884]"></div>
      <div className="mx-auto max-w-[1600px]">
        {/* Header */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 50 }}
          animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
          transition={reducedMotion ? undefined : { duration: 0.8 }}
          className="mb-12 sm:mb-16"
        >
          <BackButton
            fallback="/"
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#7a5f47]/12 bg-white px-4 py-2 text-sm font-semibold text-[#5f4a38] transition hover:border-[#8d6b4e]/30 hover:text-[#8d6b4e] sm:mb-8"
          >
            <ArrowLeft className="h-5 w-5" />
            Back
          </BackButton>

          <div className="mb-10 text-center sm:mb-12">
            <h1 className="mb-4 bg-gradient-to-r from-[#7a5f47] via-[#b6926d] to-[#9b7a5b] bg-clip-text text-4xl font-black text-transparent sm:text-5xl md:mb-6 md:text-6xl">
              All Projects
            </h1>
            <p className="mx-auto max-w-2xl text-sm leading-relaxed text-[#6a5846] sm:text-base md:text-xl">
              Explore my complete portfolio of innovative projects spanning AI, technology, content creation, and entrepreneurship
            </p>
            <div className="mx-auto mt-5 h-1 w-20 bg-gradient-to-r from-[#8d6b4e] to-[#c4a884] sm:mt-6 sm:w-24"></div>
          </div>

          {/* Filter Buttons */}
          <div className="mb-12 flex flex-wrap justify-center gap-2 sm:gap-3">
            {filterOptions.map((item) => (
              <motion.button
                key={item}
                whileHover={reducedMotion ? undefined : { scale: 1.05 }}
                whileTap={reducedMotion ? undefined : { scale: 0.95 }}
                onClick={() => setFilter(item)}
                className={`rounded-full px-3 py-2 text-sm font-semibold transition-all sm:px-4 ${
                  filter === item
                    ? "bg-[#8d6b4e] text-[#fffaf3] shadow-md"
                    : "border border-[#7a5f47]/12 bg-white text-[#6a5846] hover:border-[#8d6b4e]/30"
                }`}
              >
                {item}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Projects Grid */}
        {filteredProjects.length === 0 ? (
          <div className="rounded-2xl border border-[#7a5f47]/12 bg-white p-10 text-center text-[#6a5846] shadow-sm">
            No projects found for this filter.
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 sm:gap-8">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id || index}
                initial={reducedMotion ? false : { opacity: 0, y: 50 }}
                whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
                transition={reducedMotion ? undefined : { duration: 0.8, delay: index * 0.1 }}
                whileHover={reducedMotion ? undefined : { y: -10 }}
                className="flex h-full"
              >
                <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#7a5f47]/12 bg-white shadow-lg transition-all duration-300 hover:shadow-2xl sm:rounded-3xl">
                  {/* Project Image */}
                  <div className="relative h-44 overflow-hidden bg-gradient-to-br from-[#f7efe4] to-[#eadbbf] sm:h-48">
                    {project.image ? (
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover"
                      />
                    ) : null}
                    <div className="absolute inset-0 bg-gradient-to-br from-[#c4a884]/16 to-[#8d6b4e]/16"></div>
                    <div className="absolute top-4 left-4">
                      {project.featured && (
                        <span className="flex items-center rounded-full bg-[#c4a884] px-3 py-1 text-xs font-bold text-[#fffaf3]">
                          <Star className="mr-1 h-3 w-3" />
                          Featured
                        </span>
                      )}
                    </div>
                    <div className="absolute top-4 right-4">
                      <span className="rounded-full bg-white/85 px-3 py-1 text-xs font-medium text-[#5f4a38]">
                        {project.category || "Project"}
                      </span>
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center bg-white/0 opacity-0 transition-colors duration-300 group-hover:bg-white/20 group-hover:opacity-100">
                      <Eye className="h-8 w-8 text-[#2f241b]" />
                    </div>
                  </div>

                  {/* Project Content */}
                  <div className="flex h-full flex-col p-5 sm:p-6">
                    <Link href={`/projects/${project.id}`}>
                      <h3 className="mb-2 cursor-pointer text-lg font-bold text-[#2f241b] transition-colors group-hover:text-[#8d6b4e] sm:text-xl">
                        {project.title}
                      </h3>
                    </Link>
                    <p className="mb-4 text-sm leading-relaxed text-[#6a5846]">
                      {project.description}
                    </p>

                    <div className="mb-6 flex flex-wrap gap-2">
                      {Array.isArray(project.tech) && project.tech.slice(0, 2).map((tech) => (
                        <span key={tech} className="rounded-full bg-[#fbf7f0] px-2 py-1 text-xs text-[#6a5846]">
                          {tech}
                        </span>
                      ))}
                      {Array.isArray(project.tech) && project.tech.length > 2 && (
                        <span className="rounded-full bg-[#fbf7f0] px-2 py-1 text-xs text-[#6a5846]">
                          +{project.tech.length - 2} more
                        </span>
                      )}
                    </div>

                    <div className="mt-auto flex">
                      <motion.div
                        whileHover={reducedMotion ? undefined : { scale: 1.05 }}
                        whileTap={reducedMotion ? undefined : { scale: 0.95 }}
                      >
                        <Link
                          href={`/projects/${project.id}`}
                          className="inline-flex items-center rounded-full border border-[#7a5f47]/12 bg-white px-4 py-2 text-sm font-semibold text-[#5f4a38] transition-colors hover:bg-[#f7efe4] hover:text-[#8d6b4e]"
                        >
                          Details
                        </Link>
                      </motion.div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* CTA Section */}
        <motion.section
          initial={reducedMotion ? false : { opacity: 0, y: 50 }}
          whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
          transition={reducedMotion ? undefined : { duration: 0.8 }}
          className="mt-16 border-t border-[#7a5f47]/10 pt-16 text-center sm:mt-20 sm:pt-20"
        >
          <h2 className="mb-4 text-2xl font-black text-[#2f241b] sm:mb-6 sm:text-3xl">Interested in Collaboration?</h2>
          <p className="mx-auto mb-8 max-w-2xl text-base text-[#6a5846] sm:text-xl">
            I&apos;m always open to discussing new opportunities and innovative projects. Let&apos;s create something amazing together!
          </p>
          <motion.a
            whileHover={reducedMotion ? undefined : { scale: 1.05 }}
            whileTap={reducedMotion ? undefined : { scale: 0.95 }}
            href="/#contact"
            className="inline-block rounded-full bg-[#8d6b4e] px-7 py-3 text-sm font-semibold text-[#fffaf3] shadow-lg transition-all duration-300 hover:shadow-xl sm:px-8 sm:py-4 sm:text-base"
          >
            Get In Touch
          </motion.a>
        </motion.section>
      </div>
    </section>
  );
}
