'use client';

import { socials } from '../lib/data';

export default function Footer() {
  return (
    <footer className="py-16 md:py-24 px-6 bg-slate-900 text-white border-t border-slate-800">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-12">
          <div className="text-lg font-bold tracking-tight text-white mb-4 md:mb-0">
            Hem Narayan Ram
          </div>
          <nav className="flex gap-8 text-sm">
            <a href="#projects" className="hover:text-blue-400 transition-colors">
              Projects
            </a>
            <a href="#skills" className="hover:text-blue-400 transition-colors">
              Skills
            </a>
            <a href="#writing" className="hover:text-blue-400 transition-colors">
              Writing
            </a>
            <a href="#contact" className="hover:text-blue-400 transition-colors">
              Contact
            </a>
          </nav>
        </div>

        <div className="border-t border-slate-800 pt-12 flex flex-col md:flex-row justify-between align-center gap-8">
          <p className="text-slate-400 text-xs md:text-sm">
            {new Date().getFullYear()} Hem Narayan Ram. Built from scratch, by hand.
          </p>
          <div className="flex flex-wrap gap-6">
            {socials.map((s) => (
              <a
                key={s.platform}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 text-xs md:text-sm hover:text-blue-400 transition-colors"
              >
                {s.platform}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
