'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Navbar from './Navbar';

export default function Hero() {
  const [hovered, setHovered] = useState(false);

  return (
    <section
      id="hero"
      className="relative h-screen min-h-[700px] w-full overflow-hidden bg-gradient-to-b from-black via-neutral-900 to-neutral-700"
    >
      <Navbar />

      {/* Big faded background text */}
      <motion.h1
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 0.3 }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-[18vw] md:text-[13vw] font-semibold text-neutral-500/30 select-none pointer-events-none leading-none tracking-tight z-0"
      >
        Hi! I&apos;m Ram
      </motion.h1>

      {/* Character image with hover crossfade */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.2 }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="absolute bottom-0 left-1/2 -translate-x-1/2 z-10 flex justify-center items-end h-[85%]"
      >
        <div className="relative h-full flex justify-center items-end">
          <img
            src="/assets/hero1.png"
            alt="Ram"
            className={`h-full w-auto max-h-[92vh] object-contain object-bottom transition-opacity duration-700 ${
              hovered ? 'opacity-0' : 'opacity-100'
            }`}
            style={{ filter: 'drop-shadow(0 0 60px rgba(0,0,0,0.6))' }}
          />
          <img
            src="/assets/hero2.png"
            alt="Ram samurai"
            className={`absolute bottom-0 h-full w-auto max-h-[92vh] object-contain object-bottom transition-opacity duration-700 ${
              hovered ? 'opacity-100' : 'opacity-0'
            }`}
            style={{ filter: 'drop-shadow(0 0 60px rgba(0,0,0,0.6))' }}
          />
        </div>
      </motion.div>

      {/* Bottom-left buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8 }}
        className="absolute bottom-10 left-6 md:left-12 z-20 flex gap-3"
      >
        <a
          href="#contact"
          className="px-7 py-2.5 rounded-md border border-white/30 text-white text-sm hover:bg-white/10 transition-all backdrop-blur-sm"
        >
          Contact
        </a>
        <a
          href="#about"
          className="px-7 py-2.5 rounded-md border border-white/30 text-white text-sm hover:bg-white/10 transition-all backdrop-blur-sm"
        >
          Who I&apos;m
        </a>
      </motion.div>
    </section>
  );
}