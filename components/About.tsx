'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { getData } from '../lib/data';

const techStack = [
  { name: 'JavaScript', slug: 'javascript/javascript-original' },
  { name: 'React', slug: 'react/react-original' },
  { name: 'Java', slug: 'java/java-original' },
  { name: 'MySQL', slug: 'mysql/mysql-original' },
  { name: 'PHP', slug: 'php/php-original' },
  { name: 'Node.js', slug: 'nodejs/nodejs-original' },
  { name: 'Express', slug: 'express/express-original' },
  { name: 'MongoDB', slug: 'mongodb/mongodb-original' },
  { name: 'Git', slug: 'git/git-original' },
];

export default function About() {
  const [data, setData] = useState(getData());
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const onUpdate = () => setData(getData());
    window.addEventListener('portfolio-updated', onUpdate);
    return () => window.removeEventListener('portfolio-updated', onUpdate);
  }, []);

  return (
    <section id="about" className="py-24 md:py-32 px-6 bg-neutral-100">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-serif font-bold text-black mb-4">
            About Me
          </h2>
          <div className="w-16 h-[2px] bg-neutral-400 mx-auto" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Portrait — hover flips to samurai */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex justify-center"
          >
            <div
              onMouseEnter={() => setHovered(true)}
              onMouseLeave={() => setHovered(false)}
              className="relative w-full max-w-[380px] aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl cursor-pointer bg-neutral-900"
            >
              <img
                src="/assets/hero1.png"
                alt={data.profile.name}
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ease-out ${
                  hovered ? 'opacity-0' : 'opacity-100'
                }`}
              />
              <img
                src="/assets/hero2.png"
                alt={`${data.profile.name} alternate`}
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ease-out ${
                  hovered ? 'opacity-100' : 'opacity-0'
                }`}
              />
            </div>
          </motion.div>

          {/* Bio + tech stack */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="space-y-4 mb-10">
              {data.about.map((para, i) => (
                <p key={i} className="text-neutral-700 leading-relaxed">
                  {para}
                </p>
              ))}
            </div>

            <div className="grid grid-cols-5 sm:grid-cols-9 gap-3">
              {techStack.map((t) => (
                <div key={t.name} className="flex items-center justify-center">
                  <img
                    src={`https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${t.slug}.svg`}
                    alt={t.name}
                    title={t.name}
                    className="w-8 h-8 grayscale hover:grayscale-0 transition-all duration-300 opacity-60 hover:opacity-100"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.visibility = 'hidden';
                    }}
                  />
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}