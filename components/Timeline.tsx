'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { getData } from '../lib/data';

export default function Timeline() {
  const [data, setData] = useState(getData());
  const { timeline } = data;

  useEffect(() => {
    const onUpdate = () => setData(getData());
    window.addEventListener('portfolio-updated', onUpdate);
    return () => window.removeEventListener('portfolio-updated', onUpdate);
  }, []);

  return (
    <section className="py-24 md:py-32 px-6 bg-slate-50">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-sm font-medium mb-4">
            Learning Path
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight mb-6">
            Building Since Class 9
          </h2>
        </motion.div>

        <div className="relative">
          <div className="absolute inset-y-0 left-0 w-px bg-slate-200" />

          {timeline.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="relative mb-12 pl-16"
            >
              <div className="absolute left-0 top-3 w-4 h-4 rounded-full bg-water border-4 border-white z-10" />
              <div className="text-white font-mono text-sm font-bold mb-1">{item.year}</div>
              <h4 className="text-lg font-bold text-slate-900 mb-2">{item.title}</h4>
              <p className="text-slate-600">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}