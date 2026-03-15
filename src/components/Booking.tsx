import React from 'react';
import { motion } from 'motion/react';
import { Calendar, Clock, MapPin } from 'lucide-react';

export const Booking = ({ t }: { t: any }) => {
  return (
    <section id="book" className="py-32 bg-dark relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="glass rounded-3xl p-8 md:p-20 flex flex-col lg:flex-row gap-16">
          <div className="flex-1">
            <h2 className="text-5xl md:text-7xl mb-10 leading-tight">{t.title} <br /><span className="text-gold italic">{t.titleItalic}</span></h2>
            
            <div className="space-y-8">
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <h4 className="text-lg font-serif mb-1">{t.location}</h4>
                  <p className="text-white/50 font-light">200 Rio Blvd, Gaithersburg, MD 20878</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <h4 className="text-lg font-serif mb-1">{t.hours}</h4>
                  <p className="text-white/50 font-light whitespace-pre-line">{t.hoursDetail}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex-1 bg-white/5 p-8 md:p-12 rounded-2xl border border-white/10">
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-white/40 font-mono">{t.form.name}</label>
                  <input type="text" className="w-full bg-transparent border-b border-white/10 py-3 focus:border-gold outline-none transition-colors" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-white/40 font-mono">{t.form.email}</label>
                  <input type="email" className="w-full bg-transparent border-b border-white/10 py-3 focus:border-gold outline-none transition-colors" placeholder="john@example.com" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-white/40 font-mono">{t.form.service}</label>
                <select className="w-full bg-transparent border-b border-white/10 py-3 focus:border-gold outline-none transition-colors appearance-none">
                  <option className="bg-dark">Signature Cut</option>
                  <option className="bg-dark">Luxury Shave</option>
                  <option className="bg-dark">Beard Sculpting</option>
                  <option className="bg-dark">The Full Ritual</option>
                </select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-white/40 font-mono">{t.form.date}</label>
                  <input type="date" className="w-full bg-transparent border-b border-white/10 py-3 focus:border-gold outline-none transition-colors" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-white/40 font-mono">{t.form.time}</label>
                  <input type="time" className="w-full bg-transparent border-b border-white/10 py-3 focus:border-gold outline-none transition-colors" />
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-5 bg-gold text-white rounded-full font-medium uppercase tracking-widest mt-8 hover:bg-white hover:text-dark transition-all duration-300"
              >
                {t.form.cta}
              </motion.button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
