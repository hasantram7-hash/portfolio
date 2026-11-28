'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { hero1, getData } from '../lib/data';

const iconPaths: Record<string, string> = {
  github:
    'M12 .5C5.73.5.5 5.73.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.54-3.88-1.54-.53-1.34-1.3-1.7-1.3-1.7-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.12 3.05.74.81 1.18 1.84 1.18 3.1 0 4.43-2.69 5.41-5.25 5.69.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5Z',
};

function Icon({ name }: { name: string }) {
  const d = iconPaths[name];
  if (!d) return null;
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 shrink-0" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

export default function Hero1() {
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') return localStorage.getItem('theme') || 'dark';
    return 'dark';
  });
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    if (typeof window !== 'undefined') {
      document.addEventListener('mousemove', (e) => setCursorPos({ x: e.clientX, y: e.clientY }));
    }
  }, [theme]);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-black text-white">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-tr from-blue-950 via-slate-950 to-black" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[120px] -mt-32 animate-pulse" />
        <div className="absolute bottom-0 right-1/2 translate-x-1/2 w-[500px] h-[500px] bg-purple-600/15 rounded-full blur-[120px] -mb-24" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-12 items-center w-full">
        <div className="lg:w-1/2 flex-1">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
            <span className="text-blue-400 font-mono text-xs font-bold tracking-wider uppercase">
              {hero1.badge}
            </span>
          </div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.6 }}
            className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.02] mb-4 text-white"
          >
            {hero1.heading}
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-blue-400 font-mono text-lg mb-6"
          >
            {hero1.subheading}
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-slate-400 max-w-md mb-8 leading-relaxed"
          >
            {hero1.description}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="flex flex-wrap gap-4 mb-8"
          >
            <a
              href={hero1.ctaLink}
              className="px-7 py-3 rounded-xl bg-blue-600 text-white font-semibold text-sm transition-all hover:bg-blue-500 hover:shadow-[0_0_30px_rgba(59,130,246,0.5)]"
            >
              {hero1.ctaText}
            </a>
            <a
              href={hero1.secondaryLink}
              className="px-7 py-3 rounded-xl border border-slate-700 text-slate-300 font-semibold text-sm transition-all hover:border-blue-500 hover:text-white"
            >
              {hero1.secondaryText}
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-lg"
          >
            {getData().stats.map((s) => (
              <div key={s.label} className="glass p-4 text-center border border-white/10">
                <div className="text-blue-400 font-mono text-2xl font-bold">{s.value}</div>
                <div className="text-slate-500 text-[0.65rem] font-mono uppercase tracking-wider mt-1 leading-tight">
                  {s.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="flex justify-center"
        >
          <div className="relative group">
            <div className="absolute -inset-4 bg-gradient-to-tr from-blue-600/30 to-purple-600/20 rounded-3xl blur-[100px] opacity-80 group-hover:opacity-100 transition-opacity duration-1000" />
            <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
              <img
                src={hero1.image || '/assets/profile.jpg'}
                alt={hero1.imageAlt}
                className="w-full h-auto block max-w-[360px] grayscale contrast-105 group-hover:grayscale-0 transition-all duration-700"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = '/assets/profile-fallback.svg';
                }}
              />
            </div>
          </div>
        </motion.div>
      </div>

      {cursorPos.x > 0 && (
        <>
          <div className="cursor-dot" style={{ left: cursorPos.x, top: cursorPos.y }} />
          <div className="cursor-ring" style={{ left: cursorPos.x, top: cursorPos.y }} />
        </>
      )}
    </section>
  );
}