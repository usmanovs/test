import React from 'react';
import { Scissors, Instagram, Facebook, Twitter } from 'lucide-react';

export const Footer = ({ t, navT }: { t: any; navT: any }) => {
  return (
    <footer className="py-20 border-t border-white/5 bg-dark">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-8">
              <Scissors className="w-8 h-8 text-gold" />
              <span className="text-2xl font-serif tracking-tighter uppercase">The Cut</span>
            </div>
            <p className="text-white/40 max-w-sm font-light leading-relaxed">
              {t.desc}
            </p>
          </div>

          <div>
            <h4 className="text-sm font-mono uppercase tracking-widest text-gold mb-8">{t.links}</h4>
            <ul className="space-y-4 text-sm text-white/60 font-light">
              <li><a href="#services" className="hover:text-white transition-colors">{navT.services}</a></li>
              <li><a href="#gallery" className="hover:text-white transition-colors">{navT.gallery}</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">{navT.about}</a></li>
              <li><a href="#book" className="hover:text-white transition-colors">{navT.book}</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-mono uppercase tracking-widest text-gold mb-8">{t.connect}</h4>
            <div className="flex gap-6">
              <a href="#" className="text-white/60 hover:text-gold transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="text-white/60 hover:text-gold transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="text-white/60 hover:text-gold transition-colors"><Twitter className="w-5 h-5" /></a>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-10 border-t border-white/5 gap-4">
          <p className="text-[10px] font-mono uppercase tracking-widest text-white/20">
            {t.rights}
          </p>
          <p className="text-[10px] font-mono uppercase tracking-widest text-white/20">
            {t.tagline}
          </p>
        </div>
      </div>
    </footer>
  );
};
