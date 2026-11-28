'use client';

import Hero1 from '../components/Hero1';
import Hero2 from '../components/Hero2';
import About from '../components/About';
import Timeline from '../components/Timeline';
import Skills from '../components/Skills';
import Projects from '../components/Projects';
import Certificates from '../components/Certificates';
import Writing from '../components/Writing';
import CTA from '../components/CTA';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Hero1 />
      <Hero2 />
      <About />
      <Timeline />
      <Skills />
      <Projects />
      <Certificates />
      <Writing />
      <CTA />
      <Footer />
    </main>
  );
}