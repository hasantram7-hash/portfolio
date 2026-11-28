'use client';

import { motion } from 'framer-motion';

const techStack = [
  { name: 'JavaScript', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
  { name: 'React', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
  { name: 'Java', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg' },
  { name: 'MySQL', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg' },
  { name: 'PHP', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg' },
  { name: 'Node.js', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
  { name: 'Express', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg' },
  { name: 'MongoDB', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
  { name: 'Git', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
];

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 px-6 bg-neutral-50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-serif font-bold text-black mb-4 tracking-tight">
            About Me
          </h2>
          <div className="w-16 h-[2px] bg-neutral-300 mx-auto rounded-full" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="grid lg:grid-cols-12 gap-12 items-start"
        >
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="relative">
              <img
                src="/assets/me-portrait.png"
                alt="Portrait"
                className="w-full max-w-[380px] rounded-2xl shadow-2xl border border-white/50 block mx-auto object-cover h-[500px]"
              />
              <div className="absolute -bottom-6 right-0 w-[70%] h-[70%] rounded-full bg-white/20 backdrop-blur blur-xl opacity-80" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="lg:col-span-7 space-y-8"
          >
            <p className="text-lg md:text-xl text-neutral-700 leading-relaxed font-light">
              Hi, I&apos;m Ram, a passionate Frontend Developer and Computer Science
              student. I enjoy building modern, responsive, and interactive web
              interfaces that provide a great user experience. I focus on clean design,
              smooth animations, and writing efficient code using modern web
              technologies. I&apos;m always learning new tools and improving my skills to
              create better digital products. My goal is to combine creativity with
              technology to build websites that are both beautiful and functional.
            </p>

            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-9 gap-4">
              {techStack.map((t) => (
                <div
                  key={t.name}
                  className="flex flex-col items-center justify-center gap-2 p-3 rounded-xl bg-white/60 border border-white/80 shadow-sm hover:bg-white transition-all group"
                >
                  <img
                    src={t.src}
                    alt={t.name}
                    className="w-8 h-8 grayscale group-hover:grayscale-0 transition-all"
                  />
                  <span className="text-[0.7rem] font-medium text-neutral-600 uppercase tracking-wider">
                    {t.name}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}