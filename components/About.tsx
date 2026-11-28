'use client';

import { motion } from 'framer-motion';
import { about } from '../lib/data';

export default function About() {
  return (
    <section className="py-24 md:py-32 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-sm font-medium mb-4">
            About Me
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight mb-6">
            Self-taught, project by project.
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-8"
          >
            {about.map((para, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="text-slate-600 text-lg leading-relaxed"
              >
                {para}
              </motion.p>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="glass p-6 rounded-2xl">
              <h3 className="text-lg font-bold text-slate-900 mb-4">Profile</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between border-b border-slate-100 pb-2">
                  <span className="text-slate-500">Name</span>
                  <span className="text-slate-900 font-medium">Hem Narayan Ram</span>
                </div>
                <div className="flex justify-between border-b border-slate-100 pb-2">
                  <span className="text-slate-500">Location</span>
                  <span className="text-slate-900 font-medium">Kathmandu, Nepal</span>
                </div>
                <div className="flex justify-between border-b border-slate-100 pb-2">
                  <span className="text-slate-500">Focus</span>
                  <span className="text-slate-900 font-medium">Websites, Apps, AI Agents</span>
                </div>
                <div className="flex justify-between pb-2">
                  <span className="text-slate-500">Currently</span>
                  <span className="text-slate-900 font-medium">Building android app & webapp</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 text-center">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="glass p-4 rounded-xl">
                  <div className="text-water-light font-mono text-2xl font-bold mb-1">{i === 0 ? '17' : i === 1 ? '8+' : '6+'}</div>
                  <div className="text-slate-400 text-xs font-mono uppercase tracking-wider">{i === 0 ? 'Age' : i === 1 ? 'Years Tech' : 'Projects'}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
