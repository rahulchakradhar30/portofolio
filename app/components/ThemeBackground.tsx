"use client";

import React, { useEffect } from "react";
import PaperBackground from "./PaperBackground";
import { usePortfolioContent } from "./PortfolioContentProvider";
import { getActiveThemeMode } from "@/app/lib/themeResolver";
import PopAntigravityCanvas from "./theme3/PopAntigravityCanvas";
import PopOceanBackdrop from "./theme3/PopOceanBackdrop";
import "./theme3/popart-global.css";

export default function ThemeBackground() {
  const { content } = usePortfolioContent();
  const themeMode = getActiveThemeMode(content?.themeConfig);

  useEffect(() => {
    if (typeof document === "undefined") return;
    document.documentElement.dataset.themeMode = themeMode;
  }, [themeMode]);

  if (themeMode === "popart") {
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
        <PopOceanBackdrop />
        <PopAntigravityCanvas />
      </>
    );
  }

  return <PaperBackground />;
}
