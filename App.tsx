import React from 'react';
import { Background } from './components/Background';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { GallerySection } from './components/GallerySection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { motion } from 'framer-motion';

export default function App() {
  return (
    <div className="relative min-h-screen w-full selection:bg-brand-accent selection:text-white overflow-x-hidden">
      <Background />
      
      <Navbar />

      <main className="relative z-10">
        {/* Home Section */}
        <section id="home">
          <Hero />
        </section>

        {/* Services Section with glass separation */}
        <section id="services" className="py-24 px-6 md:py-32 relative">
          <div className="max-w-7xl mx-auto">
            <ServicesSection />
          </div>
        </section>

        {/* Real-life Separator Line */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-brand-accent/20 to-transparent" />

        {/* Gallery Section */}
        <section id="gallery" className="py-24 px-6 md:py-32 relative">
          <div className="max-w-7xl mx-auto">
            <GallerySection />
          </div>
        </section>

        {/* Real-life Separator Line */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-brand-accent/20 to-transparent" />

        {/* Contact Section */}
        <section id="contact" className="py-24 px-6 md:py-32 relative">
          <div className="max-w-5xl mx-auto">
            <ContactSection />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}