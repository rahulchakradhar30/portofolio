"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { HomepageSectionConfig } from "@/app/lib/types";
import { usePortfolioContent } from "../PortfolioContentProvider";
import { POP_EASE } from "./motion/transitions";
import { MagneticButton } from "./motion/motionPrimitives";

interface PopHeaderProps {
  brandName: string;
  sections: HomepageSectionConfig[];
  reducedMotion?: boolean;
}

const SECTION_HASH_MAP: Record<string, string> = {
  hero: "#home",
  about: "#about",
  roadmap: "#roadmap",
  radar: "#radar",
  experience: "#experience",
  skills: "#skills",
  projects: "#projects",
  certifications: "#certifications",
  contact: "#contact",
};

/**
 * Desktop-only sticky White Pop Art header (locked — untouched on Laptop/PC).
 * On mobile/tablet (< lg), navigation & the Menu trigger live inside PopMobileDock.
 */
export default function PopHeader({
  sections,
  reducedMotion = false,
}: PopHeaderProps) {
  const { content } = usePortfolioContent();
  const isNavbarEnabled = content?.mobileDockConfig?.enabled === true;
  const [activeId, setActiveId] = useState("hero");
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  const navSections = sections
    .filter((s) => s.visible !== false && s.visibleInNav !== false)
    .slice(0, 7);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 180;
      for (let i = navSections.length - 1; i >= 0; i--) {
        const s = navSections[i];
        const hash = (SECTION_HASH_MAP[s.id] || `#${s.id}`).replace("#", "");
        const el = document.getElementById(hash);
        if (el && el.offsetTop <= scrollPos) {
          setActiveId(s.id);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [navSections]);

  if (!isNavbarEnabled) return null;

  return (
    <header className="hidden lg:block sticky top-0 z-50 w-full bg-[#FFFFFF] border-b-2 border-[#101010]">
      {/* Top scroll progress indicator */}
      <motion.div
        className="h-[3px] w-full bg-[#2457FF] origin-left"
        style={reducedMotion ? { scaleX: 0 } : { scaleX }}
      />

      <div className="mx-auto flex h-20 max-w-[1600px] items-center justify-between px-12">
        {/* Desktop Navigation */}
        <nav className="flex items-center gap-1 -ml-3.5" aria-label="Primary navigation">
          {navSections.map((sec) => {
            const href = SECTION_HASH_MAP[sec.id] || `#${sec.id}`;
            const isActive = activeId === sec.id;
            return (
              <a
                key={sec.id}
                href={href}
                className={`relative px-3.5 py-2 text-[11px] font-black uppercase tracking-[0.18em] transition-colors ${
                  isActive
                    ? "text-[#101010]"
                    : "text-[#101010]/65 hover:text-[#101010]"
                }`}
              >
                {sec.navLabel || sec.publicDisplayTitle}
                {isActive && (
                  <motion.span
                    layoutId="pop-nav-active-bar"
                    transition={{ duration: 0.32, ease: POP_EASE.editorial }}
                    className="absolute bottom-0.5 left-3.5 right-3.5 h-[3px] bg-[#FF3535]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          <Link
            href="/proof-mode"
            className="border-2 border-[#101010] bg-[#F3F3F3] px-3.5 py-2 text-[11px] font-black uppercase tracking-[0.16em] text-[#101010] hover:bg-[#FFD83D] transition-colors"
          >
            Proof Mode
          </Link>
          <MagneticButton reducedMotion={reducedMotion} strength={0.2}>
            <Link
              href="/hire"
              className="inline-flex items-center gap-1.5 border-2 border-[#101010] bg-[#101010] px-4 py-2 text-[11px] font-black uppercase tracking-[0.16em] text-[#FFFFFF] pop-shadow-sm hover:bg-[#2457FF] transition-colors"
            >
              Hire Me
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </MagneticButton>
        </div>
      </div>
    </header>
  );
}
