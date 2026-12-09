import { useEffect, useState } from 'react';
import {
  Bot,
  Code2,
  ExternalLink,
  GitFork,
  Github,
  Globe,
  LayoutGrid,
  Lock,
  RefreshCw,
  Star,
  Workflow,
} from 'lucide-react';
import { FeaturedProject, PORTFOLIO_DATA } from '../data/portfolioData';

interface LiveRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  fork: boolean;
}

const CATEGORIES = ['All', 'AI & LLMs', 'Data & ETL', 'Desktop & UI', 'Full-Stack'] as const;

const LANG_COLORS: Record<string, string> = {
  Python: 'bg-blue-500',
  TypeScript: 'bg-sky-500',
  JavaScript: 'bg-amber-400',
  HTML: 'bg-orange-500',
  CSS: 'bg-indigo-500',
};

function CategoryIcon({ category }: { category: FeaturedProject['category'] }) {
  switch (category) {
    case 'Data & ETL':
      return <Workflow className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />;
    case 'AI & LLMs':
      return <Bot className="h-4 w-4 text-blue-600 dark:text-blue-400" />;
    case 'Desktop & UI':
      return <LayoutGrid className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />;
    case 'Full-Stack':
      return <Globe className="h-4 w-4 text-amber-600 dark:text-amber-400" />;
    default:
      return <Code2 className="h-4 w-4 text-blue-600" />;
  }
}

