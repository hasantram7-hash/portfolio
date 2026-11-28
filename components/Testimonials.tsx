'use client';

import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    quote: 'This team transformed our customer support with an AI agent that handles 85% of tickets autonomously. ROI in the first month.',
    author: 'Sarah Chen',
    role: 'CTO, TechStart',
    company: 'TechStart',
    avatar: 'SC',
  },
  {
    quote: 'We automated our entire invoice processing pipeline. What took 40 hours/week now takes 30 minutes. The accuracy is incredible.',
    author: 'Marcus Johnson',
    role: 'VP Operations, GlobalLogistics',
    company: 'GlobalLogistics',
    avatar: 'MJ',
  },
  {
    quote: "The ML model they deployed predicts churn with 94% accuracy. We've retained $2M in ARR that would have been lost.",
    author: 'Emily Rodriguez',
    role: 'Head of Growth, ScaleUp',
    company: 'ScaleUp',
    avatar: 'ER',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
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

export default function Testimonials() {
  return (
    <section className="py-24 md:py-32 px-6 bg-slate-50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-sm font-medium mb-4">
            Trusted by Leaders
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight mb-6">
            Results That Speak Volumes
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Real companies. Real results. No marketing fluff.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid md:grid-cols-3 gap-6"
        >
          {testimonials.map((testimonial) => (
            <motion.article
              key={testimonial.author}
              variants={itemVariants}
              className="bg-white rounded-2xl p-8 border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-500 relative"
            >
              <div className="absolute top-6 right-6 opacity-10">
                <Quote className="w-16 h-16 text-slate-300" />
              </div>
              <div className="relative z-10 mb-6 flex gap-1">
                {[1, 2, 3, 4, 5].map(() => (
                  <svg key="" className="w-5 h-5 fill-yellow-400 text-yellow-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 .587l3.668 7.568 8.332 1.151-6.064 5.828 1.48 8.279-7.416-3.967-7.416 3.967 1.48-8.279-6.064-5.828L8.332 8.155z" />
                  </svg>
                ))}
              </div>
              <p className="text-slate-700 leading-relaxed mb-8 text-lg">
                "{testimonial.quote}"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold text-lg">
                  {testimonial.avatar}
                </div>
                <div>
                  <p className="font-semibold text-slate-900">{testimonial.author}</p>
                  <p className="text-sm text-slate-500">{testimonial.role}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
