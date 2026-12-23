"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import type { ComponentType, FormEvent } from "react";
import { BackButton } from "@/app/components/NavigationContext";
import { ArrowLeft, Building2, Briefcase, CalendarDays, Mail, Phone, Globe, DollarSign, Users, Send } from "lucide-react";
import { usePortfolioContent } from "@/app/components/PortfolioContentProvider";
import { getActiveThemeMode } from "@/app/lib/themeResolver";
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

  if (isPopArt) {
    const popInputCls =
      "w-full border-2 border-[#101010] bg-[#FFFFFF] px-4 py-3 text-base sm:text-sm font-bold text-[#101010] placeholder:text-[#101010]/40 outline-none transition focus:bg-[#FFD83D]/15 focus:shadow-[4px_4px_0px_#2457FF]";

    return (
      <main className="popart-root min-h-screen px-4 pb-20 pt-10 sm:px-6 sm:pt-14 lg:px-12 border-b-2 border-[#101010]">
        <div className="mx-auto max-w-[1400px]">
          <BackButton
            fallback="/"
            className="mb-8 inline-flex items-center gap-2 border-2 border-[#101010] bg-[#FFFFFF] px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-[#101010] pop-shadow-sm hover:bg-[#FFD83D] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </BackButton>

          <div className="grid gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:items-start">
            <motion.section
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="border-2 border-[#101010] bg-[#FFFFFF] p-6 sm:p-8 pop-shadow-md"
            >
              <div className="inline-flex items-center gap-2 border-2 border-[#101010] bg-[#FFD83D] px-3 py-1 text-[10px] font-black uppercase tracking-[0.22em] text-[#101010]">
                <Users className="h-3.5 w-3.5" />
                Hire Request
              </div>
              <h1 className="mt-5 font-bold uppercase leading-[0.9] tracking-[-0.035em] text-[#101010] text-[clamp(2.2rem,5.2vw,4.2rem)] break-words">
                <span>HIRE RAHUL </span>
                <span className="text-[#2457FF]">
                  <PopTypewriterText text="NOW." cursorColor="#FF3535" speedMs={75} immediate />
                </span>
              </h1>
              <p className="mt-4 max-w-2xl text-sm sm:text-base font-medium leading-relaxed text-[#101010]/75">
                For companies, founders, and teams hiring for web engineering, AI systems, design, or strategic digital execution. Share the scope below and it goes straight to the admin inbox.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {[
                  { icon: Building2, title: 'Company / Client', text: 'Add your organization details so the request is easy to track.', color: '#2457FF', textOn: '#FFFFFF' },
                  { icon: Briefcase, title: 'Project Scope', text: 'Describe the work, expected outcome, and collaboration style.', color: '#FF3535', textOn: '#FFFFFF' },
                  { icon: CalendarDays, title: 'Timeline', text: 'Let me know if the work is urgent, flexible, or planned.', color: '#FFD83D', textOn: '#101010' },
                  { icon: DollarSign, title: 'Budget Range', text: 'Sharing a range helps match the request to the right solution.', color: '#101010', textOn: '#FFFFFF' },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.title} className="border-2 border-[#101010] bg-[#F3F3F3] p-4 pop-shadow-sm">
                      <div
                        className="inline-flex h-9 w-9 items-center justify-center border-2 border-[#101010]"
                        style={{ backgroundColor: item.color, color: item.textOn }}
                      >
                        <Icon className="h-4 w-4" />
                      </div>
                      <h3 className="mt-3 text-sm font-black uppercase tracking-[0.08em] text-[#101010]">{item.title}</h3>
                      <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#101010]/70">{item.text}</p>
                    </div>
                  );
                })}
              </div>
            </motion.section>

            <motion.form
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.06 }}
              onSubmit={handleSubmit}
              className="border-2 border-[#101010] bg-[#F3F3F3] p-5 sm:p-8 pop-shadow-blue"
            >
              <div className="flex items-center justify-between gap-4 border-b-2 border-[#101010] pb-4">
                <div>
                  <h2 className="text-2xl font-bold uppercase tracking-[-0.02em] text-[#101010]">Hire Form</h2>
                  <p className="mt-1 text-xs sm:text-sm font-medium text-[#101010]/65">Submit your project details below.</p>
                </div>
                <div className="flex h-11 w-11 items-center justify-center border-2 border-[#101010] bg-[#2457FF] text-[#FFFFFF]">
                  <Mail className="h-5 w-5" />
                </div>
              </div>

              {status && (
                <div className={`mt-5 border-2 border-[#101010] px-4 py-3 text-xs font-black uppercase tracking-[0.12em] ${status.type === 'success' ? 'bg-[#FFD83D] text-[#101010]' : 'bg-[#FF3535] text-[#FFFFFF]'}`}>
                  {status.message}
                </div>
              )}

              <div className="mt-6 grid gap-4 md:grid-cols-2">
                {[
                  { id: 'pop-hire-full-name', label: 'Full Name *', value: formData.fullName, key: 'fullName', placeholder: 'Your name', type: 'text', required: true },
                  { id: 'pop-hire-company', label: 'Company / Organization', value: formData.companyName, key: 'companyName', placeholder: 'Company name', type: 'text', required: false },
                  { id: 'pop-hire-email', label: 'Email *', value: formData.email, key: 'email', placeholder: 'name@company.com', type: 'email', required: true },
                  { id: 'pop-hire-phone', label: 'Phone', value: formData.phone, key: 'phone', placeholder: 'Optional phone number', type: 'text', required: false },
                  { id: 'pop-hire-website', label: 'Website', value: formData.website, key: 'website', placeholder: 'https://...', type: 'text', required: false },
                  { id: 'pop-hire-role', label: 'Role / Title Needed', value: formData.role, key: 'role', placeholder: 'E.g. Developer, Designer', type: 'text', required: false },
                ].map((f) => (
                  <div key={f.id}>
                    <label htmlFor={f.id} className="mb-1.5 block text-[10px] font-black uppercase tracking-[0.18em] text-[#101010]">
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
                  <label htmlFor="pop-hire-project-type" className="mb-1.5 block text-[10px] font-black uppercase tracking-[0.18em] text-[#101010]">Project Type</label>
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
                  <label htmlFor="pop-hire-timeline" className="mb-1.5 block text-[10px] font-black uppercase tracking-[0.18em] text-[#101010]">Timeline</label>
                  <select
                    id="pop-hire-timeline"
                    value={formData.timeline}
                    onChange={(e) => handleChange('timeline', e.target.value)}
                    className={popInputCls}
                  >
                    {TIMELINES.map((timeline) => <option key={timeline} value={timeline}>{timeline}</option>)}
                  </select>
                </div>

                <div className="md:col-span-2">
                  <label htmlFor="pop-hire-budget" className="mb-1.5 block text-[10px] font-black uppercase tracking-[0.18em] text-[#101010]">Budget Range</label>
                  <input
                    id="pop-hire-budget"
                    value={formData.budget}
                    onChange={(e) => handleChange('budget', e.target.value)}
                    placeholder="E.g. $500 - $2,000 or negotiable"
                    className={popInputCls}
                  />
                </div>

                <div className="md:col-span-2">
                  <label htmlFor="pop-hire-description" className="mb-1.5 block text-[10px] font-black uppercase tracking-[0.18em] text-[#101010]">Project Description *</label>
                  <textarea
                    id="pop-hire-description"
                    rows={5}
                    value={formData.description}
                    onChange={(e) => handleChange('description', e.target.value)}
                    placeholder="Describe your project goals, deliverables, and expectations..."
                    required
                    className={`${popInputCls} resize-none`}
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="mt-6 inline-flex w-full min-h-[50px] items-center justify-center gap-2 border-2 border-[#101010] bg-[#101010] px-6 py-3.5 text-xs font-black uppercase tracking-[0.2em] text-[#FFFFFF] pop-shadow-yellow hover:bg-[#FF3535] disabled:opacity-60 transition-colors cursor-pointer"
              >
                {loading ? 'Sending Request...' : 'Submit Hire Request'}
                <Send className="h-4 w-4" />
              </button>
            </motion.form>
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
