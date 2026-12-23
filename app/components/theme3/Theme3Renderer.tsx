"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";
import type { HomepageSectionConfig } from "@/app/lib/types";
import { usePortfolioContent } from "../PortfolioContentProvider";
import { useMotionPreferences } from "../MotionProvider";
import SectionErrorBoundary from "../SectionErrorBoundary";
import CustomSectionRenderer from "../blocks/CustomSectionRenderer";
import PopIntro from "./PopIntro";
import PopHeader from "./PopHeader";
import PopHero from "./PopHero";
import { PopAbout, PopRoadmap } from "./PopAbout";
import PopExperience from "./PopExperience";
import PopSkills from "./PopSkills";
import PopProjects from "./PopProjects";
import PopCertifications from "./PopCertifications";
import PopContact from "./PopContact";
import PopOutroFooter from "./PopOutroFooter";
import { SectionIndexRule } from "./motion/motionPrimitives";
import "./theme3.css";

interface Theme3RendererProps {
  initialSections?: HomepageSectionConfig[];
}

export default function Theme3Renderer({ initialSections = [] }: Theme3RendererProps) {
  const { content } = usePortfolioContent();
  const { reducedMotion } = useMotionPreferences();

  const brandName = content?.siteCopy?.headerBrand || content?.heroTitle || "Rahul Chakradhar";

  let sectionCounter = 0;
  const nextIndex = () => {
    sectionCounter += 1;
    return sectionCounter < 10 ? `0${sectionCounter}` : `${sectionCounter}`;
  };

  const renderSection = (section: HomepageSectionConfig) => {
    if (section.visible === false) return null;

    switch (section.id) {
      case "hero":
        return (
          <SectionErrorBoundary key={section.id} sectionName="PopHero">
            <PopHero content={content} reducedMotion={reducedMotion} />
          </SectionErrorBoundary>
        );

      case "about":
        return (
          <SectionErrorBoundary key={section.id} sectionName="PopAbout">
            <PopAbout
              content={content}
              sectionIndex={nextIndex()}
              reducedMotion={reducedMotion}
            />
          </SectionErrorBoundary>
        );

      case "roadmap":
        return (
          <SectionErrorBoundary key={section.id} sectionName="PopRoadmap">
            <PopRoadmap
              content={content}
              sectionIndex={nextIndex()}
              reducedMotion={reducedMotion}
            />
          </SectionErrorBoundary>
        );

      case "radar":
        return (
          <section
            key={section.id}
            id="radar"
            className="relative w-full bg-[#FFFFFF] py-16 md:py-24 border-b-2 border-[#101010]"
          >
            <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-12">
              <SectionIndexRule
                index={nextIndex()}
                label="Interactive Proof & Radar"
                accent="#2457FF"
                reducedMotion={reducedMotion}
              />
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-2 border-[#101010] bg-[#101010] p-8 sm:p-10 text-[#FFFFFF] pop-shadow-red">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.22em] text-[#FFD83D] mb-2">
                    <Sparkles className="h-3.5 w-3.5" />
                    Interactive Mode
                  </span>
                  <h2 className="text-2xl sm:text-4xl font-black uppercase tracking-[-0.03em]">
                    Explore Architecture Proofs
                  </h2>
                  <p className="mt-2 max-w-xl text-sm text-[#FFFFFF]/75">
                    Inspect live architecture visualizers, before/after benchmarks, and system flows inside Proof Mode.
                  </p>
                </div>
                <Link
                  href="/proof-mode"
                  className="inline-flex w-fit items-center gap-2 border-2 border-[#FFFFFF] bg-[#FFD83D] px-6 py-3.5 text-xs font-black uppercase tracking-[0.18em] text-[#101010] hover:bg-[#FFFFFF] transition-colors shrink-0"
                >
                  Launch Proof Mode
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </section>
        );

      case "experience":
        return (
          <SectionErrorBoundary key={section.id} sectionName="PopExperience">
            <PopExperience sectionIndex={nextIndex()} reducedMotion={reducedMotion} />
          </SectionErrorBoundary>
        );

      case "skills":
        return (
          <SectionErrorBoundary key={section.id} sectionName="PopSkills">
            <PopSkills sectionIndex={nextIndex()} reducedMotion={reducedMotion} />
          </SectionErrorBoundary>
        );

      case "projects":
        return (
          <SectionErrorBoundary key={section.id} sectionName="PopProjects">
            <PopProjects sectionIndex={nextIndex()} reducedMotion={reducedMotion} />
          </SectionErrorBoundary>
        );

      case "certifications":
        return (
          <SectionErrorBoundary key={section.id} sectionName="PopCertifications">
            <PopCertifications sectionIndex={nextIndex()} reducedMotion={reducedMotion} />
          </SectionErrorBoundary>
        );

      case "contact":
        return (
          <SectionErrorBoundary key={section.id} sectionName="PopContact">
            <PopContact
              content={content}
              sectionIndex={nextIndex()}
              reducedMotion={reducedMotion}
            />
          </SectionErrorBoundary>
        );

      default:
        return (
          <SectionErrorBoundary key={section.id} sectionName={section.internalName || section.id}>
            <CustomSectionRenderer section={section} />
          </SectionErrorBoundary>
        );
    }
  };

  return (
    <div className="popart-root min-h-screen w-full">
      <PopIntro
        brandName={brandName}
        subtitle={content?.heroSubtitle}
        reducedMotion={reducedMotion}
      />

      <PopHeader
        brandName={brandName}
        sections={initialSections}
        reducedMotion={reducedMotion}
      />

      <div className="w-full">{initialSections.map((section) => renderSection(section))}</div>

      <PopOutroFooter
        content={content}
        brandName={brandName}
        reducedMotion={reducedMotion}
      />
    </div>
  );
}
