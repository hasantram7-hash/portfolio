'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { getData } from '../lib/data';

export default function Hero() {
  const data = getData();
  const { profile } = data;
  const [hovered, setHovered] = useState(false);

  return (
    <section
      id="hero"
      className="relative h-screen min-h-[700px] w-full overflow-hidden bg-gradient-to-b from-black via-neutral-900 to-neutral-700 flex items-center justify-center select-none"
    >
      {/* Huge faded background text */}
      <motion.h1
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 0.2 }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-[18vw] md:text-[14vw] font-serif font-bold text-neutral-600/20 select-none pointer-events-none leading-none tracking-tight z-0"
      >
        Hi! I&apos;m {profile.name.split(' ')[0]}
      </motion.h1>

      {/* Centered Character with hover crossfade */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.15 }}
        className="absolute inset-0 z-10 flex items-center justify-center pt-16"
      >
        <div
          className="relative h-[85vh] max-h-[800px] aspect-[3/4] flex items-center justify-center cursor-pointer"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          <img
            src="/assets/hero1.png"
            alt={profile.name}
            className={`absolute inset-0 w-full h-full object-contain object-bottom transition-opacity duration-500 ease-out ${
              hovered ? 'opacity-0' : 'opacity-100'
            }`}
            style={{ filter: 'drop-shadow(0 20px 50px rgba(0,0,0,0.8))' }}
          />
          <img
            src="/assets/hero2.png"
            alt={`${profile.name} alternate`}
            className={`absolute inset-0 w-full h-full object-contain object-bottom transition-opacity duration-500 ease-out ${
              hovered ? 'opacity-100' : 'opacity-0'
            }`}
            style={{ filter: 'drop-shadow(0 20px 50px rgba(0,0,0,0.8))' }}
          />
        </div>
      </motion.div>

      {/* Bottom-left outlined buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8 }}
        className="absolute bottom-10 left-6 md:left-12 z-20 flex gap-4"
      >
        <a
          href="#contact"
          className="px-8 py-3 rounded-full border border-white/40 text-white text-sm font-medium hover:bg-white hover:text-black transition-all duration-300 backdrop-blur-sm"
        >
          Contact
        </a>
        <a
          href="#about"
          className="px-8 py-3 rounded-full border border-white/40 text-white text-sm font-medium hover:bg-white hover:text-black transition-all duration-300 backdrop-blur-sm"
        >
          Who I&apos;m
        </a>
      </motion.div>
    </section>
  );
}