function formatUpdated(iso: string) {
  try {
    return new Date(iso).toLocaleDateString('en-US', {
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return '';
  }
}

export function GitHubShowcase() {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('All');
  const [liveRepos, setLiveRepos] = useState<LiveRepo[]>([]);
  const [loadingLive, setLoadingLive] = useState(true);
  const [liveError, setLiveError] = useState(false);

  const fetchRepos = () => {
    setLoadingLive(true);
    setLiveError(false);
    fetch(
      `https://api.github.com/users/${PORTFOLIO_DATA.personal.githubUsername}/repos?sort=updated&per_page=15`,
      { headers: { Accept: 'application/vnd.github+json' } }
    )
      .then((res) => {
        if (!res.ok) throw new Error('GitHub API limit or error');
        return res.json();
      })
      .then((data: LiveRepo[]) => {
        if (!Array.isArray(data)) throw new Error('Unexpected response');
        const filtered = data
          .filter((r) => !r.fork && r.name !== `${PORTFOLIO_DATA.personal.githubUsername}.github.io`)
          .slice(0, 6);
        setLiveRepos(filtered);
        setLoadingLive(false);
      })
      .catch(() => {
        setLiveError(true);
        setLoadingLive(false);
      });
  };

  useEffect(() => {
    fetchRepos();
  }, []);

  const projects =
    category === 'All'
      ? PORTFOLIO_DATA.featuredProjects
      : PORTFOLIO_DATA.featuredProjects.filter((p) => p.category === category);

  return (
    <section id="github" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-700 dark:text-blue-400">
              Products, Open Source & Applied R&D
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              Featured Projects & GitHub Builds
            </h2>
          </div>

          <a
            href={PORTFOLIO_DATA.personal.github}
            target="_blank"
            rel="noopener noreferrer"
            className="no-print inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 shadow-sm transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <Github className="h-4 w-4" />
            <span>Explore 45+ Public Repos</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Category Filter Tabs */}
        <div className="no-print mb-8 flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const count =
              cat === 'All'
                ? PORTFOLIO_DATA.featuredProjects.length
                : PORTFOLIO_DATA.featuredProjects.filter((p) => p.category === cat).length;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                  category === cat
                    ? 'bg-slate-900 text-white shadow-sm dark:bg-blue-600'
                    : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                {cat} <span className="ml-1 opacity-65">({count})</span>
              </button>
            );
          })}
        </div>

        {/* Project Cards Grid */}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => {
            const cardInner = (
              <div className="flex h-full flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-md bg-slate-100 px-2.5 py-1 font-mono text-[11px] font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                      <CategoryIcon category={project.category} />
                      <span>{project.badge}</span>
                    </span>
                    <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                      {project.language}
                    </span>
                  </div>

                  <h3 className="mt-3.5 font-display text-lg font-bold text-slate-900 group-hover:text-blue-700 dark:text-white dark:group-hover:text-blue-400">
                    {project.name}
                  </h3>
                  <p className="mt-0.5 text-xs font-medium text-blue-700 dark:text-blue-400">
                    {project.tagline}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {project.description}
                  </p>
                </div>

                <div className="mt-5 border-t border-slate-100 pt-3.5 dark:border-slate-800">
                  <div className="flex flex-wrap gap-1.5">
                    {project.highlights.map((h) => (
                      <span
                        key={h}
                        className="rounded bg-blue-50 px-2 py-0.5 font-mono text-[10px] font-medium text-blue-800 dark:bg-blue-950/60 dark:text-blue-300"
                      >
                        {h}
                      </span>
                    ))}
                  </div>

                  <div className="mt-3 flex items-center justify-between text-xs font-semibold">
                    {project.url ? (
                      <span className="inline-flex items-center gap-1.5 text-slate-700 group-hover:text-blue-700 dark:text-slate-300 dark:group-hover:text-blue-400">
                        <Github className="h-3.5 w-3.5" />
                        <span>View on GitHub</span>
                        <ExternalLink className="h-3 w-3" />
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
                        <Lock className="h-3.5 w-3.5" />
                        <span>Flagship Product Build</span>
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );

            return project.url ? (
              <a
                key={project.id}
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="print-break-inside-avoid group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-700 sm:p-6"
              >
                {cardInner}
              </a>
            ) : (
              <article
                key={project.id}
                className="print-break-inside-avoid group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-700 sm:p-6"
              >
                {cardInner}
              </article>
            );
          })}
        </div>

        {/* Live GitHub Activity Feed */}
        <div className="no-print mt-10 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-2 w-2 rounded-full bg-emerald-500 ring-4 ring-emerald-500/20" />
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                Recently Updated on GitHub (@{PORTFOLIO_DATA.personal.githubUsername})
              </span>
            </div>
            <button
              type="button"
              onClick={fetchRepos}
              disabled={loadingLive}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-600 transition hover:bg-slate-50 disabled:opacity-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <RefreshCw className={`h-3 w-3 ${loadingLive ? 'animate-spin' : ''}`} />
              <span>{loadingLive ? 'Syncing…' : 'Refresh Live'}</span>
            </button>
          </div>

          {loadingLive ? (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <div
                  key={n}
                  className="h-20 animate-pulse rounded-xl border border-slate-100 bg-slate-100/80 dark:border-slate-800 dark:bg-slate-800/50"
                />
              ))}
            </div>
          ) : liveError || liveRepos.length === 0 ? (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-800/40 dark:text-slate-300">
              <span>Live GitHub feed is temporarily rate-limited or offline.</span>
              <a
                href={`${PORTFOLIO_DATA.personal.github}?tab=repositories`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-blue-700 hover:underline dark:text-blue-400"
              >
                <span>Open all repositories on GitHub</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {liveRepos.map((r) => (
                <a
                  key={r.id}
                  href={r.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between rounded-xl border border-slate-200/80 bg-slate-50/60 p-3.5 transition hover:border-blue-300 hover:bg-white dark:border-slate-800 dark:bg-slate-800/40 dark:hover:border-blue-700 dark:hover:bg-slate-800"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate font-mono text-xs font-bold text-slate-900 group-hover:text-blue-700 dark:text-white dark:group-hover:text-blue-400">
                        {r.name}
                      </span>
                      <ExternalLink className="h-3 w-3 shrink-0 text-slate-400 group-hover:text-blue-600" />
                    </div>
                    <p className="mt-1 line-clamp-2 text-[11px] text-slate-600 dark:text-slate-400">
                      {r.description || 'Public repository on GitHub'}
                    </p>
                  </div>

                  <div className="mt-3 flex items-center justify-between font-mono text-[10px] text-slate-500 dark:text-slate-400">
                    <div className="flex items-center gap-3">
                      {r.language && (
                        <span className="inline-flex items-center gap-1">
                          <span
                            className={`h-2 w-2 rounded-full ${
                              LANG_COLORS[r.language] || 'bg-slate-400'
                            }`}
                          />
                          {r.language}
                        </span>
                      )}
                      {r.stargazers_count > 0 && (
                        <span className="inline-flex items-center gap-0.5">
                          <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                          {r.stargazers_count}
                        </span>
                      )}
                      {r.forks_count > 0 && (
                        <span className="inline-flex items-center gap-0.5">
                          <GitFork className="h-3 w-3" />
                          {r.forks_count}
                        </span>
                      )}
                    </div>
                    <span>{formatUpdated(r.updated_at)}</span>
                  </div>
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
