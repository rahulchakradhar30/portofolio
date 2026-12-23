"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Award } from "lucide-react";
import type { Certification } from "@/app/lib/types";
import { prioritizeFeatured } from "@/app/lib/contentOrdering";
import { usePortfolioContent } from "../PortfolioContentProvider";
import { getSiteCopy } from "@/app/lib/siteCopy";
import { POP_EASE, POP_VIEWPORT } from "./motion/transitions";
import { PopTypewriterText, SectionIndexRule } from "./motion/motionPrimitives";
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

  const visible = prioritizeFeatured(certs).slice(0, 6);

  return (
    <section
      id="certifications"
      className="relative w-full bg-[#F3F3F3]/75 py-14 sm:py-20 md:py-28 border-b-2 border-[#101010]"
    >
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-12">
        <SectionIndexRule
          index={sectionIndex}
          label="Certifications & Recognition"
          accent="#FF3535"
          reducedMotion={reducedMotion}
        />

        <div className="mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <h2
            id="certifications-heading"
            className="font-bold uppercase leading-[0.9] tracking-[-0.035em] text-[#101010] text-[clamp(2.2rem,5vw,4.5rem)]"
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

          <Link
            href="/certifications"
            className="inline-flex w-fit items-center gap-2 border-2 border-[#101010] bg-[#FFFFFF] px-5 py-3 text-xs font-black uppercase tracking-[0.18em] text-[#101010] pop-shadow-sm hover:bg-[#FFD83D] transition-colors"
          >
            {siteCopy.certificationsViewMore || "All Certifications"} ({certs.length})
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[0, 1, 2].map((n) => (
              <div
                key={n}
                className="h-64 border-2 border-[#101010] bg-[#FFFFFF] animate-pulse"
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {visible.map((cert, idx) => {
              const accent = getPopAccent(idx);
              return (
                <motion.article
                  key={cert.id}
                  initial={
                    reducedMotion
                      ? false
                      : { opacity: 0, y: 28, rotate: idx % 2 === 0 ? -1.5 : 1.5 }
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
                  className="group flex flex-col border-2 border-[#101010] bg-[#FFFFFF] pop-shadow-sm transition-transform hover:-translate-y-1"
                >
                  <Link
                    href={`/certifications/${cert.id}`}
                    className="relative aspect-[16/10] w-full overflow-hidden border-b-2 border-[#101010] bg-[#FFFFFF]"
                  >
                    {cert.image ? (
                      <Image
                        src={cert.image}
                        alt={cert.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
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
                        <Award className="h-12 w-12" />
                      </div>
                    )}
                  </Link>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="text-[10px] font-black uppercase tracking-[0.18em] text-[#2457FF]">
                          {cert.issuer}
                        </span>
                        <span className="text-[10px] font-bold text-[#101010]/55">
                          {cert.issuedDate}
                        </span>
                      </div>
                      <h3 className="text-lg font-black uppercase leading-snug tracking-[-0.02em] text-[#101010]">
                        {cert.title}
                      </h3>
                    </div>

                    <div className="mt-5 pt-3 border-t border-[#101010]/15">
                      <Link
                        href={`/certifications/${cert.id}`}
                        className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-[0.16em] text-[#101010] hover:text-[#FF3535] transition-colors"
                      >
                        Inspect Credential
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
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
