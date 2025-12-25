
import React from 'react';
import { motion } from 'framer-motion';
// Fix: Import TIMELINE instead of MIGRATION_TIMELINE
import { POLICIES, TIMELINE } from '../constants';

const Section2: React.FC = () => {
  return (
    <section className="py-12 md:py-20 space-y-24">
      {/* Four No's Policy */}
      <div className="text-center space-y-8">
        <h2 className="text-4xl font-bold text-ink">The Golden Age: The "Four No's"</h2>
        <p className="max-w-3xl mx-auto text-lg text-ink/80 italic">
          Under the leadership of Zhang Jiluan and Wu Dingchang, the paper formulated its legendary editorial policy, defining a standard for Chinese journalism that remains celebrated a century later.
        </p>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {POLICIES.map((policy, idx) => (
            <motion.div
              key={policy.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="bg-paper border-2 border-ink p-6 hover:shadow-[8px_8px_0px_rgba(44,62,80,1)] transition-all group"
            >
              <div className="text-sealRed text-4xl font-black mb-2 opacity-30 group-hover:opacity-100 transition-opacity">
                {policy.chinese}
              </div>
              <h3 className="text-2xl font-bold mb-3 border-b border-ink/10 pb-2">{policy.title}</h3>
              <p className="text-sm leading-relaxed text-ink/70 italic">
                {policy.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Migration Timeline */}
      <div className="grid md:grid-cols-2 gap-12 items-start">
        <div className="md:sticky md:top-32">
          <h2 className="text-4xl font-bold text-sealRed mb-6">Wartime Migration (1937–1945)</h2>
          <div className="space-y-4 text-lg leading-relaxed text-ink/90">
            <p>
              As the flames of war engulfed the coast, Ta Kung Pao refused to surrender its voice. Like a beacon of resistance, the editorial team moved deeper into the interior, city by city.
            </p>
            <p>
              Each move was a logistical feat of carrying printing presses, paper stocks, and a resolve that could not be silenced by Japanese bombers.
            </p>
          </div>
        </div>

        <div className="relative pl-8 border-l-2 border-ink/20 space-y-12">
          {/* Fix: Use TIMELINE instead of MIGRATION_TIMELINE */}
          {TIMELINE.map((item, idx) => (
            <motion.div
              key={item.city}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute -left-[41px] top-1 w-4 h-4 rounded-full bg-paper border-2 border-sealRed" />
              <div className="flex items-baseline gap-4 mb-1">
                <span className="text-sealRed font-black text-xl">{item.year}</span>
                <h4 className="text-2xl font-bold uppercase tracking-wide">{item.city}</h4>
              </div>
              {/* Fix: Use item.event instead of item.description as per TimelineNode type */}
              <p className="text-ink/70 italic text-sm border-b border-ink/5 pb-4">
                {item.event}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Section2;
