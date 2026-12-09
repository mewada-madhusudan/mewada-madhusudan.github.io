import { useState } from 'react';
import { Check, Copy, Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export function Footer() {
  const [copied, setCopied] = useState(false);
  const { personal } = PORTFOLIO_DATA;

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${personal.email}`;
    }
  };

  return (
    <footer
      id="contact"
      className="border-t border-slate-200 bg-slate-900 py-14 text-slate-100 dark:border-slate-800 dark:bg-slate-950"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-400">
              Let’s Connect
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
              Open to Strategic AI/ML Leadership & Architecture Discussions
            </h2>
            <p className="mt-2 max-w-xl text-sm text-slate-400">
              Based in Bengaluru, India. Reach out directly for Applied AI/ML roles, enterprise automation architecture, or collaboration.
            </p>
          </div>

          <div className="no-print flex flex-wrap gap-3">
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-500"
            >
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              <span>{copied ? 'Email Copied!' : 'Copy Email'}</span>
            </button>
            <a
              href={`mailto:${personal.email}`}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-sm font-semibold text-slate-200 transition hover:bg-slate-700"
            >
              <Mail className="h-4 w-4" />
              <span>Email Me</span>
            </a>
          </div>
        </div>

        <div className="mt-10 grid gap-4 border-t border-slate-800 pt-8 text-sm text-slate-400 sm:grid-cols-2 lg:grid-cols-4">
          <a
            href={`mailto:${personal.email}`}
            className="inline-flex items-center gap-2 hover:text-white"
          >
            <Mail className="h-4 w-4 text-blue-400" />
            <span>{personal.email}</span>
          </a>
          <a
            href={`tel:${personal.phone.replace(/[^+\d]/g, '')}`}
            className="inline-flex items-center gap-2 hover:text-white"
          >
            <Phone className="h-4 w-4 text-blue-400" />
            <span>{personal.phone}</span>
          </a>
          <span className="inline-flex items-center gap-2">
            <MapPin className="h-4 w-4 text-blue-400" />
            <span>{personal.location}</span>
          </span>
          <div className="flex items-center gap-4">
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-white"
            >
              <Linkedin className="h-4 w-4 text-blue-400" />
              <span>LinkedIn</span>
            </a>
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-white"
            >
              <Github className="h-4 w-4 text-blue-400" />
              <span>GitHub</span>
            </a>
          </div>
        </div>

        <p className="mt-8 text-xs text-slate-500">
          © {new Date().getFullYear()} {personal.name}. Built with React, TypeScript & Tailwind CSS.
        </p>
      </div>
    </footer>
  );
}
