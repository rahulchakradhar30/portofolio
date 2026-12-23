"use client";

import React from "react";
import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import type { PortfolioContent } from "@/app/lib/types";
import {
  MagneticButton,
  MaskLineReveal,
  PopMarquee,
} from "./motion/motionPrimitives";

interface PopOutroFooterProps {
  content: PortfolioContent | null;
  brandName: string;
  reducedMotion?: boolean;
}

export default function PopOutroFooter({
  content,
  brandName,
  reducedMotion = false,
}: PopOutroFooterProps) {
  const year = new Date().getFullYear();

  const socials = [
    { label: "GitHub", href: content?.github },
    { label: "LinkedIn", href: content?.linkedin },
    { label: "Instagram", href: content?.instagram },
  ].filter((s) => Boolean(s.href));

  return (
    <footer className="relative w-full bg-[#FFFFFF] text-[#101010] overflow-x-clip">
      {/* Reverse Seamless Outro Marquee */}
      <div className="border-b-2 border-[#101010] bg-[#FFD83D] py-3 text-[#101010]">
        <PopMarquee
          items={[
            "READY FOR THE NEXT CHAPTER",
            "OPEN FOR COLLABORATION",
            "DESIGN + ENGINEERING",
            "BUILT WITH PRECISION",
          ]}
          direction="right"
          durationSeconds={30}
          accentColor="#FF3535"
          className="text-xs sm:text-sm font-black uppercase tracking-[0.22em]"
        />
      </div>

      {/* Cinematic Outro Statement */}
      <div className="relative mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-12 pt-20 pb-16 md:pt-28 md:pb-24">
        <div
          aria-hidden="true"
          className="popart-halftone-red pointer-events-none absolute top-12 right-8 h-32 w-32 opacity-20 hidden md:block"
        />

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10">
          <div>
            <span className="inline-block border-2 border-[#101010] bg-[#FF3535] px-3 py-1 text-[10px] font-black uppercase tracking-[0.22em] text-[#FFFFFF] mb-5">
              FIN. / CLOSING STATEMENT
            </span>
            <h2 className="font-black uppercase leading-[0.86] tracking-[-0.045em] text-[clamp(2.8rem,8vw,8.2rem)]">
              <MaskLineReveal reducedMotion={reducedMotion}>
                <span>
                  MAKE IT <span className="text-[#2457FF]">UNFORGETTABLE.</span>
                </span>
              </MaskLineReveal>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <MagneticButton reducedMotion={reducedMotion}>
              <Link
                href="/hire"
                className="inline-flex items-center gap-2 border-2 border-[#101010] bg-[#101010] px-7 py-4 text-xs font-black uppercase tracking-[0.2em] text-[#FFFFFF] pop-shadow-blue hover:bg-[#2457FF] transition-colors"
              >
                Start a Conversation
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </MagneticButton>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label="Scroll to top"
              className="flex h-12 w-12 items-center justify-center border-2 border-[#101010] bg-[#FFFFFF] pop-shadow-sm hover:bg-[#FFD83D] transition-colors cursor-pointer"
            >
              <ArrowUp className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Bottom Editorial Colophon */}
        <div className="mt-16 pt-8 border-t-2 border-[#101010] grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs font-black uppercase tracking-[0.16em]">
          <div>
            <p className="text-[#101010]">{brandName}</p>
            <p className="mt-1 text-[10px] font-bold text-[#101010]/55">
              © {year} — White Pop Art Edition
            </p>
          </div>

          <div className="flex flex-wrap gap-x-5 gap-y-2 sm:justify-center">
            <Link href="/projects" className="hover:text-[#2457FF] transition-colors">
              Projects
            </Link>
            <Link href="/skills" className="hover:text-[#2457FF] transition-colors">
              Skills
            </Link>
            <Link href="/certifications" className="hover:text-[#2457FF] transition-colors">
              Certifications
            </Link>
            <Link href="/proof-mode" className="hover:text-[#FF3535] transition-colors">
              Proof Mode
            </Link>
          </div>

          <div className="flex flex-wrap gap-x-4 gap-y-2 sm:justify-end">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-2 underline-offset-4 hover:text-[#FF3535] transition-colors"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
