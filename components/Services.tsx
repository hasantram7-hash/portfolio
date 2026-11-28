'use client';

import { motion } from 'framer-motion';

const services = [
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
    title: 'Frontend Development',
    description:
      'I build modern and interactive websites using React, HTML, CSS, JavaScript, Node.Js, Php, MySql and Next.js.',
    tags: ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'PHP', 'MySql', 'Next.js'],
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.049 2.927c.309 0 .618 0 .927 0s.618 0 .927 0a3.014 3.014 0 013.049 3.048 3.014 3.014 0 01-3.048 3.048c-.309 0-.618 0-.927 0s-.618 0-.927 0a3.014 3.014 0 01-3.048-3.048 3.014 3.014 0 013.048-3.047zM3.905 8.771a6.002 6.002 0 00-1.17-2.353 1.017 1.017 0 01-1.13-1.13c0-1.014.393-2.026 1.113-2.857.73-.843 1.678-1.268 2.62-1.268s1.89.424 2.62 1.268a6.002 6.002 0 011.113 2.857c0 .38-.154.743-.39 1.063a1.017 1.017 0 01-1.328-.001c-.465.319-.805.679-1.012 1.09a5.997 5.997 0 00-1.221 2.354c-.083.305-.162.608-.224.909a1.006 1.006 0 01-1.617 1.617c-.301-.062-.604-.14-.907-.225zM15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: 'UI Design',
    description:
      'Creating clean and modern user interfaces with focus on design and usability.',
    tags: ['HTML', 'CSS', 'Tailwind'],
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    title: 'Web Applications',
    description:
      'Building modern web applications with dynamic features and smooth performance.',
    tags: ['HTML', 'CSS', 'API'],
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 md:py-32 px-6 bg-neutral-50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-serif font-bold text-black mb-4 tracking-tight">
            Services
          </h2>
          <div className="w-16 h-[2px] bg-black mx-auto rounded-full" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="grid md:grid-cols-3 gap-8"
        >
          {services.map((s) => (
            <motion.div
              key={s.title}
              whileHover={{ y: -6 }}
              className="p-8 rounded-xl border border-white/50 bg-white/70 backdrop-blur shadow-sm hover:bg-white transition-all duration-500"
            >
              <div className="w-12 h-12 rounded-lg bg-black flex items-center justify-center mb-6">
                {s.icon}
              </div>
              <h3 className="text-xl font-serif font-bold text-black mb-3">{s.title}</h3>
              <p className="text-neutral-600 text-sm leading-relaxed mb-5">
                {s.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {s.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full bg-black text-white text-[0.75rem] font-medium tracking-tight uppercase"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}