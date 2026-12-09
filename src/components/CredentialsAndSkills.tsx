import { useEffect, useState } from 'react';
import { Award, ExternalLink, GraduationCap, ShieldCheck, X } from 'lucide-react';
import { CertificateImage, PORTFOLIO_DATA } from '../data/portfolioData';

export function CredentialsAndSkills() {
  const [lightbox, setLightbox] = useState<CertificateImage | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <section
      id="credentials"
      className="border-t border-slate-200/80 bg-white/70 py-16 dark:border-slate-800/80 dark:bg-slate-900/40 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Skills Matrix */}
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-700 dark:text-blue-400">
            Technical Stack
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
            Core Competencies & Platforms
          </h2>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PORTFOLIO_DATA.skillPillars.map((pillar) => (
              <div
                key={pillar.title}
                className="print-break-inside-avoid rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
              >
                <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                  {pillar.title}
                </h3>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {pillar.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-slate-200 bg-slate-50 px-2 py-1 font-mono text-[11px] text-slate-700 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Verified IBM Credly Badges + Certificate Gallery */}
        <div className="mt-16 grid gap-10 lg:grid-cols-12">
          {/* IBM Credly List */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-blue-700 dark:text-blue-400" />
              <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                Verified IBM ML Credentials
              </h3>
            </div>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Click any badge to verify directly on Credly.
            </p>

            <div className="mt-4 space-y-2.5">
              {PORTFOLIO_DATA.credlyBadges.map((badge) => (
                <a
                  key={badge.url}
                  href={badge.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm shadow-sm transition hover:border-blue-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-700"
                >
                  <div>
                    <p className="font-semibold text-slate-800 dark:text-slate-200">
                      {badge.name}
                    </p>
                    <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                      {badge.issuer} · {badge.year}
                    </p>
                  </div>
                  <ExternalLink className="h-4 w-4 shrink-0 text-slate-400" />
                </a>
              ))}
            </div>
          </div>

          {/* Real Certificate Images */}
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2">
              <Award className="h-5 w-5 text-blue-700 dark:text-blue-400" />
              <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                Technical Certifications
              </h3>
            </div>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Select a certificate to inspect full credentials.
            </p>

            <div className="mt-4 grid grid-cols-2 gap-3.5 sm:grid-cols-3">
              {PORTFOLIO_DATA.certificateImages.map((cert) => (
                <button
                  key={cert.title}
                  type="button"
                  onClick={() => setLightbox(cert)}
                  className="group overflow-hidden rounded-xl border border-slate-200 bg-white text-left shadow-sm transition hover:border-blue-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-slate-100 dark:bg-slate-800">
                    <img
                      src={cert.image}
                      alt={cert.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-2.5">
                    <p className="truncate text-xs font-semibold text-slate-900 dark:text-white">
                      {cert.title}
                    </p>
                    <p className="truncate font-mono text-[10px] text-slate-500 dark:text-slate-400">
                      {cert.category}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Education */}
        <div className="mt-16">
          <div className="flex items-center gap-2">
            <GraduationCap className="h-5 w-5 text-blue-700 dark:text-blue-400" />
            <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              Education
            </h3>
          </div>

          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {PORTFOLIO_DATA.education.map((edu) => (
              <div
                key={edu.institution}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex items-start justify-between gap-2">
                  <h4 className="font-display text-base font-bold text-slate-900 dark:text-white">
                    {edu.degree}
                  </h4>
                  <span className="shrink-0 rounded-md bg-blue-50 px-2 py-0.5 font-mono text-xs font-semibold text-blue-800 dark:bg-blue-950/60 dark:text-blue-300">
                    {edu.score}
                  </span>
                </div>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                  {edu.institution}
                </p>
                <p className="mt-1 font-mono text-xs text-slate-500 dark:text-slate-400">
                  {edu.duration}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Certificate Lightbox */}
      {lightbox && (
        <div
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
          onClick={() => setLightbox(null)}
        >
          <div
            className="relative max-w-3xl overflow-hidden rounded-2xl border border-slate-700 bg-white shadow-2xl dark:bg-slate-900"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3 dark:border-slate-800">
              <div>
                <p className="font-display text-sm font-bold text-slate-900 dark:text-white">
                  {lightbox.title}
                </p>
                <p className="font-mono text-xs text-slate-500">{lightbox.issuer}</p>
              </div>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Close certificate preview"
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <img
              src={lightbox.image}
              alt={lightbox.title}
              className="max-h-[78vh] w-full object-contain bg-slate-100 dark:bg-slate-950"
            />
          </div>
        </div>
      )}
    </section>
  );
}
