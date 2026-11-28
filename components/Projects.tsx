'use client';

import { motion } from 'framer-motion';

const projects = [
  {
    title: 'Blog Website',
    description:
      'Clean and simple blogging platform with markdown support.',
    image: '/assets/project-blog.png',
    tags: ['HTML', 'Tailwind', 'JavaScript'],
    github: '#',
    live: '#',
  },
  {
    title: 'Game Landing Page',
    description:
      'Landing page for a game with animations and parallax effects.',
    image: '/assets/project-game.png',
    tags: ['HTML', 'CSS', 'GSAP'],
    github: '#',
    live: '#',
  },
  {
    title: 'Task Manager',
    description:
      'Task tracking web app with CRUD features and clean UI.',
    image: '/assets/project-task.png',
    tags: ['HTML', 'CSS', 'JS'],
    github: '#',
    live: '#',
  },
  {
    title: 'E-Commerce Website',
    description:
      'Modern online store with product filtering, cart, and payment system.',
    image: '/assets/project-ecommerce.png',
    tags: ['HTML', 'CSS', 'JavaScript'],
    github: '#',
    live: '#',
  },
  {
    title: 'Portfolio Website',
    description:
      'Personal portfolio to showcase my design and coding projects.',
    image: '/assets/project-weather.png',
    tags: ['HTML', 'CSS', 'Bootstrap'],
    github: '#',
    live: '#',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 md:py-32 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-serif font-bold text-black mb-4 tracking-tight">
            Project
          </h2>
          <div className="w-16 h-[2px] bg-black mx-auto rounded-full" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="grid md:grid-cols-3 gap-8"
        >
          {projects.map((p) => (
            <motion.div
              key={p.title}
              whileHover={{ y: -6 }}
              className="group rounded-xl border border-neutral-200 bg-white overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={p.image}
                  alt={p.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-serif font-bold text-black mb-2">{p.title}</h3>
                <p className="text-neutral-600 text-sm leading-relaxed mb-5">
                  {p.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-5">
                  {p.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full bg-black text-white text-[0.75rem] font-medium tracking-tight uppercase"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex gap-3">
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2.5 rounded-md border border-black text-black text-sm font-medium text-center hover:bg-black hover:text-white transition-all"
                  >
                    GitHub
                  </a>
                  <a
                    href={p.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2.5 rounded-md border border-black text-black text-sm font-medium text-center hover:bg-black hover:text-white transition-all"
                  >
                    Live Demo
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}