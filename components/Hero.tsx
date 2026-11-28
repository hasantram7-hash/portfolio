'use client';

import { motion } from 'framer-motion';

const stats = [
  { value: '8+', label: 'Years Exploring Tech' },
  { value: '6+', label: 'Projects Shipped' },
  { value: '50k+', label: 'Lines of Code' },
  { value: '4+', label: 'Certificates Earned' },
];

export default function Hero() {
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
              <div className="text-white/90">&gt; Hem Narayan Ram</div>
              <div>$ <span className="text-water-light">location</span></div>
              <div className="text-white/90">&gt; Kathmandu, Nepal</div>
              <div>$ <span className="text-water-light">contact</span></div>
              <div className="text-white/90">&gt; tg3300659@gmail.com</div>
              <div>$ <span className="text-water-light">current_focus</span></div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-water-light animate-pulse" />
                <span className="text-water-light">building android app &amp; webapp</span>
              </div>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.6 }}
            className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.05] mb-4"
          >
            Hem Narayan Ram
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-water-light font-mono text-lg mb-6"
          >
            Self-Taught Developer &amp; Digital Creator
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-white/60 max-w-md mb-8 leading-relaxed"
          >
            Class 11 student building real software since class 9 — websites, apps, and
            AI-assisted tools, all self-taught.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="flex flex-wrap gap-4 mb-8"
          >
            <a href="#projects" className="btn-glass btn-primary px-7 py-3 text-sm font-semibold">
              View Projects
            </a>
            <a href="#contact" className="btn-glass px-7 py-3 text-sm font-semibold">
              Contact Me
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-lg"
          >
            {stats.map((s) => (
              <div key={s.label} className="glass p-4 text-center">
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
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/profile.jpg"
                alt="Hem Narayan Ram"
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
    </section>
  );
}