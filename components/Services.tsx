'use client';

import { motion } from 'framer-motion';
import {
  Bot,
  Zap,
  Brain,
  BarChart3,
  Shield,
  Globe,
} from 'lucide-react';

const services = [
  {
    icon: Bot,
    title: 'Custom AI Agents',
    description: 'Autonomous agents that handle complex tasks end-to-end. From customer support to data analysis, our agents work 24/7 without supervision.',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Zap,
    title: 'Workflow Automation',
    description: 'Connect your tools and automate repetitive processes. Reduce manual work by 80% with intelligent workflows that adapt to your business.',
    color: 'from-purple-500 to-pink-500',
  },
  {
    icon: Brain,
    title: 'ML Model Deployment',
    description: 'Production-ready machine learning models with monitoring, retraining pipelines, and A/B testing built in. From prototype to scale.',
    color: 'from-green-500 to-teal-500',
  },
  {
    icon: BarChart3,
    title: 'Data Intelligence',
    description: 'Transform raw data into actionable insights. Automated reporting, predictive analytics, and real-time dashboards for decision making.',
    color: 'from-orange-500 to-red-500',
  },
  {
    icon: Shield,
    title: 'AI Security & Compliance',
    description: 'Enterprise-grade security for your AI systems. PII detection, access controls, audit trails, and compliance automation built-in.',
    color: 'from-indigo-500 to-blue-500',
  },
  {
    icon: Globe,
    title: 'Multi-Language Support',
    description: 'Deploy globally with automatic translation, localization, and cultural adaptation. Your AI speaks your customers\' language.',
    color: 'from-teal-500 to-cyan-500',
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

export default function Services() {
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
            Our Services
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight mb-6">
            AI Solutions That{' '}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Deliver Results
            </span>
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            End-to-end AI implementation tailored to your business. No templates, no compromise.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service) => (
            <motion.article
              key={service.title}
              variants={itemVariants}
              className="group relative p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:border-slate-200 transition-all duration-500 hover:shadow-xl hover:-translate-y-1"
            >
              <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-5 transition-opacity duration-500 rounded-2xl" />
              <div className="relative z-10">
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 3 }}
                  className="w-14 h-14 rounded-xl bg-white/80 backdrop-blur-sm flex items-center justify-center mb-6 border border-slate-100"
                >
                  <service.icon className="w-7 h-7 text-slate-700" />
                </motion.div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
                <p className="text-slate-600 leading-relaxed">{service.description}</p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}