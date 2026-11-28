'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { getData } from '../lib/data';

export default function Certificates() {
  const [data, setData] = useState(getData());
  const { certificates } = data;

  useEffect(() => {
    const onUpdate = () => setData(getData());
    window.addEventListener('portfolio-updated', onUpdate);
    return () => window.removeEventListener('portfolio-updated', onUpdate);
  }, []);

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
            Certificates
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight mb-6">
            Courses & Credentials
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Self-taught credentials across AI, cloud, web, and productivity tools.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {certificates.map((cert) => (
            <motion.article
              key={cert.title}
              variants={itemVariants}
              className="glass p-6 rounded-2xl border border-white/10 flex items-center gap-4"
            >
              <div className="w-10 h-10 rounded-xl bg-water-light flex items-center justify-center text-white font-bold text-lg">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
              </div>
              <div className="flex-1">
                <div className="text-sm font-semibold text-slate-900 mb-1">{cert.title}</div>
                <div className="text-xs text-slate-500">{cert.issuer}</div>
              </div>
              {cert.url ? (
                <a href={cert.url} target="_blank" rel="noopener noreferrer" className="text-xs text-water font-medium underline underline-offset-2 hover:text-water-light">
                  Verify &rarr;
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