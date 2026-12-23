"use client";

import React, { useState, type ChangeEvent, type FormEvent } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Clock3,
  Copy,
  Globe,
  Mail,
  MapPin,
  Send,
  ShieldCheck,
} from "lucide-react";
import type { PortfolioContent } from "@/app/lib/types";
import { getSiteCopy } from "@/app/lib/siteCopy";
import { POP_EASE, POP_VIEWPORT } from "./motion/transitions";
import {
  MagneticButton,
  PopReveal,
  PopTypewriterText,
  SectionIndexRule,
} from "./motion/motionPrimitives";

interface PopContactProps {
  content: PortfolioContent | null;
  sectionIndex?: string;
  reducedMotion?: boolean;
}

export default function PopContact({
  content,
  sectionIndex = "07",
  reducedMotion = false,
}: PopContactProps) {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error"; message: string } | null>(
    null
  );

  const email = content?.email || "hello@rahulchakradhar.dev";
  const location = content?.location || "Bengaluru, Karnataka";
  const siteCopy = getSiteCopy(content);
  const headingParts = (content?.siteCopy?.contactHeading?.trim() || "LET'S BUILD BOLD.").split(/\s+/);
  const headingLead = headingParts.length > 1 ? headingParts.slice(0, -1).join(" ") : headingParts[0];
  const headingAccent = headingParts.length > 1 ? headingParts[headingParts.length - 1] : "";
  const introBody =
    content?.siteCopy?.contactIntroBody?.trim() ||
    siteCopy.contactSubtitle ||
    "Have an ambitious AI product, full-stack platform, or creative collaboration in mind? Send a direct note below.";

  const socials = [
    { label: "GitHub", href: content?.github },
    { label: "LinkedIn", href: content?.linkedin },
    { label: "Instagram", href: content?.instagram },
  ].filter((s) => Boolean(s.href));

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard unavailable
    }
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const result = await res.json();
      if (res.ok) {
        setStatus({
          type: "success",
          message: result.message || "Message delivered. I will respond shortly.",
        });
        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          subject: "",
          message: "",
        });
      } else {
        setStatus({
          type: "error",
          message: result.error || "Failed to send message. Please try again.",
        });
      }
    } catch {
      setStatus({
        type: "error",
        message: "Network error. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const inputCls =
    "w-full border-2 border-[#101010] bg-[#FFFFFF] px-4 py-3 text-base sm:text-sm font-bold text-[#101010] placeholder:text-[#101010]/40 focus:outline-none focus:bg-[#FFD83D]/15 focus:-translate-y-0.5 focus:shadow-[5px_5px_0px_#2457FF] transition-all duration-200";

  const trustBadges = [
    { icon: Clock3, label: "Fast Reply", color: "#FFD83D", text: "#101010" },
    { icon: ShieldCheck, label: "Direct Inbox", color: "#2457FF", text: "#FFFFFF" },
    { icon: Globe, label: "Remote Ready", color: "#FF3535", text: "#FFFFFF" },
  ];

  return (
    <section
      id="contact"
      className="relative w-full bg-transparent py-8 pb-24 sm:py-20 md:py-28 border-b-2 border-[#101010] overflow-x-clip"
    >
      <div className="mx-auto max-w-[1600px] px-3 sm:px-6 lg:px-12">
        <SectionIndexRule
          index={sectionIndex}
          label="Contact / Direct Line"
          accent="#FFD83D"
          reducedMotion={reducedMotion}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10 lg:gap-12 items-start">
          {/* Left High-Trust Pitch Column */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <h2
                id="contact-heading"
                className="font-bold uppercase leading-[0.88] tracking-[-0.035em] text-[#101010] text-[clamp(1.7rem,7.5vw,2.8rem)] sm:text-[clamp(2.3rem,5.2vw,4.8rem)]"
              >
                <span>{headingLead} </span>
                {headingAccent && (
                  <span className="text-[#2457FF]">
                    <PopTypewriterText
                      text={headingAccent}
                      cursorColor="#FF3535"
                      speedMs={75}
                      reducedMotion={reducedMotion}
                    />
                  </span>
                )}
              </h2>

              <PopReveal delay={0.1} blur reducedMotion={reducedMotion}>
                <p className="mt-5 text-base sm:text-lg font-medium leading-relaxed text-[#101010]/75 max-w-md border-l-4 border-[#FF3535] pl-4">
                  {introBody}
                </p>
              </PopReveal>

              {/* Trust / Response Indicators */}
              <div className="mt-7 flex flex-wrap gap-2.5">
                {trustBadges.map((badge, idx) => {
                  const Icon = badge.icon;
                  return (
                    <motion.span
                      key={badge.label}
                      initial={reducedMotion ? false : { opacity: 0, y: 14, scale: 0.92 }}
                      whileInView={reducedMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
                      viewport={POP_VIEWPORT}
                      transition={{ duration: 0.45, delay: 0.08 * idx, ease: POP_EASE.editorial }}
                      className="inline-flex items-center gap-1.5 border-2 border-[#101010] px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.16em] pop-shadow-sm"
                      style={{ backgroundColor: badge.color, color: badge.text }}
                    >
                      <Icon className="h-3.5 w-3.5 shrink-0" />
                      {badge.label}
                    </motion.span>
                  );
                })}
              </div>

              {/* Interactive Direct Contact Cards */}
              <div className="mt-7 space-y-3">
                <motion.div
                  initial={reducedMotion ? false : { opacity: 0, x: -20 }}
                  whileInView={reducedMotion ? undefined : { opacity: 1, x: 0 }}
                  viewport={POP_VIEWPORT}
                  transition={{ duration: 0.5, delay: 0.12, ease: POP_EASE.editorial }}
                  className="flex items-center justify-between gap-2 border-2 border-[#101010] bg-[#FFFFFF] p-3.5 sm:p-4 pop-shadow-sm hover:shadow-[6px_6px_0px_#FFD83D] transition-shadow"
                >
                  <a
                    href={`mailto:${email}`}
                    className="flex min-w-0 items-center gap-3 font-bold text-sm hover:text-[#2457FF] transition-colors"
                  >
                    <Mail className="h-5 w-5 text-[#FF3535] shrink-0" />
                    <span className="truncate">{email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex shrink-0 items-center gap-1 border-2 border-[#101010] bg-[#F3F3F3] px-2.5 py-1.5 text-[10px] font-black uppercase tracking-[0.14em] hover:bg-[#FFD83D] transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3 w-3 text-[#2457FF]" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        Copy
                      </>
                    )}
                  </button>
                </motion.div>

                <motion.div
                  initial={reducedMotion ? false : { opacity: 0, x: -20 }}
                  whileInView={reducedMotion ? undefined : { opacity: 1, x: 0 }}
                  viewport={POP_VIEWPORT}
                  transition={{ duration: 0.5, delay: 0.2, ease: POP_EASE.editorial }}
                  className="flex items-center gap-3 border-2 border-[#101010] bg-[#F3F3F3] p-3.5 sm:p-4 font-bold text-sm"
                >
                  <MapPin className="h-5 w-5 text-[#2457FF] shrink-0" />
                  <span>{location}</span>
                </motion.div>
              </div>

              {/* Social Links Row */}
              {socials.length > 0 && (
                <div className="mt-6 flex flex-wrap gap-2">
                  {socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 border-2 border-[#101010] bg-[#FFFFFF] px-3.5 py-2 text-[10px] font-black uppercase tracking-[0.18em] hover:bg-[#101010] hover:text-[#FFFFFF] transition-colors"
                    >
                      {s.label}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ))}
                </div>
              )}
            </div>

            <div className="mt-8">
              <MagneticButton reducedMotion={reducedMotion}>
                <Link
                  href="/hire"
                  className="inline-flex items-center gap-2 border-2 border-[#101010] bg-[#2457FF] px-6 py-3.5 text-xs font-black uppercase tracking-[0.18em] text-[#FFFFFF] pop-shadow-sm hover:bg-[#101010] transition-colors"
                >
                  <span className="h-2 w-2 rounded-full bg-[#FFD83D] pop-pulse-scale" />
                  Open Hire Portal
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </MagneticButton>
            </div>
          </div>

          {/* Right Animated Form Card */}
          <div className="lg:col-span-7 relative">
            {/* Subtle floating geometric Pop Art accents behind form corners */}
            <div
              aria-hidden="true"
              className="pointer-events-none hidden sm:block absolute -top-5 -right-5 h-16 w-16 bg-[#FFD83D] border-2 border-[#101010] pop-float-y z-0"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none hidden sm:block absolute -bottom-4 -left-4 h-10 w-10 rounded-full bg-[#FF3535] border-2 border-[#101010] pop-spin-slow z-0"
            />

            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 28 }}
              whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={POP_VIEWPORT}
              transition={{ duration: 0.65, ease: POP_EASE.editorial }}
              className="relative z-10 border-2 border-[#101010] bg-[#FFFFFF] pop-shadow-blue"
            >
              {/* Form Header Strip */}
              <div className="flex items-center justify-between border-b-2 border-[#101010] bg-[#101010] px-5 sm:px-8 py-3.5 text-[#FFFFFF]">
                <div className="flex items-center gap-2.5 text-[10px] font-black uppercase tracking-[0.22em]">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FF3535] pop-pulse-scale" />
                  <span>SEND A DIRECT MESSAGE</span>
                </div>
                <span className="hidden sm:inline text-[10px] font-bold uppercase tracking-[0.2em] text-[#FFD83D]">
                  SECURE INBOX
                </span>
              </div>

              <form onSubmit={handleSubmit} className="bg-[#F3F3F3] p-3.5 sm:p-8 space-y-3 sm:space-y-4">
                <div className="grid grid-cols-2 gap-2.5 sm:gap-4">
                  <motion.div
                    initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                    whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
                    viewport={POP_VIEWPORT}
                    transition={{ duration: 0.4, delay: 0.08 }}
                  >
                    <label
                      htmlFor="pop-firstName"
                      className="mb-1.5 block text-[10px] font-black uppercase tracking-[0.2em]"
                    >
                      First Name *
                    </label>
                    <input
                      id="pop-firstName"
                      name="firstName"
                      required
                      value={formData.firstName}
                      onChange={handleChange}
                      placeholder="Jane"
                      className={inputCls}
                    />
                  </motion.div>
                  <motion.div
                    initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                    whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
                    viewport={POP_VIEWPORT}
                    transition={{ duration: 0.4, delay: 0.14 }}
                  >
                    <label
                      htmlFor="pop-lastName"
                      className="mb-1.5 block text-[10px] font-black uppercase tracking-[0.2em]"
                    >
                      Last Name *
                    </label>
                    <input
                      id="pop-lastName"
                      name="lastName"
                      required
                      value={formData.lastName}
                      onChange={handleChange}
                      placeholder="Doe"
                      className={inputCls}
                    />
                  </motion.div>
                </div>

                <motion.div
                  initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                  whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
                  viewport={POP_VIEWPORT}
                  transition={{ duration: 0.4, delay: 0.2 }}
                >
                  <label
                    htmlFor="pop-email"
                    className="mb-1.5 block text-[10px] font-black uppercase tracking-[0.2em]"
                  >
                    Email Address *
                  </label>
                  <input
                    id="pop-email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="jane@company.com"
                    className={inputCls}
                  />
                </motion.div>

                <motion.div
                  initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                  whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
                  viewport={POP_VIEWPORT}
                  transition={{ duration: 0.4, delay: 0.26 }}
                >
                  <label
                    htmlFor="pop-subject"
                    className="mb-1.5 block text-[10px] font-black uppercase tracking-[0.2em]"
                  >
                    Subject *
                  </label>
                  <input
                    id="pop-subject"
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Project Inquiry / Role / Collaboration"
                    className={inputCls}
                  />
                </motion.div>

                <motion.div
                  initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                  whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
                  viewport={POP_VIEWPORT}
                  transition={{ duration: 0.4, delay: 0.32 }}
                >
                  <label
                    htmlFor="pop-message"
                    className="mb-1.5 block text-[10px] font-black uppercase tracking-[0.2em]"
                  >
                    Message *
                  </label>
                  <textarea
                    id="pop-message"
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me about your timeline, goals, and idea..."
                    className={`${inputCls} resize-none`}
                  />
                </motion.div>

                <AnimatePresence>
                  {status && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -6 }}
                      className={`flex items-center gap-2 border-2 border-[#101010] p-3.5 text-xs font-black uppercase tracking-[0.14em] pop-shadow-sm ${
                        status.type === "success"
                          ? "bg-[#FFD83D] text-[#101010]"
                          : "bg-[#FF3535] text-[#FFFFFF]"
                      }`}
                    >
                      {status.type === "success" && <CheckCircle2 className="h-4 w-4 shrink-0" />}
                      <span>{status.message}</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                <button
                  type="submit"
                  disabled={submitting}
                  className="group inline-flex w-full sm:w-auto min-h-[50px] items-center justify-center gap-2 border-2 border-[#101010] bg-[#101010] px-8 py-4 text-xs font-black uppercase tracking-[0.2em] text-[#FFFFFF] pop-shadow-yellow hover:bg-[#FF3535] disabled:opacity-60 transition-colors cursor-pointer"
                >
                  <span>{submitting ? "Sending..." : "Send Message"}</span>
                  <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5" />
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
