"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  Briefcase,
  GraduationCap,
  Home,
  Layers,
  Mail,
  Menu,
  Sparkles,
  User,
  X,
  type LucideIcon,
} from "lucide-react";
import type {
  HomepageSectionConfig,
  MobileDockItemConfig,
  MobileDockItemId,
} from "@/app/lib/types";
import { usePortfolioContent } from "../PortfolioContentProvider";
import { POP_EASE } from "./motion/transitions";

const ITEM_META: Record<
  MobileDockItemId,
  { href: string; icon: LucideIcon; isRoute?: boolean; sectionId?: string }
> = {
  home: { href: "#home", icon: Home, sectionId: "home" },
  about: { href: "#about", icon: User, sectionId: "about" },
  roadmap: { href: "#roadmap", icon: GraduationCap, sectionId: "roadmap" },
  experience: { href: "#experience", icon: Briefcase, sectionId: "experience" },
  projects: { href: "#projects", icon: Briefcase, sectionId: "projects" },
  skills: { href: "#skills", icon: Layers, sectionId: "skills" },
  certifications: { href: "#certifications", icon: Award, sectionId: "certifications" },
  contact: { href: "#contact", icon: Mail, sectionId: "contact" },
  proof: { href: "/proof-mode", icon: Sparkles, isRoute: true },
  hire: { href: "/hire", icon: ArrowUpRight, isRoute: true },
};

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

const DEFAULT_DOCK_ITEMS: MobileDockItemConfig[] = [
  { id: "home", label: "Home", visible: true },
  { id: "projects", label: "Projects", visible: true },
  { id: "skills", label: "Skills", visible: true },
  { id: "hire", label: "Hire", visible: true, highlight: true },
];

interface PopMobileDockProps {
  sections?: HomepageSectionConfig[];
}

/**
 * Admin-customizable White Pop Art floating quick-dock strictly for mobile/tablet (< lg).
 * Includes an integrated Menu button that opens a crisp Pop Art bottom-sheet menu
 * containing all visible portfolio sections + Proof Mode + Hire Me.
 * Hidden completely on Laptop/PC (lg:hidden) so desktop remains locked.
 */
