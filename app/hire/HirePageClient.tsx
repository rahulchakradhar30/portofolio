"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { ComponentType, FormEvent } from "react";
import { BackButton } from "@/app/components/NavigationContext";
import {
  ArrowLeft,
  ArrowUpRight,
  Building2,
  Briefcase,
  CalendarDays,
  Check,
  CheckCircle2,
  Clock3,
  Copy,
  DollarSign,
  Globe,
  Mail,
  MapPin,
  Phone,
  Send,
  ShieldCheck,
  Users,
} from "lucide-react";
import { usePortfolioContent } from "@/app/components/PortfolioContentProvider";
import { getActiveThemeMode } from "@/app/lib/themeResolver";
import { POP_EASE } from "@/app/components/theme3/motion/transitions";
import { PopTypewriterText } from "@/app/components/theme3/motion/motionPrimitives";
import "@/app/components/theme3/theme3.css";

const PROJECT_TYPES = [
  "Website / Web App",
  "Brand / Marketing",
  "AI / Automation",
  "Portfolio / Personal Site",
  "Event / Campaign",
  "Consulting / Strategy",
  "Other",
];

const TIMELINES = ["ASAP", "1-2 weeks", "2-4 weeks", "1-2 months", "Flexible"];

export default function HirePageClient() {
  const { content } = usePortfolioContent();
  const isPopArt = getActiveThemeMode(content?.themeConfig) === "popart";
  const [formData, setFormData] = useState({
    fullName: "",
    companyName: "",
    email: "",
    phone: "",
    website: "",
    projectType: PROJECT_TYPES[0],
    role: "",
    budget: "",
    timeline: TIMELINES[0],
    description: "",
    preferredContact: "email",
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error"; message: string } | null>(null);

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setStatus(null);

    try {
      const response = await fetch('/api/hire', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to send request');
      }

      setStatus({ type: 'success', message: data.message || 'Your hiring request has been sent.' });
      setFormData({
        fullName: '',
        companyName: '',
        email: '',
        phone: '',
        website: '',
        projectType: PROJECT_TYPES[0],
        role: '',
        budget: '',
        timeline: TIMELINES[0],
        description: '',
        preferredContact: 'email',
      });
    } catch (error) {
      setStatus({ type: 'error', message: error instanceof Error ? error.message : 'Unable to submit request' });
    } finally {
      setLoading(false);
    }
  };

  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async (emailToCopy: string) => {
    try {
      await navigator.clipboard.writeText(emailToCopy);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard unavailable
    }
  };

  if (isPopArt) {
    const email = content?.email || "hello@rahulchakradhar.dev";
    const location = content?.location || "Bengaluru, Karnataka";
    const availability = content?.availabilityStatus?.trim() || "Open for Select Work";
    const showAvailability = content?.availabilityEnabled !== false;
    const socials = [
      { label: "GitHub", href: content?.github },
      { label: "LinkedIn", href: content?.linkedin },
      { label: "Instagram", href: content?.instagram },
    ].filter((s) => Boolean(s.href));

    const popInputCls =
      "w-full border-[1.5px] sm:border-2 border-[#101010] bg-[#FFFFFF] px-2.5 py-1.5 sm:px-4 sm:py-3 text-[12px] sm:text-sm font-bold text-[#101010] placeholder:text-[#101010]/40 outline-none transition-all duration-200 focus:bg-[#FFD83D]/15 focus:-translate-y-0.5 focus:shadow-[3px_3px_0px_#2457FF] sm:focus:shadow-[5px_5px_0px_#2457FF]";

    const trustBadges = [
      { icon: Clock3, label: "Fast Reply", color: "#FFD83D", text: "#101010" },
      { icon: ShieldCheck, label: "Direct Inbox", color: "#2457FF", text: "#FFFFFF" },
      { icon: Globe, label: "Remote Ready", color: "#FF3535", text: "#FFFFFF" },
    ];

    return (
      <main className="popart-root min-h-screen px-2.5 pb-16 pt-3 sm:px-6 sm:pt-12 sm:pb-20 lg:px-12 border-b-2 border-[#101010] overflow-x-clip">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-3 sm:mb-8 flex flex-nowrap items-center justify-between gap-2 sm:gap-3">
            <BackButton
              fallback="/"
              className="inline-flex items-center gap-1 sm:gap-2 border-[1.5px] sm:border-2 border-[#101010] bg-[#FFFFFF] px-2.5 py-1 sm:px-4 sm:py-2 text-[9px] sm:text-xs font-black uppercase tracking-[0.12em] sm:tracking-[0.18em] text-[#101010] pop-shadow-sm hover:bg-[#FFD83D] transition-colors shrink-0"
            >
              <ArrowLeft className="h-3 w-3 sm:h-4 sm:w-4" />
              Back
            </BackButton>

            {showAvailability && (
              <div className="inline-flex items-center gap-1.5 sm:gap-2 border-[1.5px] sm:border-2 border-[#101010] bg-[#FFFFFF] px-2 py-1 sm:px-3.5 sm:py-2 text-[8px] sm:text-[10px] font-black uppercase tracking-[0.1em] sm:tracking-[0.2em] pop-shadow-sm whitespace-nowrap truncate">
                <span className="h-1.5 w-1.5 sm:h-2.5 sm:w-2.5 rounded-full bg-[#2457FF] pop-pulse-scale shrink-0" />
                <span className="truncate">{availability}</span>
              </div>
            )}
          </div>

          <div className="grid gap-3 sm:gap-10 lg:grid-cols-[0.98fr_1.02fr] lg:items-start">
            {/* Left High-Trust Brief Column */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: POP_EASE.editorial }}
              className="space-y-2.5 sm:space-y-7"
            >
              <div className="border-[1.5px] sm:border-2 border-[#101010] bg-[#FFFFFF] p-3 sm:p-8 pop-shadow-md">
                <div className="inline-flex items-center gap-1 sm:gap-2 border border-[#101010] sm:border-2 bg-[#FFD83D] px-2 py-0.5 sm:px-3 sm:py-1 text-[8px] sm:text-[10px] font-black uppercase tracking-[0.16em] sm:tracking-[0.22em] text-[#101010]">
                  <Users className="h-2.5 w-2.5 sm:h-3.5 sm:w-3.5" />
                  Hire Request
                </div>
                <h1 className="mt-2 sm:mt-5 font-bold uppercase leading-[0.9] tracking-[-0.03em] text-[#101010] text-[clamp(1.35rem,6vw,2rem)] sm:text-[clamp(2.3rem,5.4vw,4.4rem)] break-words">
                  <span>HIRE RAHUL </span>
                  <span className="text-[#2457FF]">
                    <PopTypewriterText text="NOW." cursorColor="#FF3535" speedMs={75} immediate />
                  </span>
                </h1>
                <p className="mt-2 sm:mt-4 max-w-2xl text-[11px] sm:text-base font-medium leading-snug sm:leading-relaxed text-[#101010]/75 border-l-[3px] sm:border-l-4 border-[#FF3535] pl-2.5 sm:pl-4 line-clamp-2 sm:line-clamp-none">
                  For companies, founders, and teams hiring for web engineering, AI systems, design, or strategic digital execution. Share the scope and it lands straight in the admin inbox.
                </p>

                {/* Trust Badges */}
                <div className="mt-2.5 sm:mt-6 flex flex-wrap gap-1.5 sm:gap-2">
                  {trustBadges.map((badge, idx) => {
                    const Icon = badge.icon;
                    return (
                      <motion.span
                        key={badge.label}
                        initial={{ opacity: 0, y: 10, scale: 0.92 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ duration: 0.4, delay: 0.1 + idx * 0.08, ease: POP_EASE.editorial }}
                        className="inline-flex items-center gap-1 sm:gap-1.5 border border-[#101010] sm:border-2 px-2 py-0.5 sm:px-3 sm:py-1.5 text-[8px] sm:text-[10px] font-black uppercase tracking-[0.1em] sm:tracking-[0.16em] pop-shadow-sm"
                        style={{ backgroundColor: badge.color, color: badge.text }}
                      >
                        <Icon className="h-2.5 w-2.5 sm:h-3.5 sm:w-3.5 shrink-0" />
                        {badge.label}
                      </motion.span>
                    );
                  })}
                </div>
              </div>

              {/* 4 Scope Guide Cards — ultra-compact 4-in-a-row strip on mobile, full 2x2 on sm+ */}
              <div className="grid grid-cols-4 sm:grid-cols-2 gap-1.5 sm:gap-4">
                {[
                  { icon: Building2, title: 'Company / Client', short: 'Client', text: 'Add your organization details so the request is easy to track.', color: '#2457FF', textOn: '#FFFFFF' },
                  { icon: Briefcase, title: 'Project Scope', short: 'Scope', text: 'Describe the work, expected outcome, and collaboration style.', color: '#FF3535', textOn: '#FFFFFF' },
                  { icon: CalendarDays, title: 'Timeline', short: 'Timeline', text: 'Let me know if the work is urgent, flexible, or planned.', color: '#FFD83D', textOn: '#101010' },
                  { icon: DollarSign, title: 'Budget Range', short: 'Budget', text: 'Sharing a range helps match the request to the right solution.', color: '#101010', textOn: '#FFFFFF' },
                ].map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.45, delay: 0.14 + idx * 0.06, ease: POP_EASE.editorial }}
                      whileHover={{ y: -3 }}
                      className="border-[1.5px] sm:border-2 border-[#101010] bg-[#FFFFFF] p-2 sm:p-4 text-center sm:text-left pop-shadow-sm transition-shadow hover:shadow-[6px_6px_0px_#2457FF]"
                    >
                      <div
                        className="mx-auto sm:mx-0 inline-flex h-6 w-6 sm:h-9 sm:w-9 items-center justify-center border border-[#101010] sm:border-2"
                        style={{ backgroundColor: item.color, color: item.textOn }}
                      >
                        <Icon className="h-3 w-3 sm:h-4 sm:w-4" />
                      </div>
                      <h3 className="mt-1 sm:mt-3 text-[8px] sm:text-xs font-black uppercase tracking-[0.06em] sm:tracking-[0.12em] text-[#101010] leading-tight">
                        <span className="sm:hidden">{item.short}</span>
                        <span className="hidden sm:inline">{item.title}</span>
                      </h3>
                      <p className="hidden sm:block mt-1.5 text-sm leading-relaxed text-[#101010]/70">{item.text}</p>
                    </motion.div>
                  );
                })}
              </div>

              {/* Direct Email Copy + Location + Socials — hidden above form on mobile to keep form immediately visible */}
              <div className="hidden sm:block space-y-3">
                <div className="flex items-center justify-between gap-2 border-2 border-[#101010] bg-[#FFFFFF] p-3.5 sm:p-4 pop-shadow-sm">
                  <a
                    href={`mailto:${email}`}
                    className="flex min-w-0 items-center gap-3 font-bold text-sm hover:text-[#2457FF] transition-colors"
                  >
                    <Mail className="h-5 w-5 text-[#FF3535] shrink-0" />
                    <span className="truncate">{email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopyEmail(email)}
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
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2 border-2 border-[#101010] bg-[#F3F3F3] px-3.5 py-2 text-xs font-bold">
                    <MapPin className="h-4 w-4 text-[#2457FF] shrink-0" />
                    {location}
                  </div>
                  {socials.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {socials.map((s) => (
                        <a
                          key={s.label}
                          href={s.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 border-2 border-[#101010] bg-[#FFFFFF] px-3 py-2 text-[10px] font-black uppercase tracking-[0.16em] hover:bg-[#101010] hover:text-[#FFFFFF] transition-colors"
                        >
                          {s.label}
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </motion.section>

            {/* Right Animated Hire Form Card */}
            <div className="relative">
              <div
                aria-hidden="true"
                className="pointer-events-none hidden sm:block absolute -top-5 -right-5 h-16 w-16 bg-[#FFD83D] border-2 border-[#101010] pop-float-y z-0"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none hidden sm:block absolute -bottom-4 -left-4 h-10 w-10 rounded-full bg-[#FF3535] border-2 border-[#101010] pop-spin-slow z-0"
              />

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.62, delay: 0.08, ease: POP_EASE.editorial }}
                className="relative z-10 border-2 border-[#101010] bg-[#FFFFFF] pop-shadow-blue"
              >
                {/* Header Strip */}
                <div className="flex items-center justify-between border-b-[1.5px] sm:border-b-2 border-[#101010] bg-[#101010] px-3 sm:px-8 py-2 sm:py-3.5 text-[#FFFFFF]">
                  <div className="flex items-center gap-2 text-[9px] sm:text-[10px] font-black uppercase tracking-[0.18em] sm:tracking-[0.22em]">
                    <span className="h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full bg-[#FF3535] pop-pulse-scale" />
                    <span>PROJECT BRIEF / HIRE FORM</span>
                  </div>
                  <span className="hidden sm:inline text-[10px] font-bold uppercase tracking-[0.2em] text-[#FFD83D]">
                    SECURE INBOX
                  </span>
                </div>

                <form onSubmit={handleSubmit} className="bg-[#F3F3F3] p-3 sm:p-8">
                  <AnimatePresence>
                    {status && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -6 }}
                        className={`mb-3 sm:mb-5 flex items-center gap-2 border-2 border-[#101010] px-3 sm:px-4 py-2 sm:py-3 text-[10px] sm:text-xs font-black uppercase tracking-[0.12em] pop-shadow-sm ${status.type === 'success' ? 'bg-[#FFD83D] text-[#101010]' : 'bg-[#FF3535] text-[#FFFFFF]'}`}
                      >
                        {status.type === 'success' && <CheckCircle2 className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" />}
                        <span>{status.message}</span>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="grid grid-cols-2 gap-2 sm:gap-4">
                    {[
                      { id: 'pop-hire-full-name', label: 'Full Name *', value: formData.fullName, key: 'fullName', placeholder: 'Your name', type: 'text', required: true },
                      { id: 'pop-hire-company', label: 'Company / Org', value: formData.companyName, key: 'companyName', placeholder: 'Company name', type: 'text', required: false },
                      { id: 'pop-hire-email', label: 'Email *', value: formData.email, key: 'email', placeholder: 'name@company.com', type: 'email', required: true },
                      { id: 'pop-hire-phone', label: 'Phone', value: formData.phone, key: 'phone', placeholder: 'Optional', type: 'text', required: false },
                      { id: 'pop-hire-website', label: 'Website', value: formData.website, key: 'website', placeholder: 'https://...', type: 'text', required: false },
                      { id: 'pop-hire-role', label: 'Role Needed', value: formData.role, key: 'role', placeholder: 'Developer / AI', type: 'text', required: false },
                    ].map((f) => (
                      <div key={f.id}>
                        <label htmlFor={f.id} className="mb-1 sm:mb-1.5 block text-[8.5px] sm:text-[10px] font-black uppercase tracking-[0.12em] sm:tracking-[0.18em] text-[#101010]">
                          {f.label}
                        </label>
                        <input
                          id={f.id}
                          type={f.type}
                          value={f.value}
                          onChange={(e) => handleChange(f.key, e.target.value)}
                          placeholder={f.placeholder}
                          required={f.required}
                          className={popInputCls}
                        />
                      </div>
                    ))}

                    <div>
                      <label htmlFor="pop-hire-project-type" className="mb-1 sm:mb-1.5 block text-[8.5px] sm:text-[10px] font-black uppercase tracking-[0.12em] sm:tracking-[0.18em] text-[#101010]">Project Type</label>
                      <select
                        id="pop-hire-project-type"
                        value={formData.projectType}
                        onChange={(e) => handleChange('projectType', e.target.value)}
                        className={popInputCls}
                      >
                        {PROJECT_TYPES.map((type) => <option key={type} value={type}>{type}</option>)}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="pop-hire-timeline" className="mb-1 sm:mb-1.5 block text-[8.5px] sm:text-[10px] font-black uppercase tracking-[0.12em] sm:tracking-[0.18em] text-[#101010]">Timeline</label>
                      <select
                        id="pop-hire-timeline"
                        value={formData.timeline}
                        onChange={(e) => handleChange('timeline', e.target.value)}
                        className={popInputCls}
                      >
                        {TIMELINES.map((timeline) => <option key={timeline} value={timeline}>{timeline}</option>)}
                      </select>
                    </div>

                    <div className="col-span-2">
                      <label htmlFor="pop-hire-budget" className="mb-1 sm:mb-1.5 block text-[8.5px] sm:text-[10px] font-black uppercase tracking-[0.12em] sm:tracking-[0.18em] text-[#101010]">Budget Range</label>
                      <input
                        id="pop-hire-budget"
                        value={formData.budget}
                        onChange={(e) => handleChange('budget', e.target.value)}
                        placeholder="E.g. $500 - $2,000 or negotiable"
                        className={popInputCls}
                      />
                    </div>

                    <div className="col-span-2">
                      <label htmlFor="pop-hire-description" className="mb-1 sm:mb-1.5 block text-[8.5px] sm:text-[10px] font-black uppercase tracking-[0.12em] sm:tracking-[0.18em] text-[#101010]">Project Description *</label>
                      <textarea
                        id="pop-hire-description"
                        rows={3}
                        value={formData.description}
                        onChange={(e) => handleChange('description', e.target.value)}
                        placeholder="Describe your project goals and expectations..."
                        required
                        className={`${popInputCls} sm:min-h-[120px] resize-none`}
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="group mt-3 sm:mt-6 inline-flex w-full min-h-[40px] sm:min-h-[52px] items-center justify-center gap-2 border-2 border-[#101010] bg-[#101010] px-5 py-2.5 sm:px-6 sm:py-3.5 text-[10px] sm:text-xs font-black uppercase tracking-[0.18em] sm:tracking-[0.2em] text-[#FFFFFF] pop-shadow-yellow hover:bg-[#FF3535] disabled:opacity-60 transition-colors cursor-pointer"
                  >
                    <span>{loading ? 'Sending Request...' : 'Submit Hire Request'}</span>
                    <Send className="h-3.5 w-3.5 sm:h-4 sm:w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5" />
                  </button>
                </form>
              </motion.div>
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_15%_10%,rgba(235,216,188,0.6)_0%,transparent_30%),radial-gradient(circle_at_85%_15%,rgba(196,168,132,0.25)_0%,transparent_28%),linear-gradient(140deg,#fbf7f0_0%,#f4eadb_52%,#ede0cf_100%)] px-4 pb-16 pt-28 text-[#2f241b] sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <BackButton fallback="/" className="inline-flex items-center gap-2 rounded-full border border-[#7a5f47]/12 bg-white px-4 py-2 text-sm font-semibold text-[#5f4a38] backdrop-blur transition hover:bg-[#f7efe4]">
          <ArrowLeft className="h-4 w-4" />
          Back
        </BackButton>

        <div className="mt-8 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
          <motion.section
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl border border-[#7a5f47]/12 bg-white/90 p-6 shadow-2xl backdrop-blur-xl sm:p-8"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#7a5f47]/12 bg-[#fbf7f0] px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#7a5f47]">
              <Users className="h-3.5 w-3.5" />
              Hire Request
            </div>
            <h1 className="mt-4 text-4xl font-black leading-tight text-[#2f241b] md:text-5xl">Hire Rahul for your next project</h1>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#6a5846] md:text-base">
              This page is designed for companies, founders, and individuals who want to hire for web development,
              AI, design, content-driven work, or strategic digital execution. Share the project scope and I&apos;ll
              review it directly from the admin inbox.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                { icon: Building2, title: 'Company / Client', text: 'Add your organization details so the request is easy to track.' },
                { icon: Briefcase, title: 'Project Scope', text: 'Describe the work, expected outcome, and the type of collaboration.' },
                { icon: CalendarDays, title: 'Timeline', text: 'Let me know if the work is urgent, flexible, or planned.' },
                { icon: DollarSign, title: 'Budget Range', text: 'Sharing a range helps match the request to the right solution.' },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="rounded-2xl border border-[#7a5f47]/10 bg-white p-4 shadow-lg">
                    <Icon className="h-5 w-5 text-[#8d6b4e]" />
                    <h3 className="mt-3 text-sm font-bold text-[#2f241b]">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#6a5846]">{item.text}</p>
                  </div>
                );
              })}
            </div>
          </motion.section>

          <motion.form
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05 }}
            onSubmit={handleSubmit}
            className="rounded-3xl border border-[#7a5f47]/12 bg-white p-5 shadow-2xl sm:p-8"
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-black text-[#2f241b]">Hire Form</h2>
                <p className="mt-1 text-sm text-[#6a5846]">Fill in the fields below to submit a proper hiring request.</p>
              </div>
              <Mail className="h-10 w-10 rounded-2xl bg-[#f7efe4] p-2 text-[#8d6b4e]" />
            </div>

            {status && (
              <div className={`mt-5 rounded-2xl border px-4 py-3 text-sm ${status.type === 'success' ? 'border-[#c4a884]/30 bg-[#f7efe4] text-[#5f4a38]' : 'border-red-200 bg-red-50 text-red-800'}`}>
                {status.message}
              </div>
            )}

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <Field id="hire-full-name" label="Full Name" icon={Users} value={formData.fullName} onChange={(v) => handleChange('fullName', v)} placeholder="Your name" required />
              <Field id="hire-company" label="Company / Organization" icon={Building2} value={formData.companyName} onChange={(v) => handleChange('companyName', v)} placeholder="Company name" />
              <Field id="hire-email" label="Email" icon={Mail} value={formData.email} onChange={(v) => handleChange('email', v)} placeholder="name@company.com" type="email" required />
              <Field id="hire-phone" label="Phone" icon={Phone} value={formData.phone} onChange={(v) => handleChange('phone', v)} placeholder="Optional phone number" />
              <Field id="hire-website" label="Website" icon={Globe} value={formData.website} onChange={(v) => handleChange('website', v)} placeholder="https://..." />
              <Field id="hire-role" label="Role / Title Needed" icon={Briefcase} value={formData.role} onChange={(v) => handleChange('role', v)} placeholder="E.g. Developer, Designer" />

              <div>
                <label htmlFor="hire-project-type" className="mb-2 block text-sm font-semibold text-[#2f241b]">Project Type</label>
                <select
                  id="hire-project-type"
                  value={formData.projectType}
                  onChange={(e) => handleChange('projectType', e.target.value)}
                  className="w-full rounded-2xl border border-[#7a5f47]/12 bg-[#fbf7f0] px-4 py-3 text-sm text-[#2f241b] outline-none transition focus:border-[#8d6b4e] focus:bg-white focus:ring-2 focus:ring-[#c4a884]/20"
                >
                  {PROJECT_TYPES.map((type) => <option key={type} value={type}>{type}</option>)}
                </select>
              </div>

              <div>
                <label htmlFor="hire-timeline" className="mb-2 block text-sm font-semibold text-[#2f241b]">Timeline</label>
                <select
                  id="hire-timeline"
                  value={formData.timeline}
                  onChange={(e) => handleChange('timeline', e.target.value)}
                  className="w-full rounded-2xl border border-[#7a5f47]/12 bg-[#fbf7f0] px-4 py-3 text-sm text-[#2f241b] outline-none transition focus:border-[#8d6b4e] focus:bg-white focus:ring-2 focus:ring-[#c4a884]/20"
                >
                  {TIMELINES.map((timeline) => <option key={timeline} value={timeline}>{timeline}</option>)}
                </select>
              </div>

              <div className="md:col-span-2">
                <label htmlFor="hire-budget" className="mb-2 block text-sm font-semibold text-[#2f241b]">Budget Range</label>
                <input
                  id="hire-budget"
                  value={formData.budget}
                  onChange={(e) => handleChange('budget', e.target.value)}
                  placeholder="Example: ₹50,000 - ₹1,00,000"
                  className="w-full rounded-2xl border border-[#7a5f47]/12 bg-[#fbf7f0] px-4 py-3 text-sm text-[#2f241b] outline-none transition focus:border-[#8d6b4e] focus:bg-white focus:ring-2 focus:ring-[#c4a884]/20"
                />
              </div>

              <div className="md:col-span-2">
                <label htmlFor="hire-description" className="mb-2 block text-sm font-semibold text-[#2f241b]">Project Description</label>
                <textarea
                  id="hire-description"
                  rows={6}
                  value={formData.description}
                  onChange={(e) => handleChange('description', e.target.value)}
                  placeholder="Tell me what you need built, the goals, audience, constraints, and any key features."
                  className="w-full resize-none rounded-2xl border border-[#7a5f47]/12 bg-[#fbf7f0] px-4 py-3 text-sm text-[#2f241b] outline-none transition focus:border-[#8d6b4e] focus:bg-white focus:ring-2 focus:ring-[#c4a884]/20"
                />
              </div>

              <div className="md:col-span-2">
                <label className="mb-2 block text-sm font-semibold text-[#2f241b]">Preferred Contact Method</label>
                <div className="flex flex-wrap gap-3">
                  {['email', 'phone', 'whatsapp'].map((method) => (
                    <button
                      key={method}
                      type="button"
                      onClick={() => handleChange('preferredContact', method)}
                      className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${formData.preferredContact === method ? 'border-[#8d6b4e] bg-[#f7efe4] text-[#5f4a38]' : 'border-[#7a5f47]/12 bg-white text-[#6a5846] hover:bg-[#fbf7f0]'}`}
                    >
                      {method.charAt(0).toUpperCase() + method.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-6 w-full rounded-2xl bg-[#8d6b4e] px-5 py-4 text-sm font-bold text-[#fffaf3] shadow-lg transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? 'Sending request...' : 'Submit Hiring Request'}
            </button>
          </motion.form>
        </div>
      </div>
    </main>
  );
}

function Field({ id, label, icon: Icon, value, onChange, placeholder, type = 'text', required = false }: {
  id: string;
  label: string;
  icon: ComponentType<{ className?: string }>;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold text-[#2f241b]">{label}</label>
      <div className="relative">
        <Icon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8d6b4e]" />
        <input
          id={id}
          type={type}
          required={required}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full rounded-2xl border border-[#7a5f47]/12 bg-[#fbf7f0] px-10 py-3 text-sm text-[#2f241b] outline-none transition focus:border-[#8d6b4e] focus:bg-white focus:ring-2 focus:ring-[#c4a884]/20"
        />
      </div>
    </div>
  );
}
