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
  Sparkles,
  User,
  type LucideIcon,
} from "lucide-react";
import type { MobileDockItemConfig, MobileDockItemId } from "@/app/lib/types";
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

const DEFAULT_DOCK_ITEMS: MobileDockItemConfig[] = [
  { id: "home", label: "Home", visible: true },
  { id: "projects", label: "Projects", visible: true },
  { id: "skills", label: "Skills", visible: true },
  { id: "proof", label: "Proof", visible: true },
  { id: "hire", label: "Hire", visible: true, highlight: true },
];

/**
 * Admin-customizable White Pop Art floating quick-dock strictly for mobile/tablet (< md).
 * Reads content.mobileDockConfig from Firestore so admin chooses which items appear,
 * their labels, and which item is highlighted.
 * Hidden completely on Laptop/PC (md:hidden) so desktop remains locked.
 */
export default function PopMobileDock() {
  const { content } = usePortfolioContent();
  const [visible, setVisible] = useState(false);
  const [activeId, setActiveId] = useState<string>("home");
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  const isEnabled = content?.mobileDockConfig?.enabled !== false;

  const dockItems = useMemo(() => {
    const raw = content?.mobileDockConfig?.items;
    const source = Array.isArray(raw) && raw.length > 0 ? raw : DEFAULT_DOCK_ITEMS;
    return source.filter((item) => item.visible && ITEM_META[item.id]);
  }, [content?.mobileDockConfig]);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 140);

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

  if (!isEnabled || dockItems.length === 0) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.38, ease: POP_EASE.editorial }}
          style={{ bottom: "max(16px, env(safe-area-inset-bottom))" }}
          className="fixed left-3 right-3 z-40 md:hidden pointer-events-none flex justify-center"
        >
          <nav
            aria-label="Mobile quick navigation"
            className="pointer-events-auto relative w-full max-w-[400px] border-2 border-[#101010] bg-[#FFFFFF] pop-shadow-md overflow-hidden"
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
                const isActive = !isHighlight && activeId === item.id;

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
                  ? "relative flex flex-[1.15] flex-col items-center justify-center gap-0.5 border-2 border-[#101010] bg-[#2457FF] py-2 text-[9px] font-black uppercase tracking-[0.1em] text-[#FFFFFF] active:bg-[#101010] transition-colors"
                  : `relative flex flex-1 flex-col items-center justify-center gap-0.5 py-2 text-[9px] font-black uppercase tracking-[0.1em] transition-colors ${
                      isActive ? "text-[#101010]" : "text-[#101010]/60"
                    }`;

                return meta.isRoute ? (
                  <motion.div key={item.id} whileTap={{ scale: 0.92 }} className={isHighlight ? "flex-[1.15]" : "flex-1"}>
                    <Link href={meta.href} className={itemClass}>
                      {inner}
                    </Link>
                  </motion.div>
                ) : (
                  <motion.a
                    key={item.id}
                    href={meta.href}
                    whileTap={{ scale: 0.92 }}
                    onClick={() => setActiveId(item.id)}
                    className={itemClass}
                  >
                    {inner}
                  </motion.a>
                );
              })}
            </div>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
