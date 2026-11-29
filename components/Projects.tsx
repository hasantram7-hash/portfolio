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
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-serif font-bold text-black mb-4">
            Project
          </h2>
          <div className="w-16 h-[2px] bg-neutral-400 mx-auto" />
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              whileHover={{ y: -8 }}
              className="group flex flex-col rounded-2xl border border-neutral-200 bg-white overflow-hidden shadow-sm hover:shadow-2xl transition-shadow duration-500"
            >
              {/* Thumbnail */}
              <div className="relative h-44 overflow-hidden bg-gradient-to-br from-neutral-900 to-neutral-700 flex items-center justify-center">
                {p.gallery?.[0]?.url ? (
                  <img
                    src={p.gallery[0].url}
                    alt={p.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = 'none';
                    }}
                  />
                ) : null}
                <span className="absolute font-serif text-2xl text-white/80 px-4 text-center leading-tight">
                  {p.title}
                </span>
              </div>

              <div className="flex flex-col flex-1 p-6">
                <h3 className="text-xl font-serif font-bold text-black mb-2">{p.title}</h3>
                <p className="text-neutral-600 text-sm leading-relaxed mb-5 line-clamp-3">
                  {p.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-5">
                  {p.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full bg-black text-white text-[0.7rem] font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                  {p.tags.length > 3 && (
                    <span className="px-3 py-1 rounded-full bg-black/70 text-white text-[0.7rem] font-medium">
                      +{p.tags.length - 3}
                    </span>
                  )}
                </div>

                <div className="mt-auto flex gap-3">
                  {p.github ? (
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-2 rounded-lg border border-black text-black text-sm font-medium text-center hover:bg-black hover:text-white transition-colors"
                    >
                      GitHub
                    </a>
                  ) : null}
                  {p.link ? (
                    <a
                      href={p.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-2 rounded-lg border border-black text-black text-sm font-medium text-center hover:bg-black hover:text-white transition-colors"
                    >
                      Live Demo
                    </a>
                  ) : null}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}