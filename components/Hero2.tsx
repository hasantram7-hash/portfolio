'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { hero2 } from '../lib/data';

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

export default function Hero2() {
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
    <section className="relative min-h-screen flex items-center overflow-hidden bg-black text-white py-24">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-tr from-purple-950 via-slate-950 to-black" />
        <div className="absolute top-1/4 left-1/4 w-[700px] h-[700px] bg-purple-600/20 rounded-full blur-[120px] -mt-40 -ml-32" />
        <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-pink-600/15 rounded-full blur-[120px] -mb-32 -mr-24" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center w-full">
        <div className="lg:w-1/2 flex-1 flex justify-center">
          <div className="relative group">
            <div className="absolute -inset-4 bg-gradient-to-tr from-purple-600/30 to-pink-600/20 rounded-3xl blur-[100px] opacity-80 group-hover:opacity-100 transition-opacity duration-1000" />
            <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
              <img
                src={hero2.image || '/assets/hero2.png'}
                alt={hero2.imageAlt}
                className="w-full h-auto block max-w-[400px] grayscale contrast-105 group-hover:grayscale-0 transition-all duration-700"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = '/assets/profile-fallback.svg';
                }}
              />
            </div>
          </div>
        </div>

        <div className="lg:w-1/2 flex-1">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
            <span className="text-purple-400 font-mono text-xs font-bold tracking-wider uppercase">
              {hero2.badge}
            </span>
          </div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.6 }}
            className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.02] mb-4 text-white"
          >
            {hero2.heading}
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-purple-400 font-mono text-lg mb-6"
          >
            {hero2.subheading}
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-slate-400 max-w-md mb-8 leading-relaxed"
          >
            {hero2.description}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="flex flex-wrap gap-4 mb-8"
          >
            <a
              href={hero2.ctaLink}
              className="px-7 py-3 rounded-xl bg-purple-600 text-white font-semibold text-sm transition-all hover:bg-purple-500 hover:shadow-[0_0_30px_rgba(168,85,247,0.5)]"
            >
              {hero2.ctaText}
            </a>
            <a
              href={hero2.secondaryLink}
              className="px-7 py-3 rounded-xl border border-slate-700 text-slate-300 font-semibold text-sm transition-all hover:border-purple-500 hover:text-white"
            >
              {hero2.secondaryText}
            </a>
          </motion.div>
        </div>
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