export default function PopMobileDock({ sections = [] }: PopMobileDockProps) {
  const { content } = usePortfolioContent();
  const [menuOpen, setMenuOpen] = useState(false);
  const [clickedItem, setClickedItem] = useState<string | null>(null);
  const [activeId, setActiveId] = useState<string>("home");

  const handleMenuItemClick = (id: string) => {
    setClickedItem(id);
    window.setTimeout(() => {
      setMenuOpen(false);
      setClickedItem(null);
    }, 180);
  };
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  // Hidden by default so the bottom ocean floor & content stay unobstructed.
  // Admin can re-enable the bottom floating dock anytime from the dashboard.
  const isEnabled = content?.mobileDockConfig?.enabled === true;

  const dockItems = useMemo(() => {
    const raw = content?.mobileDockConfig?.items;
    const source = Array.isArray(raw) && raw.length > 0 ? raw : DEFAULT_DOCK_ITEMS;
    // Cap neatly to 4 items beside the integrated Menu button for perfect spacing on phones
    return source.filter((item) => item.visible && ITEM_META[item.id]).slice(0, 4);
  }, [content?.mobileDockConfig]);

  const menuSections = useMemo(
    () => sections.filter((s) => s.visible !== false && s.visibleInNav !== false),
    [sections]
  );

  useEffect(() => {
    const onScroll = () => {
      const probe = window.scrollY + window.innerHeight * 0.35;
      let current = "";
      for (const item of dockItems) {
        const meta = ITEM_META[item.id];
        if (!meta?.sectionId) continue;
        const el = document.getElementById(meta.sectionId);
        if (el && el.offsetTop <= probe) {
          current = item.id;
        }
      }
      if (current) setActiveId(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [dockItems]);

  useEffect(() => {
    if (menuOpen) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [menuOpen]);

  return (
    <>
      {/* Pop Art Bottom-Sheet Navigation Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              key="dock-menu-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setMenuOpen(false)}
              className={`fixed inset-0 z-40 bg-[#101010]/45 backdrop-blur-[2px] ${isEnabled ? "lg:hidden" : ""}`}
            />
            <motion.div
              key="dock-menu-sheet"
              initial={isEnabled ? { y: "100%", opacity: 0 } : { y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={isEnabled ? { y: "100%", opacity: 0 } : { y: -20, opacity: 0 }}
              transition={{ duration: 0.32, ease: POP_EASE.kinetic }}
              style={
                isEnabled
                  ? { bottom: "calc(max(16px, env(safe-area-inset-bottom)) + 74px)" }
                  : { top: "max(54px, calc(env(safe-area-inset-top) + 46px))" }
              }
              className={`fixed z-50 flex pointer-events-none ${
                isEnabled
                  ? "left-3 right-3 justify-center lg:hidden"
                  : "left-3 right-3 sm:left-auto sm:right-6 lg:right-8 sm:w-[380px] justify-center sm:justify-end"
              }`}
            >
              <div className="pointer-events-auto w-full max-w-[420px] max-h-[68vh] overflow-y-auto border-2 border-[#101010] bg-[#FFFFFF] pop-shadow-blue">
                {/* Drawer Header */}
                <div className="sticky top-0 flex items-center justify-between border-b-2 border-[#101010] bg-[#101010] px-4 py-3 text-[#FFFFFF]">
                  <span className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.22em]">
                    <span className="h-2 w-2 rounded-full bg-[#FFD83D] pop-pulse-scale" />
                    MENU / NAVIGATE
                  </span>
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.86, rotate: 90 }}
                    transition={{ type: "spring", stiffness: 450, damping: 22 }}
                    onClick={() => setMenuOpen(false)}
                    aria-label="Close menu"
                    className="flex h-7 w-7 items-center justify-center border border-[#FFFFFF]/40 text-[#FFFFFF] hover:bg-[#FF3535] transition-colors cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </motion.button>
                </div>

                {/* Section Links */}
                <div className="divide-y-2 divide-[#101010]/10 p-2">
                  {menuSections.map((sec, idx) => {
                    const href = SECTION_HASH_MAP[sec.id] || `#${sec.id}`;
                    const isPressed = clickedItem === sec.id;
                    return (
                      <motion.a
                        key={sec.id}
                        href={href}
                        initial={{ opacity: 0, x: -12 }}
                        animate={{
                          opacity: 1,
                          x: isPressed ? 8 : 0,
                          scale: isPressed ? 0.97 : 1,
                          backgroundColor: isPressed ? "#FFD83D" : "rgba(255,255,255,0)",
                        }}
                        whileHover={{ x: 5, backgroundColor: "#FFD83D" }}
                        whileTap={{ scale: 0.95, x: 8, backgroundColor: "#FFD83D" }}
                        transition={{ delay: isPressed ? 0 : idx * 0.03, duration: 0.2 }}
                        onClick={() => handleMenuItemClick(sec.id)}
                        className="group flex items-center justify-between px-3 py-3 text-sm font-black uppercase tracking-[0.08em] text-[#101010] cursor-pointer"
                      >
                        <span className="flex items-center gap-3">
                          <span
                            className={`text-[10px] font-black transition-transform duration-150 ${
                              isPressed ? "text-[#101010] scale-125" : "text-[#FF3535]"
                            }`}
                          >
                            0{idx + 1}
                          </span>
                          <span>{sec.navLabel || sec.publicDisplayTitle}</span>
                        </span>
                        <ArrowUpRight
                          className={`h-4 w-4 transition-all duration-150 ${
                            isPressed
                              ? "text-[#101010] translate-x-1 -translate-y-0.5 scale-110"
                              : "text-[#101010]/40 group-hover:text-[#101010] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          }`}
                        />
                      </motion.a>
                    );
                  })}
                </div>

                {/* Quick Page Links */}
                <div className="grid grid-cols-2 gap-2 border-t-2 border-[#101010] bg-[#F3F3F3] p-3">
                  <motion.div
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.93, y: 1 }}
                    transition={{ type: "spring", stiffness: 460, damping: 24 }}
                  >
                    <Link
                      href="/proof-mode"
                      onClick={() => handleMenuItemClick("proof")}
                      className={`flex min-h-[42px] items-center justify-center gap-1.5 border-2 border-[#101010] text-[10px] font-black uppercase tracking-[0.16em] text-[#101010] transition-colors ${
                        clickedItem === "proof" ? "bg-[#FFD83D]" : "bg-[#FFFFFF] hover:bg-[#FFD83D]"
                      }`}
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      Proof Mode
                    </Link>
                  </motion.div>
                  <motion.div
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.93, y: 1 }}
                    transition={{ type: "spring", stiffness: 460, damping: 24 }}
                  >
                    <Link
                      href="/hire"
                      onClick={() => handleMenuItemClick("hire")}
                      className={`flex min-h-[42px] items-center justify-center gap-1.5 border-2 border-[#101010] text-[10px] font-black uppercase tracking-[0.16em] text-[#FFFFFF] transition-colors ${
                        clickedItem === "hire" ? "bg-[#101010]" : "bg-[#2457FF] hover:bg-[#101010]"
                      }`}
                    >
                      Hire Me
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Minimal Frameless 3-Line Menu Trigger (Top-Right, BOTH Mobile & PC) when Dock/Navbar is Hidden */}
      {!isEnabled && (
        <motion.button
          type="button"
          whileTap={{ scale: 0.88 }}
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          style={{ top: "max(16px, env(safe-area-inset-top))" }}
          className="fixed right-4 sm:right-6 lg:right-8 z-50 flex h-8 w-8 items-center justify-center bg-transparent border-0 p-0 text-[#101010] cursor-pointer"
        >
          {menuOpen ? (
            <X className="h-6 w-6 text-[#FF3535]" strokeWidth={3.2} />
          ) : (
            <svg
              width="24"
              height="18"
              viewBox="0 0 24 18"
              fill="none"
              aria-hidden="true"
            >
              <line x1="1" y1="2.5" x2="23" y2="2.5" stroke="#101010" strokeWidth="3.2" strokeLinecap="square" />
              <line x1="1" y1="9" x2="23" y2="9" stroke="#101010" strokeWidth="3.2" strokeLinecap="square" />
              <line x1="1" y1="15.5" x2="23" y2="15.5" stroke="#101010" strokeWidth="3.2" strokeLinecap="square" />
            </svg>
          )}
        </motion.button>
      )}

      {/* Floating Bottom Dock (ONLY shown when enabled by Admin) */}
      {isEnabled && (
        <div
          style={{ bottom: "max(14px, env(safe-area-inset-bottom))" }}
          className="fixed left-3 right-3 z-50 lg:hidden pointer-events-none flex justify-center"
        >
          <nav
            aria-label="Mobile navigation dock"
            className="pointer-events-auto relative w-full max-w-[420px] border-2 border-[#101010] bg-[#FFFFFF] pop-shadow-md overflow-hidden"
          >
            {/* Micro Scroll-Progress Hairline */}
            <motion.div
              className="h-[3px] w-full bg-[#2457FF] origin-left"
              style={{ scaleX }}
            />

            <div className="flex items-center justify-between gap-1 p-1.5">
              {dockItems.map((item) => {
                const meta = ITEM_META[item.id];
                const Icon = meta.icon;
                const isHighlight = Boolean(item.highlight);
                const isActive = !isHighlight && !menuOpen && activeId === item.id;

                const inner = (
                  <>
                    {isActive && (
                      <motion.span
                        layoutId="pop-mobile-dock-active"
                        transition={{ type: "spring", stiffness: 360, damping: 28 }}
                        className="absolute inset-0 border-2 border-[#101010] bg-[#FFD83D]"
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-0.5">
                      {isHighlight && (
                        <span className="h-1.5 w-1.5 rounded-full bg-[#FFD83D] pop-pulse-scale" />
                      )}
                      <Icon className="h-4 w-4" strokeWidth={isActive || isHighlight ? 2.5 : 2} />
                    </span>
                    <span className="relative z-10 truncate max-w-full px-0.5">
                      {item.label}
                    </span>
                  </>
                );

                const itemClass = isHighlight
                  ? "relative flex h-[48px] flex-[1.08] flex-col items-center justify-center gap-0.5 border-2 border-[#101010] bg-[#2457FF] text-[9px] font-black uppercase tracking-[0.1em] text-[#FFFFFF] active:bg-[#101010] transition-colors"
                  : `relative flex h-[48px] flex-1 flex-col items-center justify-center gap-0.5 text-[9px] font-black uppercase tracking-[0.1em] transition-colors ${
                      isActive ? "text-[#101010]" : "text-[#101010]/65"
                    }`;

                return meta.isRoute ? (
                  <motion.div
                    key={item.id}
                    whileTap={{ scale: 0.92 }}
                    className={isHighlight ? "flex-[1.08]" : "flex-1"}
                  >
                    <Link href={meta.href} onClick={() => setMenuOpen(false)} className={itemClass}>
                      {inner}
                    </Link>
                  </motion.div>
                ) : (
                  <motion.a
                    key={item.id}
                    href={meta.href}
                    whileTap={{ scale: 0.92 }}
                    onClick={() => {
                      setMenuOpen(false);
                      setActiveId(item.id);
                    }}
                    className={itemClass}
                  >
                    {inner}
                  </motion.a>
                );
              })}

              {/* Integrated Menu Toggle Button inside Bottom Dock */}
              <motion.button
                type="button"
                whileTap={{ scale: 0.92 }}
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                aria-expanded={menuOpen}
                className={`relative flex h-[48px] flex-1 flex-col items-center justify-center gap-0.5 border-2 border-[#101010] text-[9px] font-black uppercase tracking-[0.1em] transition-colors cursor-pointer ${
                  menuOpen
                    ? "bg-[#FF3535] text-[#FFFFFF]"
                    : "bg-[#101010] text-[#FFFFFF] active:bg-[#2457FF]"
                }`}
              >
                {menuOpen ? <X className="h-4 w-4" strokeWidth={2.5} /> : <Menu className="h-4 w-4" strokeWidth={2.5} />}
                <span>{menuOpen ? "Close" : "Menu"}</span>
              </motion.button>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
