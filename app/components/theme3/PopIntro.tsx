"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { POP_EASE } from "./motion/transitions";

interface PopIntroProps {
  brandName: string;
  subtitle?: string;
  reducedMotion?: boolean;
  alwaysShowOnMount?: boolean;
}

const SESSION_KEY = "popart_intro_seen_v1";

/**
 * Organic, fibrous torn-paper SVG edge (matching a real ripped paper sheet).
 * ViewBox: 0 0 1440 80. Top sheet fills above the curve; bottom sheet fills below.
 */
const TORN_EDGE_TOP_WHITE =
  "M0,0 L1440,0 L1440,42 L1418,36 L1401,46 L1382,34 L1360,44 L1344,39 L1321,50 L1298,40 L1281,47 L1259,31 L1237,45 L1220,38 L1196,49 L1178,35 L1155,46 L1132,39 L1111,52 L1089,37 L1068,48 L1045,33 L1022,45 L1001,38 L978,51 L956,36 L934,47 L912,32 L890,46 L869,39 L846,54 L824,35 L802,48 L779,31 L758,44 L735,37 L713,52 L691,36 L668,47 L646,34 L624,49 L602,38 L580,53 L557,35 L535,48 L512,33 L491,46 L468,39 L446,52 L423,36 L402,47 L379,34 L357,49 L335,38 L313,51 L290,33 L268,46 L246,39 L224,52 L201,35 L179,48 L156,32 L134,46 L112,38 L90,51 L68,36 L45,47 L22,35 L0,44 Z";

const TORN_EDGE_TOP_GREY =
  "M0,0 L1440,0 L1440,28 L1416,23 L1398,32 L1380,21 L1358,31 L1342,26 L1320,36 L1296,26 L1278,33 L1257,19 L1235,32 L1218,25 L1194,35 L1176,22 L1153,33 L1130,26 L1109,38 L1087,24 L1066,34 L1043,20 L1020,32 L999,25 L976,37 L954,23 L932,34 L910,20 L888,33 L867,26 L844,40 L822,22 L800,34 L777,19 L756,31 L733,24 L711,38 L689,23 L666,34 L644,21 L622,36 L600,25 L578,39 L555,22 L533,34 L510,20 L489,33 L466,26 L444,38 L421,23 L400,34 L377,21 L355,36 L333,25 L311,37 L288,20 L266,33 L244,26 L222,38 L199,22 L177,34 L154,19 L132,33 L110,25 L88,37 L66,23 L43,34 L20,22 L0,30 Z";

const TORN_EDGE_BOTTOM_WHITE =
  "M0,80 L1440,80 L1440,34 L1419,42 L1398,31 L1377,44 L1356,35 L1335,47 L1312,33 L1290,45 L1268,36 L1246,49 L1224,32 L1202,44 L1180,35 L1158,48 L1135,34 L1113,46 L1091,31 L1069,43 L1047,36 L1025,49 L1002,33 L980,45 L958,34 L936,47 L914,32 L891,44 L869,36 L847,50 L825,33 L803,45 L781,34 L758,48 L736,31 L714,44 L692,35 L670,49 L648,33 L626,45 L603,34 L581,47 L559,32 L537,44 L515,35 L493,48 L470,33 L448,45 L426,34 L404,49 L382,32 L360,44 L337,35 L315,48 L293,34 L271,46 L249,31 L227,44 L205,36 L182,49 L160,33 L138,45 L116,34 L94,48 L72,32 L50,44 L27,35 L0,42 Z";

const TORN_EDGE_BOTTOM_GREY =
  "M0,80 L1440,80 L1440,48 L1420,56 L1399,45 L1378,58 L1357,49 L1336,61 L1313,47 L1291,59 L1269,50 L1247,63 L1225,46 L1203,58 L1181,49 L1159,62 L1136,48 L1114,60 L1092,45 L1070,57 L1048,50 L1026,63 L1003,47 L981,59 L959,48 L937,61 L915,46 L892,58 L870,50 L848,64 L826,47 L804,59 L782,48 L759,62 L737,45 L715,58 L693,49 L671,63 L649,47 L627,59 L604,48 L582,61 L560,46 L538,58 L516,49 L494,62 L471,47 L449,59 L427,48 L405,63 L383,46 L361,58 L338,49 L316,62 L294,48 L272,60 L250,45 L228,58 L206,50 L183,63 L161,47 L139,59 L117,48 L95,62 L73,46 L51,58 L28,49 L0,56 Z";

