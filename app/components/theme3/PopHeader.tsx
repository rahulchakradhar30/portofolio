"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import type { HomepageSectionConfig } from "@/app/lib/types";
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

export default function PopHeader({
  brandName,
  sections,
  reducedMotion = false,
}: PopHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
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

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = "";
      };
    }
  }, [menuOpen]);

  const monogram =
    brandName
      .trim()
      .split(/\s+/)
      .map((w) => w[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() || "RC";

  return (
    <>
      <header className="sticky top-0 z-50 w-full bg-[#FFFFFF] border-b-2 border-[#101010]">
        {/* Top scroll progress indicator */}
        <motion.div
          className="h-[3px] w-full bg-[#2457FF] origin-left"
          style={reducedMotion ? { scaleX: 0 } : { scaleX }}
        />

        <div className="mx-auto flex h-16 md:h-20 max-w-[1600px] items-center justify-between px-4 sm:px-6 lg:px-12">
          {/* Brand Mark */}
          <a
            href="#home"
            className="group flex items-center gap-3 focus:outline-none"
            aria-label={brandName}
          >
            <span className="flex h-10 w-10 items-center justify-center border-2 border-[#101010] bg-[#FFD83D] text-sm font-black tracking-tight text-[#101010] pop-shadow-sm transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
              {monogram}
            </span>
            <span className="hidden sm:flex flex-col leading-none">
              <span className="text-sm font-black uppercase tracking-[-0.02em] text-[#101010]">
                {brandName}
              </span>
              <span className="mt-1 text-[10px] font-bold uppercase tracking-[0.22em] text-[#2457FF]">
                Pop Art Edition
              </span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Primary navigation">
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
          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center gap-2">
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

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="flex h-10 w-10 items-center justify-center border-2 border-[#101010] bg-[#FFFFFF] text-[#101010] hover:bg-[#FFD83D] transition-colors lg:hidden cursor-pointer"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Editorial Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="pop-mobile-menu"
            initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.45, ease: POP_EASE.kinetic }}
            className="fixed inset-0 z-[60] flex flex-col justify-between bg-[#FFFFFF] text-[#101010] p-6 sm:p-10 lg:hidden"
          >
            <div className="flex items-center justify-between border-b-2 border-[#101010] pb-4">
              <span className="text-xs font-black uppercase tracking-[0.22em]">
                {brandName}
              </span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="flex h-10 w-10 items-center justify-center border-2 border-[#101010] bg-[#FFD83D] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="my-auto flex flex-col gap-3">
              {navSections.map((sec, i) => {
                const href = SECTION_HASH_MAP[sec.id] || `#${sec.id}`;
                return (
                  <motion.a
                    key={sec.id}
                    href={href}
                    onClick={() => setMenuOpen(false)}
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.06 * i, duration: 0.38, ease: POP_EASE.editorial }}
                    className="flex items-baseline gap-4 border-b border-[#101010]/15 pb-3 text-3xl font-black uppercase tracking-[-0.03em] hover:text-[#2457FF] transition-colors"
                  >
                    <span className="text-xs font-black text-[#FF3535]">
                      0{i + 1}
                    </span>
                    <span>{sec.navLabel || sec.publicDisplayTitle}</span>
                  </motion.a>
                );
              })}
            </nav>

            <div className="grid grid-cols-2 gap-3 pt-4 border-t-2 border-[#101010]">
              <Link
                href="/proof-mode"
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-center border-2 border-[#101010] bg-[#F3F3F3] py-3 text-xs font-black uppercase tracking-[0.18em]"
              >
                Proof Mode
              </Link>
              <Link
                href="/hire"
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-center gap-1.5 border-2 border-[#101010] bg-[#2457FF] py-3 text-xs font-black uppercase tracking-[0.18em] text-[#FFFFFF]"
              >
                Hire Me <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
