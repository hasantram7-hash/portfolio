'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { getData } from '../lib/data';

export default function Projects() {
  const [data, setData] = useState(getData());
  const { projects } = data;

  useEffect(() => {
    const onUpdate = () => setData(getData());
    window.addEventListener('portfolio-updated', onUpdate);
    return () => window.removeEventListener('portfolio-updated', onUpdate);
  }, []);

  return (
    <section id="projects" className="py-24 md:py-32 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-sm font-medium mb-4">
            Projects
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight mb-6">
            Things I&rsquo;ve Shipped
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            A camera-based web app that tracks both hands in real time — make a rectangle frame with your hands
            and pinch thumb-to-pinky to cycle through visual portal effects, then record and download the result.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid sm:grid-cols-2 gap-8"
        >
          {projects.map((project) => (
            <motion.article
              key={project.title}
              variants={itemVariants}
              className="relative group rounded-3xl overflow-hidden border border-slate-100 bg-slate-50/50 hover:border-white transition-all duration-500 hover:shadow-2xl hover:-translate-y-2"
            >
              <div className="relative h-64 overflow-hidden bg-gradient-to-br from-water/20 to-indigo-100/40">
                <div className="absolute inset-0 bg-slate-200 flex items-center justify-center">
                  <svg className="w-16 h-16 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <div className="flex flex-wrap gap-2">
                    {project.badges.map((b) => (
                      <span
                        key={b}
                        className={`px-3 py-1 rounded-full text-[0.65rem] font-bold tracking-wider uppercase transition-all
                        ${b === 'Live' ? 'bg-green-100 text-green-800' : b === 'AI-Powered' ? 'bg-purple-100 text-purple-800' : b === 'Open Source' ? 'bg-blue-100 text-blue-800' : 'bg-slate-100 text-slate-800'}
                      `}
                      >
                        {b}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-8">
                <h3 className="text-xl font-bold text-slate-900 mb-3">{project.title}</h3>
                <p className="text-slate-600 text-sm mb-4 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full border border-slate-200 bg-white text-slate-600 text-xs font-medium hover:border-water-light hover:text-water hover:bg-water/5 transition-all duration-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3">
                  {project.link && (
                    <a href={project.link} target="_blank" rel="noopener noreferrer" className="flex-1 btn-glass px-4 py-2 text-sm font-semibold text-center hover:bg-white/50 transition-colors">
                      Live Demo
                    </a>
                  )}
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="px-4 py-2 rounded-lg border border-slate-200 text-slate-600 text-sm font-medium hover:border-water-light hover:text-water hover:bg-white transition-all duration-200">
                      Source
                    </a>
                  )}
                </div>
              </div>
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
    transition: { staggerChildren: 0.15 },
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