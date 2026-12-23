"use client";

import React, { useEffect } from "react";
import { usePathname } from "next/navigation";
import PaperBackground from "./PaperBackground";
import { usePortfolioContent } from "./PortfolioContentProvider";
import { getActiveThemeMode } from "@/app/lib/themeResolver";
import PopAntigravityCanvas from "./theme3/PopAntigravityCanvas";
import "./theme3/popart-global.css";

export default function ThemeBackground() {
  const { content } = usePortfolioContent();
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin") ?? false;
  const themeMode = getActiveThemeMode(content?.themeConfig);

  useEffect(() => {
    if (typeof document === "undefined") return;
    if (isAdmin) {
      delete document.documentElement.dataset.themeMode;
      return;
    }
    document.documentElement.dataset.themeMode = themeMode;
    return () => {
      // Keep synced on route changes via effect re-run
    };
  }, [themeMode, isAdmin]);

  if (!isAdmin && themeMode === "popart") {
    return (
      <>
        <div
          aria-hidden="true"
          className="fixed inset-0 z-[-1] pointer-events-none bg-[#FFFFFF]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(16, 16, 16, 0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(16, 16, 16, 0.045) 1px, transparent 1px)",
            backgroundSize: "96px 96px",
          }}
        />
        <PopAntigravityCanvas />
      </>
    );
  }

  return <PaperBackground />;
}
