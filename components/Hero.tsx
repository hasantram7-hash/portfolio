'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { getData } from '../lib/data';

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

export default function Hero() {
  const [data, setData] = useState(getData());
  const { profile, stats, socials } = data;

  // Reload when admin saves changes
  useEffect(() => {
    const onUpdate = () => setData(getData());
    window.addEventListener('portfolio-updated', onUpdate);
    return () => window.removeEventListener('portfolio-updated', onUpdate);
  }, []);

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
    <section
      id="main-content"
      className="relative min-h-screen flex items-center overflow-hidden bg-water-deep text-white"
    >
      <div className="water-canvas">
        <div className="water-glow" />
        <div className="water-glow" />
        <div className="water-glow" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-28 grid lg:grid-cols-2 gap-12 items-center w-full">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="glass p-6 mb-8 max-w-md font-mono text-sm"
          >
            <div className="flex gap-2 mb-4">
              <span className="w-3 h-3 rounded-full bg-white/20" />
              <span className="w-3 h-3 rounded-full bg-white/20" />
              <span className="w-3 h-3 rounded-full bg-white/20" />
            </div>
            <div className="space-y-1.5 text-white/60">
              <div>$ <span className="text-water-light">whoami</span></div>
              <div className="text-white/90">&gt; {profile.name}</div>
              <div>$ <span className="text-water-light">location</span></div>
              <div className="text-white/90">&gt; {profile.location}</div>
              <div>$ <span className="text-water-light">contact</span></div>
              <div className="text-white/90">&gt; {profile.email}</div>
              <div>$ <span className="text-water-light">current_focus</span></div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-water-light animate-pulse" />
                <span className="text-water-light">{profile.status}</span>
              </div>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.6 }}
            className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.05] mb-4"
          >
            {profile.name}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-water-light font-mono text-lg mb-6"
          >
            {profile.role}
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-white/60 max-w-md mb-8 leading-relaxed"
          >
            {profile.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="flex flex-wrap gap-4 mb-8"
          >
            <a href="#projects" className="btn-glass btn-primary px-7 py-3 text-sm font-semibold">
              View projects
            </a>
            <a href="#contact" className="btn-glass px-7 py-3 text-sm font-semibold">
              Contact me
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-lg"
          >
            {stats.map((s) => (
              <div key={s.label} className="glass p-4 text-center stat-item border-b-2 border-transparent hover:border-water-light">
                <div className="text-water-light font-mono text-2xl font-bold">{s.value}</div>
                <div className="text-white/40 text-[0.65rem] font-mono uppercase tracking-wider mt-1 leading-tight">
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
            <div className="absolute -inset-4 bg-gradient-to-tr from-water/30 to-indigo-500/20 rounded-3xl blur-2xl opacity-60 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
              <img
                src={profile.photo || '/assets/profile-fallback.svg'}
                alt={profile.name}
                className="w-full h-auto block max-w-[340px] grayscale contrast-105 group-hover:grayscale-0 transition-all duration-700"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = '/assets/profile-fallback.svg';
                }}
              />
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce"
      >
        <svg className="w-6 h-6 text-white/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </motion.div>

      {/* Custom cursor */}
      {cursorPos.x > 0 && (
        <>
          <div
            className="cursor-dot"
            style={{ left: cursorPos.x, top: cursorPos.y }}
          />
          <div
            className="cursor-ring"
            style={{ left: cursorPos.x, top: cursorPos.y }}
          />
        </>
      )}
    </section>
  );
}