export default function PopIntro({
  brandName,
  subtitle = "AI / ML • FULL STACK • CREATIVE TECH",
  reducedMotion = false,
  alwaysShowOnMount = false,
}: PopIntroProps) {
  const [visible, setVisible] = useState(false);
  // phase: "closed" -> "torn" (window opens showing name) -> "exit" (sheets rip fully off screen)
  const [phase, setPhase] = useState<"closed" | "torn" | "exit">("closed");

  useEffect(() => {
    if (reducedMotion) return;
    if (!alwaysShowOnMount) {
      try {
        const seen = sessionStorage.getItem(SESSION_KEY);
        if (seen === "1") return;
        sessionStorage.setItem(SESSION_KEY, "1");
      } catch {
        // sessionStorage unavailable
      }
    }

    setVisible(true);
    setPhase("closed");

    const t1 = window.setTimeout(() => setPhase("torn"), 320);
    const t2 = window.setTimeout(() => setPhase("exit"), 1850);
    const t3 = window.setTimeout(() => setVisible(false), 2550);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [reducedMotion, alwaysShowOnMount]);

  const displayName = (brandName || "RAHUL CHAKRADHAR").trim().toUpperCase();
  const nameWords = displayName.split(/\s+/);
  const nameLead = nameWords.length >= 2 ? nameWords.slice(0, -1).join(" ") : displayName;
  const nameAccent = nameWords.length >= 2 ? nameWords[nameWords.length - 1] : "";
  const subParts = subtitle.split(/[•|·]/).map((s) => s.trim()).filter(Boolean);
  const firstSub = subParts[0] || "PORTFOLIO";
  const restSub = subParts.slice(1).join("  •  ");

  const topY = phase === "closed" ? "0%" : phase === "torn" ? "-22%" : "-112%";
  const bottomY = phase === "closed" ? "0%" : phase === "torn" ? "22%" : "112%";

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="pop-torn-paper-intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35, ease: POP_EASE.editorial } }}
          className="fixed inset-0 z-[9990] flex items-center justify-center bg-[#101010] text-[#FFFFFF] overflow-hidden"
          role="presentation"
        >
          {/* Subtle Swiss grid inside the recessed dark band */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
              backgroundSize: "72px 72px",
            }}
          />

          {/* Centered Revealed Name & Subtitle inside the torn paper gap */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, filter: "blur(6px)" }}
            animate={
              phase === "closed"
                ? { opacity: 0, scale: 0.96, filter: "blur(6px)" }
                : phase === "torn"
                ? { opacity: 1, scale: 1, filter: "blur(0px)" }
                : { opacity: 0, scale: 1.04, filter: "blur(4px)" }
            }
            transition={{ duration: 0.55, ease: POP_EASE.editorial }}
            className="relative z-10 flex w-full max-w-5xl flex-col items-center px-6 text-center select-none"
          >
            <div className="mb-3 inline-flex items-center gap-2 border border-[#FFFFFF]/30 bg-[#FFD83D] px-2.5 py-0.5 text-[9px] sm:hidden font-black uppercase tracking-[0.22em] text-[#101010]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF3535]" />
              ED. 2026
            </div>

            <h2 className="font-bold uppercase leading-[0.94] tracking-[0.02em] sm:tracking-[0.04em] text-[#FFFFFF] text-[clamp(2rem,9.5vw,5.2rem)]">
              <span className="sm:hidden flex flex-col items-center gap-1.5">
                <span>{nameLead}</span>
                {nameAccent && (
                  <span className="inline-block border-2 border-[#FFFFFF] bg-[#2457FF] px-3 py-0.5 text-[#FFFFFF]">
                    {nameAccent}
                  </span>
                )}
              </span>
              <span className="hidden sm:inline">{displayName}</span>
            </h2>

            <div className="mt-3 sm:mt-4 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] sm:tracking-[0.3em]">
              <span className="text-[#FF3535]">{firstSub}</span>
              {restSub && <span className="hidden sm:inline text-[#FFFFFF]/70">•  {restSub}</span>}
            </div>
          </motion.div>

          {/* TOP TORN PAPER SHEET (clean #F3F3F3 sheet + organic white fiber edge + soft shadow) */}
          <motion.div
            aria-hidden="true"
            initial={{ y: "0%" }}
            animate={{ y: topY }}
            transition={{
              duration: phase === "torn" ? 0.72 : 0.68,
              ease: POP_EASE.kinetic,
            }}
            className="pointer-events-none fixed left-0 right-0 top-0 z-20 flex flex-col"
            style={{
              height: "52vh",
              filter: "drop-shadow(0px 10px 16px rgba(0, 0, 0, 0.35))",
            }}
          >
            {/* Solid soft-grey paper body */}
            <div className="flex-1 w-full bg-[#F3F3F3]" />
            {/* Organic Torn Edge SVG (white fiber rim + #F3F3F3 torn body) */}
            <svg
              viewBox="0 0 1440 80"
              preserveAspectRatio="none"
              className="block h-[34px] sm:h-[76px] w-full -mt-[1px] shrink-0"
            >
              <path d={TORN_EDGE_TOP_WHITE} fill="#FFFFFF" />
              <path d={TORN_EDGE_TOP_GREY} fill="#F3F3F3" />
            </svg>
          </motion.div>

          {/* BOTTOM TORN PAPER SHEET (organic white fiber edge + clean #F3F3F3 sheet + soft shadow) */}
          <motion.div
            aria-hidden="true"
            initial={{ y: "0%" }}
            animate={{ y: bottomY }}
            transition={{
              duration: phase === "torn" ? 0.72 : 0.68,
              ease: POP_EASE.kinetic,
            }}
            className="pointer-events-none fixed bottom-0 left-0 right-0 z-20 flex flex-col"
            style={{
              height: "52vh",
              filter: "drop-shadow(0px -10px 16px rgba(0, 0, 0, 0.35))",
            }}
          >
            {/* Organic Torn Edge SVG (white fiber rim + #F3F3F3 torn body) */}
            <svg
              viewBox="0 0 1440 80"
              preserveAspectRatio="none"
              className="block h-[34px] sm:h-[76px] w-full -mb-[1px] shrink-0"
            >
              <path d={TORN_EDGE_BOTTOM_WHITE} fill="#FFFFFF" />
              <path d={TORN_EDGE_BOTTOM_GREY} fill="#F3F3F3" />
            </svg>
            {/* Solid soft-grey paper body */}
            <div className="flex-1 w-full bg-[#F3F3F3]" />
          </motion.div>

          {/* Subtle Skip Button */}
          <button
            type="button"
            onClick={() => setVisible(false)}
            className="fixed top-5 right-5 z-40 border-2 border-[#101010] bg-[#FFFFFF] px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.2em] text-[#101010] pop-shadow-sm hover:bg-[#FFD83D] transition-colors cursor-pointer"
          >
            Skip →
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
