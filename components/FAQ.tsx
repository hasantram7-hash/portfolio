'use client';

import { motion } from 'framer-motion';

const faqs = [
  {
    question: 'How much does AI automation cost for a small business?',
    answer: 'It depends on the complexity, but most small businesses see a positive ROI within 3-6 months. We offer tiered pricing starting at $2,000/month for basic automation, with enterprise plans available for larger operations.',
  },
  {
    question: "What if my data isn't clean enough for AI?",
    answer: 'We handle data preprocessing and cleaning as part of our engagement. Our agents work with messy data and have built-in validation. Even with limited data, we can implement valuable automations in weeks, not months.',
  },
  {
    question: 'How long until I see results?',
    answer: 'Most clients see measurable improvements in the first 2-4 weeks. Full ROI typically realized within 3-6 months as the agent learns and optimizes. We provide weekly progress reports throughout.',
  },
  {
    question: 'Do I need technical staff to maintain this?',
    answer: 'No. Our systems are designed for zero-maintenance operation. We handle all updates, monitoring, and improvements. Your team only needs to review results and set high-level goals.',
  },
  {
    question: 'Can AI replace human employees?',
    answer: 'No - AI augments your team, not replaces it. Our agents handle repetitive, time-consuming tasks so your people can focus on high-value work that requires creativity, empathy, and strategic thinking.',
  },
];

export default function FAQ() {
  return (
    <section className="py-24 md:py-32 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-sm font-medium mb-4">
            Common Questions
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight mb-6">
            Answers That Matter
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Everything you wanted to know about AI automation.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="space-y-3"
        >
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05, duration: 0.5 }}
              className="border-l-4 border-blue-500 pl-6 bg-blue-50 rounded-xl p-6 hover:bg-white transition-colors duration-300"
            >
              <h3 className="text-lg font-medium text-slate-900 mb-3">
                {faq.question}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                {faq.answer}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
