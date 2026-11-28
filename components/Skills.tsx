'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { getData } from '../lib/data';

export default function Skills() {
  const [data, setData] = useState(getData());
  const { skills } = data;

  useEffect(() => {
    const onUpdate = () => setData(getData());
    window.addEventListener('portfolio-updated', onUpdate);
    return () => window.removeEventListener('portfolio-updated', onUpdate);
  }, []);

  const categories = [...new Set(skills.map((s) => s.category))];

  return (
    <section id="skills" className="py-24 md:py-32 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-sm font-medium mb-4">
            Tech Stack
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight mb-6">
            Tools I Build With
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Hand-picked stack for shipping real projects end to end.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {categories.map((category) => (
            <motion.div
              key={category}
              variants={itemVariants}
              className="glass p-6 rounded-2xl"
            >
              <h4 className="text-sm font-bold text-slate-900 text-uppercase tracking-wider mb-4 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-water" />
                {category}
              </h4>
              <div className="space-y-3">
                {skills
                  .filter((s) => s.category === category)
                  .map((s) => (
                    <div key={s.name} className="space-y-1.5">
                      <div className="flex justify-between text-xs font-mono">
                        <span className="text-slate-600">{s.name}</span>
                        <span className="text-water font-bold">{s.level}%</span>
                      </div>
                      <div className="w-full bg-slate-200/60 rounded-full h-2 overflow-hidden">
                        <div className="bg-gradient-to-r from-water to-indigo-500 h-full rounded-full" style={{ width: `${s.level}%` }} />
                      </div>
                    </div>
                  ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] as const },
  },
};