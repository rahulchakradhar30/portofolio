"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Briefcase, Home, Layers, Sparkles } from "lucide-react";
import { POP_EASE } from "./motion/transitions";

/**
 * Thumb-friendly floating quick-dock strictly for mobile/tablet (< md).
 * Hidden completely on Laptop/PC (md:hidden) so desktop remains locked.
 */
export default function PopMobileDock() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 180);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.nav
          aria-label="Mobile quick navigation"
          initial={{ y: 90, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 90, opacity: 0 }}
          transition={{ duration: 0.36, ease: POP_EASE.editorial }}
          style={{ bottom: "max(14px, env(safe-area-inset-bottom))" }}
          className="fixed left-3 right-3 z-40 md:hidden flex items-center justify-between gap-1 border-2 border-[#101010] bg-[#FFFFFF] p-1.5 pop-shadow-md"
        >
          <a
            href="#home"
            className="flex flex-1 flex-col items-center justify-center gap-0.5 py-2 text-[9px] font-black uppercase tracking-[0.12em] text-[#101010] active:bg-[#FFD83D] transition-colors"
          >
            <Home className="h-4 w-4" />
            Home
          </a>
          <a
            href="#projects"
            className="flex flex-1 flex-col items-center justify-center gap-0.5 py-2 text-[9px] font-black uppercase tracking-[0.12em] text-[#101010] active:bg-[#FFD83D] transition-colors"
          >
            <Briefcase className="h-4 w-4" />
            Work
          </a>
          <a
            href="#skills"
            className="flex flex-1 flex-col items-center justify-center gap-0.5 py-2 text-[9px] font-black uppercase tracking-[0.12em] text-[#101010] active:bg-[#FFD83D] transition-colors"
          >
            <Layers className="h-4 w-4" />
            Skills
          </a>
          <Link
            href="/proof-mode"
            className="flex flex-1 flex-col items-center justify-center gap-0.5 py-2 text-[9px] font-black uppercase tracking-[0.12em] text-[#101010] active:bg-[#FFD83D] transition-colors"
          >
            <Sparkles className="h-4 w-4" />
            Proof
          </Link>
          <Link
            href="/hire"
            className="flex flex-1 flex-col items-center justify-center gap-0.5 border-2 border-[#101010] bg-[#2457FF] py-2 text-[9px] font-black uppercase tracking-[0.12em] text-[#FFFFFF] active:bg-[#101010] transition-colors"
          >
            <ArrowUpRight className="h-4 w-4" />
            Hire
          </Link>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
