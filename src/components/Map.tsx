import React from 'react';
import { motion } from 'motion/react';

export const Map = ({ t }: { t: any }) => {
  // Specific location in Gaithersburg, MD (Rio Washingtonian Center area)
  const mapUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3095.275466827012!2d-77.19329162341984!3d39.12300067167683!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89b7d29792078657%3A0x333b204664f33b1e!2sRio%20Blvd%2C%20Gaithersburg%2C%20MD%2020878!5e0!3m2!1sen!2sus!4v1710000000000!5m2!1sen!2sus";

  return (
    <section className="py-32 bg-dark">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-8">
          <div>
            <h2 className="text-5xl md:text-7xl mb-6">{t.title} <span className="italic font-serif text-gold">{t.titleItalic}</span></h2>
            <p className="text-white/50 font-light">{t.subtitle}</p>
          </div>
          <div className="font-mono text-[10px] uppercase tracking-widest text-white/30">
            [ 200 Rio Blvd, Gaithersburg, MD 20878 ]
          </div>
        </div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative w-full h-[500px] rounded-3xl overflow-hidden border border-white/10 transition-all duration-700"
        >
          <iframe
            src={mapUrl}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={true}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Barbershop Location"
          />
        </motion.div>
      </div>
    </section>
  );
};
