"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight, Briefcase, Home, Layers, Sparkles } from "lucide-react";
import { POP_EASE } from "./motion/transitions";

const DOCK_SECTIONS = [
  { id: "home", label: "Home", href: "#home", icon: Home },
  { id: "projects", label: "Work", href: "#projects", icon: Briefcase },
  { id: "skills", label: "Skills", href: "#skills", icon: Layers },
] as const;

/**
 * Crafted White Pop Art floating quick-dock strictly for mobile/tablet (< md).
 * Features a sliding active section highlight, live scroll-progress hairline,
 * tactile press feedback, and a high-contrast Hire CTA.
 * Hidden completely on Laptop/PC (md:hidden) so desktop remains locked.
 */
export default function PopMobileDock() {
  const [visible, setVisible] = useState(false);
  const [activeId, setActiveId] = useState<string>("home");
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 140);

      const probe = window.scrollY + window.innerHeight * 0.35;
      let current = "home";
      for (const item of DOCK_SECTIONS) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= probe) {
          current = item.id;
        }
      }
      setActiveId(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
            className="pointer-events-auto relative w-full max-w-[390px] border-2 border-[#101010] bg-[#FFFFFF] pop-shadow-md overflow-hidden"
          >
            {/* Micro Scroll-Progress Hairline (replaces desktop navbar bar) */}
            <motion.div
              className="h-[3px] w-full bg-[#2457FF] origin-left"
              style={{ scaleX }}
            />

            <div className="flex items-center justify-between gap-1 p-1.5">
              {DOCK_SECTIONS.map((item) => {
                const Icon = item.icon;
                const isActive = activeId === item.id;
                return (
                  <motion.a
                    key={item.id}
                    href={item.href}
                    whileTap={{ scale: 0.92 }}
                    onClick={() => setActiveId(item.id)}
                    className={`relative flex flex-1 flex-col items-center justify-center gap-0.5 py-2 text-[9px] font-black uppercase tracking-[0.12em] transition-colors ${
                      isActive ? "text-[#101010]" : "text-[#101010]/60"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="pop-mobile-dock-active"
                        transition={{ type: "spring", stiffness: 360, damping: 28 }}
                        className="absolute inset-0 border-2 border-[#101010] bg-[#FFD83D]"
                      />
                    )}
                    <Icon className="relative z-10 h-4 w-4" strokeWidth={isActive ? 2.5 : 2} />
                    <span className="relative z-10">{item.label}</span>
                  </motion.a>
                );
              })}

              <motion.div whileTap={{ scale: 0.92 }} className="flex-1">
                <Link
                  href="/proof-mode"
                  className="flex flex-col items-center justify-center gap-0.5 py-2 text-[9px] font-black uppercase tracking-[0.12em] text-[#101010]/65 hover:text-[#101010] transition-colors"
                >
                  <Sparkles className="h-4 w-4" strokeWidth={2} />
                  <span>Proof</span>
                </Link>
              </motion.div>

              <motion.div whileTap={{ scale: 0.92 }} className="flex-[1.15]">
                <Link
                  href="/hire"
                  className="flex flex-col items-center justify-center gap-0.5 border-2 border-[#101010] bg-[#2457FF] py-2 text-[9px] font-black uppercase tracking-[0.12em] text-[#FFFFFF] active:bg-[#101010] transition-colors"
                >
                  <span className="relative flex items-center gap-0.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#FFD83D] pop-pulse-scale" />
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.5} />
                  </span>
                  <span>Hire</span>
                </Link>
              </motion.div>
            </div>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
