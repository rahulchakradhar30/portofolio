"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Award } from "lucide-react";
import type { Certification } from "@/app/lib/types";
import { BackButton } from "@/app/components/NavigationContext";
import { usePortfolioContent } from "@/app/components/PortfolioContentProvider";
import { getActiveThemeMode } from "@/app/lib/themeResolver";
import { getPopAccent, getPopAccentText } from "@/app/components/theme3/popArtTokens";
import { PopTypewriterText } from "@/app/components/theme3/motion/motionPrimitives";
import "@/app/components/theme3/theme3.css";

interface CertificationsPageClientProps {
  initialCertifications: Certification[];
}

export default function CertificationsPageClient({ initialCertifications }: CertificationsPageClientProps) {
  const [certifications] = useState<Certification[]>(initialCertifications);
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
            <span className="inline-block border-2 border-[#101010] bg-[#FF3535] px-3 py-1 text-[10px] font-black uppercase tracking-[0.22em] text-[#FFFFFF] mb-4">
              VERIFIED / {certifications.length} CREDENTIALS
            </span>
            <h1 className="font-bold uppercase leading-[0.9] tracking-[-0.035em] text-[#101010] text-[clamp(2.6rem,6.6vw,5.8rem)]">
              <span>ALL </span>
              <span className="text-[#2457FF]">
                <PopTypewriterText text="CERTIFICATIONS" cursorColor="#FF3535" speedMs={50} immediate />
              </span>
            </h1>
            <p className="mt-4 max-w-2xl text-sm sm:text-base font-medium leading-relaxed text-[#101010]/75">
              Credentials, recognitions, and verified learning milestones with full evidence.
            </p>
          </div>

          {certifications.length === 0 ? (
            <div className="border-2 border-[#101010] bg-[#F3F3F3] p-12 text-center text-sm font-black uppercase tracking-[0.2em]">
              No certifications found.
            </div>
          ) : (
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {certifications.map((cert, index) => {
                const accent = getPopAccent(index);
                return (
                  <motion.article
                    key={cert.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: Math.min(index * 0.04, 0.25) }}
                    className="group flex flex-col border-2 border-[#101010] bg-[#FFFFFF] pop-shadow-sm hover:shadow-[8px_8px_0px_#FF3535] transition-shadow"
                  >
                    <Link
                      href={`/certifications/${cert.id}`}
                      className="relative block aspect-[16/10] w-full overflow-hidden border-b-2 border-[#101010] bg-[#F3F3F3]"
                    >
                      {cert.image ? (
                        <Image
                          src={cert.image}
                          alt={cert.title}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div
                          className="flex h-full items-center justify-center"
                          style={{ backgroundColor: accent, color: getPopAccentText(accent) }}
                        >
                          <Award className="h-12 w-12" />
                        </div>
                      )}
                    </Link>
                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="text-[10px] font-black uppercase tracking-[0.18em] text-[#2457FF]">
                          {cert.issuer}
                        </span>
                        <span className="text-[10px] font-bold text-[#101010]/60">
                          {cert.issuedDate ? new Date(cert.issuedDate).toLocaleDateString() : "N/A"}
                        </span>
                      </div>
                      <h2 className="text-xl font-black uppercase leading-snug tracking-[-0.02em] text-[#101010] group-hover:text-[#2457FF] transition-colors">
                        {cert.title}
                      </h2>
                      <div className="mt-auto pt-5 border-t-2 border-[#101010] mt-6">
                        <Link
                          href={`/certifications/${cert.id}`}
                          className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-[0.16em] text-[#101010] hover:text-[#FF3535] transition-colors"
                        >
                          View Details <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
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
    <main className="min-h-screen bg-[var(--background)] px-4 pb-20 pt-24 sm:px-6 sm:pt-28 lg:px-10">
      <div className="mx-auto max-w-[1600px]">
        <BackButton fallback="/" className="paper-button mb-6 inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold sm:mb-8 hover:text-[var(--accent)] transition">
          <ArrowLeft className="h-4 w-4" />
          Back
        </BackButton>

        <h1 className="mb-3 text-4xl font-black text-[var(--foreground)] sm:text-5xl md:text-6xl tracking-tighter">All Certifications</h1>
        <p className="mb-10 max-w-2xl text-sm leading-relaxed text-[var(--foreground)] sm:text-base font-medium">Credentials and achievements with full details and evidence.</p>

        {certifications.length === 0 ? (
          <div className="paper-card p-10 text-center font-bold text-lg">
            No certifications found.
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 sm:gap-8">
            {certifications.map((cert, index) => (
              <motion.article
                key={cert.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.06 }}
                className="paper-card group overflow-hidden flex flex-col"
              >
                <div className="relative h-44 bg-[var(--surface-soft)] sm:h-52 border-b-2 border-[var(--foreground)]">
                  {cert.image ? (
                    <Image src={cert.image} alt={cert.title} fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
                  ) : (
                    <div className="flex h-full items-center justify-center bg-[var(--surface-strong)]">
                      <Award className="h-12 w-12 text-[var(--foreground)] transition-transform duration-300 group-hover:scale-110 opacity-20" />
                    </div>
                  )}
                </div>
                <div className="p-5 flex flex-col flex-1 sm:p-6 space-y-4">
                  <div>
                    <h2 className="text-xl font-black tracking-tight text-[var(--foreground)] transition-colors group-hover:text-[var(--accent)]">{cert.title}</h2>
                    <p className="mt-2 text-sm font-bold text-[var(--foreground)] uppercase tracking-widest">Issuer: {cert.issuer}</p>
                    <p className="mt-1 text-xs font-bold uppercase tracking-widest text-[var(--accent)]">Issued {cert.issuedDate ? new Date(cert.issuedDate).toLocaleDateString() : 'N/A'}</p>
                  </div>
                  <div className="mt-auto pt-2">
                    <Link href={`/certifications/${cert.id}`} className="paper-button-primary inline-flex px-5 py-2.5 text-sm">
                      View Details
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
