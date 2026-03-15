import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export const Hero = ({ t }: { t: any }) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80&w=2070" 
          alt="Barbershop Atmosphere" 
          className="w-full h-full object-cover opacity-40 grayscale"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-dark via-transparent to-dark" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-gold font-mono text-sm tracking-[0.5em] uppercase mb-6 block">
            {t.location}
          </span>
          <h1 className="text-6xl md:text-9xl font-serif leading-none mb-8 tracking-tighter">
            {t.title1} <br />
            <span className="italic text-gradient">{t.title2}</span>
          </h1>
          <p className="max-w-2xl mx-auto text-lg text-white/60 font-light mb-12 leading-relaxed">
            {t.subtitle}
          </p>
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-6">
            <motion.a
              href="#book"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-5 bg-white text-dark rounded-full font-medium uppercase tracking-widest flex items-center gap-3 hover:bg-gold hover:text-white transition-all duration-300"
            >
              {t.cta} <ArrowRight className="w-4 h-4" />
            </motion.a>
            <a href="#services" className="text-sm font-medium uppercase tracking-widest border-b border-white/20 pb-1 hover:border-gold transition-colors">
              {t.explore}
            </a>
          </div>
        </motion.div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-10 left-10 hidden lg:block">
        <div className="flex flex-col gap-4">
          <div className="w-px h-24 bg-gradient-to-b from-transparent to-white/20" />
          <span className="font-mono text-[10px] uppercase tracking-widest vertical-text rotate-180 opacity-40">
            Est. 2024
          </span>
        </div>
      </div>
    </section>
  );
};
