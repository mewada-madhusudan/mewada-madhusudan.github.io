import { useState } from 'react';
import {
  Check,
  Copy,
  FileDown,
  Github,
  Linkedin,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export function Hero() {
  const [copied, setCopied] = useState(false);
  const { personal, impactMetrics, trustedCompanies } = PORTFOLIO_DATA;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${personal.email}`;
    }
  };

  return (
    <section className="bg-grid-pattern relative overflow-hidden border-b border-slate-200/80 dark:border-slate-800/80">
      {/* Subtle Ambient Glow */}
      <div className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl dark:bg-blue-500/15" />

      <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pb-20 sm:pt-16">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Left Column: Executive Pitch */}
          <div className="lg:col-span-8">
            <div className="mb-5 inline-flex flex-wrap items-center gap-2 rounded-full border border-blue-200 bg-white/90 px-3.5 py-1 text-xs font-medium text-blue-800 shadow-sm backdrop-blur dark:border-blue-900/60 dark:bg-slate-900/80 dark:text-blue-300">
              <Sparkles className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
              <span>
                {personal.role} @ <strong>{personal.company}</strong>
              </span>
              <span className="text-blue-300 dark:text-blue-700">•</span>
              <span className="inline-flex items-center gap-1 text-slate-600 dark:text-slate-300">
                <MapPin className="h-3 w-3" /> Bengaluru, India
              </span>
            </div>

            <h1 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:leading-[1.12]">
              Architecting{' '}
              <span className="bg-gradient-to-r from-blue-700 via-indigo-700 to-emerald-600 bg-clip-text text-transparent dark:from-blue-400 dark:via-indigo-400 dark:to-emerald-400">
                Production AI
              </span>
              , Fraud Intelligence & Enterprise Automation.
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
              {personal.subheadline}
            </p>

            {/* Primary Recruiter CTAs */}
            <div className="no-print mt-8 flex flex-wrap items-center gap-3">
              <a
                href={personal.resumePdf}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-blue-700/20 transition hover:-translate-y-0.5 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500"
              >
                <FileDown className="h-4 w-4" />
                <span>Download Resume (PDF)</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-800 shadow-sm transition hover:-translate-y-0.5 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-600" />
                    <span>Email Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-slate-500" />
                    <span>{personal.email}</span>
                  </>
                )}
              </button>

              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-medium text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-400 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-blue-500"
              >
                <Linkedin className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>

              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-medium text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-slate-500 hover:text-slate-950 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-500"
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          {/* Right Column: Executive Portrait */}
          <div className="flex justify-center lg:col-span-4 lg:justify-end">
            <div className="relative w-56 sm:w-64 lg:w-72">
              <div className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-blue-600/20 via-indigo-500/10 to-emerald-500/20 blur-xl" />
              <div className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-2 shadow-xl shadow-slate-900/10 dark:border-slate-800 dark:bg-slate-900">
                <img
                  src={personal.avatar}
                  alt={personal.name}
                  className="aspect-[4/4.4] w-full rounded-xl object-cover object-top"
                />
                <div className="mt-2.5 flex items-center justify-between px-1 pb-1">
                  <div>
                    <p className="font-display text-sm font-bold text-slate-900 dark:text-white">
                      {personal.name}
                    </p>
                    <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                      B.E. Computer Science · 7+ Yrs
                    </p>
                  </div>
                  <span
                    title="Active"
                    className="inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500 ring-4 ring-emerald-500/20"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4-Metric Impact Strip */}
        <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {impactMetrics.map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-slate-200/90 bg-white/95 p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/90 dark:hover:border-blue-800 sm:p-5"
            >
              <p className="font-mono text-2xl font-bold tracking-tight text-blue-700 dark:text-blue-400 sm:text-3xl">
                {item.value}
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
                {item.label}
              </p>
              <p className="mt-1 text-xs leading-snug text-slate-500 dark:text-slate-400">
                {item.context}
              </p>
            </div>
          ))}
        </div>

        {/* Company Pedigree Strip */}
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-slate-200/80 pt-6 dark:border-slate-800/80">
          <span className="font-mono text-xs uppercase tracking-wider text-slate-400">
            Experience Across
          </span>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {trustedCompanies.map((company) => (
              <span
                key={company}
                className="font-display text-sm font-semibold text-slate-700 dark:text-slate-300"
              >
                {company}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
