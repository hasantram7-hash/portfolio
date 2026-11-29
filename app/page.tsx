'use client';

import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import Projects from '../components/Projects';
import Services from '../components/Services';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import SmoothScroll from '../components/SmoothScroll';

export default function HomePage() {
  return (
    <div className="bg-white min-h-screen text-black">
      <SmoothScroll />
      <Navbar />
      <Hero />
      <div id="main-content" className="relative z-10">
        <About />
        <Projects />
        <Services />
        <Contact />
      </div>
      <Footer />
    </div>
  );
}