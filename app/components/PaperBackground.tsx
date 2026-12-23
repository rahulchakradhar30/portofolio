"use client";

import { motion } from "framer-motion";
import { useMotionPreferences } from "./MotionProvider";
import { usePortfolioContent } from "./PortfolioContentProvider";
import { getActiveThemeMode } from "@/app/lib/themeResolver";

export default function PaperBackground() {
  const { scrollEffectsEnabled } = useMotionPreferences();
  const { content } = usePortfolioContent();
  const themeMode = getActiveThemeMode(content?.themeConfig);

  if (themeMode === "spatial" || themeMode === "popart") {
    return null;
  }

  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none bg-[var(--background)]">
      {/* Soft Vignette / Lighting */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.8)_0%,transparent_100%)] opacity-50" />
      
      {/* Dotted Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.4]"
        style={{
          backgroundImage: "radial-gradient(circle, var(--dot-pattern, var(--foreground)) 1px, transparent 1px)",
          backgroundSize: "32px 32px"
        }}
      />
      
      {/* Paper Grain Noise */}
      <div className="absolute inset-0 opacity-[0.3] mix-blend-multiply">
        <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
          <filter id="paper-background-noise">
            <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="4" stitchTiles="stitch" />
          </filter>
          <rect width="100%" height="100%" filter="url(#paper-background-noise)" opacity="0.4" />
        </svg>
      </div>

      {/* Abstract Floating Shapes (Subtle Depth) */}
      {scrollEffectsEnabled ? (
        <>
          {/*
            will-change: transform promotes these elements to their own GPU compositor
            layer, preventing the heavy blur from triggering repaints on the rest of
            the page during the infinite animation loop.
          */}
          <motion.div
            animate={{
              y: [0, -20, 0],
              rotate: [0, 2, 0],
              scale: [1, 1.02, 1],
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{ willChange: "transform" }}
            className="absolute -top-[10%] -right-[5%] h-[40vw] w-[40vw] rounded-full bg-[#f0e9dd] opacity-30 blur-[100px]"
          />
          <motion.div
            animate={{
              y: [0, 30, 0],
              rotate: [0, -3, 0],
              scale: [1, 1.05, 1],
            }}
            transition={{
              duration: 15,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 2,
            }}
            style={{ willChange: "transform" }}
            className="absolute top-[40%] -left-[10%] h-[50vw] w-[50vw] rounded-full bg-[#f7f3ea] opacity-40 blur-[120px]"
          />
        </>
      ) : null}
    </div>
  );
}
