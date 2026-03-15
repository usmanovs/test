import React from 'react';
import { motion } from 'motion/react';
import { Scissors, Zap, Sparkles, User } from 'lucide-react';

const services = [
  {
    title: "Signature Cut",
    price: "$45",
    description: "Precision haircut tailored to your face shape and style preference.",
    icon: Scissors,
  },
  {
    title: "Luxury Shave",
    price: "$35",
    description: "Traditional hot towel shave with premium oils and straight razor.",
    icon: Sparkles,
  },
  {
    title: "Beard Sculpting",
    price: "$25",
    description: "Detailed shaping and conditioning for the modern gentleman.",
    icon: Zap,
  },
  {
    title: "The Full Ritual",
    price: "$90",
    description: "Our signature cut, shave, and facial treatment for total rejuvenation.",
    icon: User,
  }
];

export const Services = ({ t }: { t: any }) => {
  return (
    <section id="services" className="py-32 bg-dark relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-xl">
            <h2 className="text-5xl md:text-7xl mb-6">{t.title}</h2>
            <p className="text-white/50 text-lg font-light">
              {t.subtitle}
            </p>
          </div>
          <div className="font-mono text-xs uppercase tracking-widest text-gold">
            {t.tag}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 border border-white/10">
          {t.items.map((service: any, i: number) => {
            const icons = [Scissors, Sparkles, Zap, User];
            const Icon = icons[i] || Scissors;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="bg-dark p-10 group hover:bg-white/5 transition-colors cursor-default"
              >
                <Icon className="w-8 h-8 text-gold mb-8 group-hover:scale-110 transition-transform" />
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-serif">{service.title}</h3>
                  <span className="font-mono text-gold">{service.price}</span>
                </div>
                <p className="text-white/40 font-light text-sm leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
