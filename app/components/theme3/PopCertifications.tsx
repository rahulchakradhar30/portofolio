"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Award, Star } from "lucide-react";
import type { Certification } from "@/app/lib/types";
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

interface PopCertificationsProps {
  sectionIndex?: string;
  reducedMotion?: boolean;
}

export default function PopCertifications({
  sectionIndex = "06",
  reducedMotion = false,
}: PopCertificationsProps) {
  const [certs, setCerts] = useState<Certification[]>([]);
  const [loading, setLoading] = useState(true);

  const { content } = usePortfolioContent();
  const siteCopy = getSiteCopy(content);

  const headingParts = (content?.siteCopy?.certificationsHeading?.trim() || "VERIFIED CREDENTIALS").split(/\s+/);
  const headingLead = headingParts.length > 1 ? headingParts.slice(0, -1).join(" ") : headingParts[0];
  const headingAccent = headingParts.length > 1 ? headingParts[headingParts.length - 1] : "";

  useEffect(() => {
    fetch("/api/admin/certifications")
      .then((res) => (res.ok ? res.json() : { certifications: [] }))
      .then((data) =>
        setCerts(Array.isArray(data.certifications) ? data.certifications : [])
      )
      .catch(() => setCerts([]))
      .finally(() => setLoading(false));
  }, []);

  // Show Admin-selected top 3 spotlight certifications on homepage (fallback to first 3 if none marked featured)
  const primaryCerts = useMemo(() => {
    const ordered = prioritizeFeatured(certs);
    const featured = ordered.filter((c) => Boolean(c.featured));
    return (featured.length > 0 ? featured : ordered).slice(0, 3);
  }, [certs]);

  const marqueeCerts = useMemo(() => {
    if (certs.length === 0) return [];
    return certs.length < 5 ? [...certs, ...certs, ...certs] : certs;
  }, [certs]);

  return (
    <section
      id="certifications"
      className="relative w-full bg-[#F3F3F3]/75 py-8 pb-24 sm:py-20 md:py-28 border-b-2 border-[#101010] overflow-x-clip"
    >
      <div className="mx-auto max-w-[1600px] px-3 sm:px-6 lg:px-12">
        <SectionIndexRule
          index={sectionIndex}
          label="Certifications & Recognition"
          accent="#FF3535"
          reducedMotion={reducedMotion}
        />

        {/* Header Row */}
        <div className="mb-6 sm:mb-10 md:mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-6">
          <div>
            <h2
              id="certifications-heading"
              className="font-bold uppercase leading-[0.9] tracking-[-0.035em] text-[#101010] text-[clamp(1.6rem,7vw,2.6rem)] sm:text-[clamp(2.2rem,5vw,4.5rem)]"
            >
              <span>{headingLead} </span>
              {headingAccent && (
                <span className="text-[#2457FF]">
                  <PopTypewriterText
                    text={headingAccent}
                    cursorColor="#FF3535"
                    speedMs={50}
                    reducedMotion={reducedMotion}
                  />
                </span>
              )}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <span className="hidden sm:inline-flex border-2 border-[#101010] bg-[#FFFFFF] px-3 py-2 text-[10px] font-black uppercase tracking-[0.18em] text-[#101010]">
              {primaryCerts.length} Spotlight · {certs.length} Total
            </span>
            <Link
              href="/certifications"
              className="inline-flex w-fit items-center gap-1.5 sm:gap-2 border-[1.5px] sm:border-2 border-[#101010] bg-[#FFFFFF] px-2.5 py-1.5 sm:px-5 sm:py-2.5 text-[9px] sm:text-xs font-black uppercase tracking-[0.12em] sm:tracking-[0.18em] text-[#101010] pop-shadow-sm hover:bg-[#FFD83D] transition-colors"
            >
              {siteCopy.certificationsViewMore || "All Certifications"} ({certs.length})
              <ArrowRight className="h-3 w-3 sm:h-4 sm:w-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Full-Bleed Horizontal Looping Credentials Marquee */}
      {!loading && marqueeCerts.length > 0 && (
        <div
          className="pop-marquee-wrapper relative z-10 -mx-8 sm:-mx-12 w-[calc(100%+4rem)] sm:w-[calc(100%+6rem)] my-5 sm:my-10 md:my-14 rotate-[1.8deg] overflow-hidden border-y-[1.5px] sm:border-y-2 border-[#101010] bg-[#FFFFFF] py-1.5 sm:py-3.5 select-none pop-shadow-sm"
          style={{ "--marquee-duration": "36s" } as React.CSSProperties}
          aria-hidden="true"
        >
          <div className="pop-marquee-track-left">
            {[0, 1].map((copyIdx) => (
              <div key={copyIdx} className="flex shrink-0 items-center">
                {marqueeCerts.map((cert, idx) => {
                  const accent = getPopAccent(idx);
                  return (
                    <div
                      key={`${copyIdx}-${cert.id}-${idx}`}
                      className="mx-1.5 sm:mx-3 flex shrink-0 items-center gap-1.5 sm:gap-2.5 border-[1.5px] sm:border-2 border-[#101010] bg-[#F3F3F3] px-2 py-1 sm:px-3.5 sm:py-2 pop-shadow-sm"
                    >
                      <Award className="h-3 w-3 sm:h-4 sm:w-4 shrink-0" style={{ color: accent === "#FFD83D" ? "#101010" : accent }} />
                      <span className="whitespace-nowrap text-[9px] sm:text-[11px] font-black uppercase tracking-[0.11em] sm:tracking-[0.14em] text-[#101010]">
                        {cert.title}
                      </span>
                      {cert.issuer && (
                        <span className="whitespace-nowrap text-[8px] sm:text-[9px] font-bold uppercase tracking-[0.11em] sm:tracking-[0.14em] text-[#101010]/55">
                          · {cert.issuer}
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
            <div className="col-span-2 h-60 sm:h-72 border-2 border-[#101010] bg-[#FFFFFF] animate-pulse" />
            <div className="h-60 sm:h-72 border-2 border-[#101010] bg-[#FFFFFF] animate-pulse" />
          </div>
        ) : primaryCerts.length === 0 ? (
          <div className="border-2 border-[#101010] bg-[#FFFFFF] p-8 sm:p-10 text-center text-xs sm:text-sm font-black uppercase tracking-[0.18em] text-[#101010]/60">
            {siteCopy.certificationsEmpty || "No certifications published yet."}
          </div>
        ) : (
          /* Mobile: Spacious 2-col editorial (#1 full-width + #2/#3 side-by-side) — Desktop locked: 6/3/3 */
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-12 gap-3 sm:gap-6">
            {primaryCerts.map((cert, idx) => {
              const isHeroCert = idx === 0;
              const colSpan =
                primaryCerts.length === 1
                  ? "col-span-2 lg:col-span-12"
                  : primaryCerts.length === 2
                  ? "col-span-2 sm:col-span-1 md:col-span-1 lg:col-span-6"
                  : idx === 0
                  ? "col-span-2 md:col-span-2 lg:col-span-6"
                  : "col-span-1 md:col-span-1 lg:col-span-3";
              const accent = getPopAccent(idx);
              const shadowClass =
                idx % 3 === 0
                  ? "hover:shadow-[9px_9px_0px_#FF3535]"
                  : idx % 3 === 1
                  ? "hover:shadow-[9px_9px_0px_#2457FF]"
                  : "hover:shadow-[9px_9px_0px_#FFD83D]";

              return (
                <div
                  key={cert.id}
                  className={colSpan}
                >
                  <PopTiltCard reducedMotion={reducedMotion} className="h-full">
                    <motion.article
                      initial={
                        reducedMotion
                          ? false
                          : { opacity: 0, y: 28, rotate: idx % 2 === 0 ? -1 : 1 }
                      }
                      whileInView={
                        reducedMotion ? undefined : { opacity: 1, y: 0, rotate: 0 }
                      }
                      viewport={POP_VIEWPORT}
                      transition={{
                        duration: 0.62,
                        delay: (idx % 3) * 0.08,
                        ease: POP_EASE.editorial,
                      }}
                      className={`group flex h-full flex-col border-2 border-[#101010] bg-[#FFFFFF] transition-shadow duration-300 ${shadowClass} ${
                        isHeroCert ? "pop-shadow-red" : "pop-shadow-sm"
                      }`}
                    >
                      <Link
                        href={`/certifications/${cert.id}`}
                        className={`relative block w-full overflow-hidden border-b-2 border-[#101010] bg-[#FFFFFF] ${
                          isHeroCert ? "aspect-[16/10] sm:aspect-[16/9]" : "aspect-[4/3] sm:aspect-[16/10]"
                        }`}
                      >
                        {cert.image ? (
                          <Image
                            src={cert.image}
                            alt={cert.title}
                            fill
                            sizes={isHeroCert ? "(max-width: 768px) 100vw, 66vw" : "(max-width: 768px) 50vw, 33vw"}
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        ) : (
                          <div
                            className="flex h-full w-full items-center justify-center"
                            style={{
                              backgroundColor: accent,
                              color: getPopAccentText(accent),
                            }}
                          >
                            <Award className={isHeroCert ? "h-16 w-16 sm:h-20 sm:w-20" : "h-10 w-10 sm:h-12 sm:w-12"} />
                          </div>
                        )}

                        <div className="absolute top-2 left-2 sm:top-3 sm:left-3 flex flex-wrap items-center gap-1 sm:gap-2">
                          <span
                            className="border border-[#101010] sm:border-2 px-1.5 sm:px-2.5 py-0.5 text-[8px] sm:text-[10px] font-black uppercase tracking-[0.14em] sm:tracking-[0.18em]"
                            style={{
                              backgroundColor: accent,
                              color: getPopAccentText(accent),
                            }}
                          >
                            {idx < 9 ? `0${idx + 1}` : idx + 1}
                          </span>
                          <span className="inline-flex items-center gap-1 border border-[#101010] sm:border-2 bg-[#FFD83D] px-1.5 sm:px-2.5 py-0.5 text-[8px] sm:text-[10px] font-black uppercase tracking-[0.12em] sm:tracking-[0.16em] text-[#101010]">
                            <Star className="h-2.5 w-2.5 sm:h-3 sm:w-3 fill-[#101010]" />
                            {isHeroCert ? "Primary Spotlight" : `Spotlight 0${idx + 1}`}
                          </span>
                        </div>
                      </Link>

                      <div className="flex flex-1 flex-col justify-between p-3 sm:p-6">
                        <div>
                          <div className="flex items-center justify-between gap-1.5 sm:gap-2 mb-1 sm:mb-2">
                            <span className="text-[9px] sm:text-[10px] font-black uppercase tracking-[0.12em] sm:tracking-[0.18em] text-[#2457FF] truncate">
                              {cert.issuer}
                            </span>
                            <span className="hidden sm:inline text-[10px] font-bold text-[#101010]/55 shrink-0">
                              {cert.issuedDate}
                            </span>
                          </div>
                          <h3
                            className={`font-bold uppercase leading-snug tracking-[-0.02em] text-[#101010] group-hover:text-[#2457FF] transition-colors break-words ${
                              isHeroCert ? "text-base sm:text-3xl" : "text-xs sm:text-xl line-clamp-2"
                            }`}
                          >
                            {cert.title}
                          </h3>
                          {isHeroCert && cert.description && (
                            <p className="mt-2 sm:mt-2.5 text-xs sm:text-base leading-relaxed text-[#101010]/70 line-clamp-2 max-w-2xl">
                              {cert.description}
                            </p>
                          )}
                        </div>

                        <div className="mt-3 pt-2.5 sm:mt-5 sm:pt-4 border-t-2 border-[#101010]/15">
                          <Link
                            href={`/certifications/${cert.id}`}
                            className="inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] font-black uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[#101010] hover:text-[#FF3535] transition-colors"
                          >
                            Inspect Credential
                            <ArrowRight className="h-3 w-3 sm:h-3.5 sm:w-3.5 transition-transform group-hover:translate-x-1" />
                          </Link>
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
