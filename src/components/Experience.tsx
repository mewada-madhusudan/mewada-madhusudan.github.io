import { useState } from 'react';
import { Building2, Calendar, MapPin } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

const DOMAINS = ['All', 'Banking & FinTech', 'AI & Automation', 'Cloud & Data'] as const;

export function Experience() {
  const [filter, setFilter] = useState<(typeof DOMAINS)[number]>('All');

  const items =
    filter === 'All'
      ? PORTFOLIO_DATA.experience
      : PORTFOLIO_DATA.experience.filter((item) => item.domain === filter);

  return (
    <section
      id="experience"
      className="border-y border-slate-200/80 bg-white/70 py-16 dark:border-slate-800/80 dark:bg-slate-900/40 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-700 dark:text-blue-400">
              Career Progression (2018 – Present)
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              Work Experience
            </h2>
          </div>

          {/* Domain Filter Pills */}
          <div className="no-print flex flex-wrap gap-2">
            {DOMAINS.map((domain) => {
              const count =
                domain === 'All'
                  ? PORTFOLIO_DATA.experience.length
                  : PORTFOLIO_DATA.experience.filter((item) => item.domain === domain).length;
              return (
                <button
                  key={domain}
                  type="button"
                  onClick={() => setFilter(domain)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    filter === domain
                      ? 'bg-slate-900 text-white shadow-sm dark:bg-blue-600'
                      : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  {domain} <span className="ml-1 opacity-65">({count})</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="relative space-y-6 before:absolute before:bottom-2 before:left-3.5 before:top-2 before:w-px before:bg-slate-200 dark:before:bg-slate-800 sm:before:left-5">
          {items.map((role) => (
            <div key={role.id} className="print-break-inside-avoid relative pl-10 sm:pl-14">
              <span
                className={`absolute left-2 top-6 h-3.5 w-3.5 rounded-full border-2 border-white dark:border-slate-950 sm:left-3.5 ${
                  role.current
                    ? 'bg-emerald-500 ring-4 ring-emerald-500/20'
                    : 'bg-blue-600'
                }`}
              />

              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6">
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                        {role.role}
                      </h3>
                      {role.current && (
                        <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                          Current
                        </span>
                      )}
                    </div>
                    <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-600 dark:text-slate-300">
                      <span className="inline-flex items-center gap-1.5 font-semibold text-blue-700 dark:text-blue-400">
                        <Building2 className="h-4 w-4" />
                        {role.company}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                        <MapPin className="h-3.5 w-3.5" />
                        {role.location}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 font-mono text-xs font-medium text-slate-500 dark:text-slate-400">
                    <Calendar className="h-3.5 w-3.5" />
                    <span>{role.duration}</span>
                  </div>
                </div>

                {role.summary && (
                  <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
                    {role.summary}
                  </p>
                )}

                <ul className="mt-4 space-y-2">
                  {role.highlights.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600 dark:bg-blue-400" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {role.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[11px] text-slate-600 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
