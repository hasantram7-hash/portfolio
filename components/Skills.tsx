'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { getData } from '../lib/data';

const skillLogos: Record<string, string> = {
  'HTML / CSS / JS': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
  'WordPress': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/wordpress/wordpress-original.svg',
  'PHP': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg',
  'Firebase': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg',
  'Vercel Deployment': 'https://assets.vercel.com/image/upload/v1588804589/repositories/vercel/logo.png',
  'Android Studio': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/androidstudio/androidstudio-original.svg',
  'Prompt Engineering & AI Agents': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
  'Video Editing & Content Creation': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/premierepro/premierepro-original.svg',
};

export default function Skills() {
  const [data, setData] = useState(getData());
  const { skills } = data;

  useEffect(() => {
    const onUpdate = () => setData(getData());
    window.addEventListener('portfolio-updated', onUpdate);
    return () => window.removeEventListener('portfolio-updated', onUpdate);
  }, []);

  return (
    <section id="skills" className="py-24 md:py-32 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-serif font-bold text-black mb-4">
            Tools I Build With
          </h2>
          <div className="w-16 h-[2px] bg-neutral-400 mx-auto mb-4" />
          <p className="text-neutral-600 text-sm">
            Hand-picked stack for shipping real projects end to end.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((s, i) => (
            <motion.div
              key={s.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              whileHover={{ y: -6, scale: 1.02 }}
              className="p-6 rounded-2xl border border-neutral-200 bg-neutral-50 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-white border border-neutral-200 flex items-center justify-center p-2 shadow-sm">
                  <img
                    src={skillLogos[s.name] || 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg'}
                    alt={s.name}
                    className="w-8 h-8 object-contain"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg';
                    }}
                  />
                </div>
                <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-full bg-black text-white">
                  {s.level}%
                </span>
              </div>
              <div>
                <h3 className="font-serif font-bold text-black text-lg mb-1">{s.name}</h3>
                <div className="flex justify-between items-center text-xs text-neutral-500 font-mono">
                  <span>{s.category}</span>
                  <span>{s.years} yrs exp</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}