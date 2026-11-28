'use client';

import { motion } from 'framer-motion';

export default function CTA() {
  return (
    <section id="contact" className="relative py-24 md:py-32 px-6 bg-gradient-to-b from-slate-900 to-blue-950 text-white overflow-hidden">
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] as const }}
          className="relative z-10"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-sm font-medium mb-8">
            Ready to Transform Your Business?
          </span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-5xl md:text-6xl font-bold tracking-tight mb-6"
          >
            Let's Build <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              Something Amazing
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-lg md:text-xl mb-12 max-w-2xl mx-auto leading-relaxed"
          >
            Start your AI automation journey today. No obligation, no technical risk. Just results.
          </motion.p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-16"
        >
          <a href="#contact" className="px-8 py-4 rounded-full bg-white text-slate-900 font-semibold text-lg transition-all hover:bg-slate-100 shadow-lg hover:shadow-xl">
            Get Free Consultation
          </a>
          <a href="#projects" className="px-8 py-4 rounded-full border border-white/30 text-white font-semibold text-lg transition-all hover:bg-white/10 shadow">
            View Pricing
          </a>
        </motion.div>
      </div>
    </section>
  );
}
