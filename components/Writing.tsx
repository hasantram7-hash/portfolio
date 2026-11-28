'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { getData } from '../lib/data';

export default function Writing() {
  const [data, setData] = useState(getData());
  const { writing } = data;

  useEffect(() => {
    const onUpdate = () => setData(getData());
    window.addEventListener('portfolio-updated', onUpdate);
    return () => window.removeEventListener('portfolio-updated', onUpdate);
  }, []);

  return (
    <section id="writing" className="py-24 md:py-32 px-6 bg-slate-50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-sm font-medium mb-4">
            Writing & Content
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight mb-6">
            Things I Write & Create
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            AI-assisted content, technical articles, and short-form videos on development and AI tools.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {writing.map((w) => (
            <motion.article
              key={w.title}
              variants={itemVariants}
              className="glass p-6 rounded-2xl"
            >
              <div className="flex gap-2 mb-3">
                <span className="px-2 py-1 rounded text-[0.65rem] font-bold text-water bg-water/10 border border-water/20">
                  {w.platform}
                </span>
                <span className="text-slate-400 text-xs">{w.date}</span>
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-3 leading-tight">{w.title}</h3>
              <p className="text-slate-600 text-sm mb-6 leading-relaxed">
                {w.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {w.tags.map((tag) => (
                  <span key={tag} className="px-2.5 py-1 rounded border border-slate-200 bg-white text-slate-600 text-[0.65rem] font-medium">
                    {tag}
                  </span>
                ))}
              </div>
              {w.url ? (
                <a
                  href={w.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1 text-water font-medium text-sm hover:text-water-light transition-colors"
                >
                  Read &rarr;
                </a>
              ) : null}
            </motion.article>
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