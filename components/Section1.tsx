
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CONCESSIONS } from '../constants';
// Fix: Import ConcessionPoint instead of ConcessionInfo
import { ConcessionPoint } from '../types';

const Section1: React.FC = () => {
  // Fix: Use ConcessionPoint type for the selected state
  const [selected, setSelected] = useState<ConcessionPoint | null>(null);

  return (
    <section className="py-12 md:py-20 grid md:grid-cols-2 gap-12 items-center">
      <div>
        <h2 className="text-4xl font-bold text-sealRed mb-6">1902–1925: Survival in the Cracks</h2>
        <div className="space-y-4 text-lg leading-relaxed text-ink/90">
          <p>
            Founded in the twilight of the Qing Dynasty, Ta Kung Pao was born in a period of immense turmoil. To survive the watchful eye of the imperial censors, it set up shop in the concessions of Tianjin.
          </p>
          <p>
            During this era, the newspaper pioneered "plain-language" (Baihua) journalism, making the news accessible to the common people while maintaining a fierce intellectual independence.
          </p>
          <p className="font-bold italic border-l-4 border-sealRed pl-4">
            Click on the map points to explore the paper's early sanctuaries.
          </p>
        </div>
      </div>

      <div className="relative bg-sepia/20 border-2 border-ink/30 rounded-lg p-4 aspect-square shadow-inner">
        {/* Abstract Map of Tianjin Concessions */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-10">
           <svg viewBox="0 0 200 200" className="w-full h-full stroke-ink fill-none">
              <path d="M20,100 Q100,20 180,100 T20,100" />
              <path d="M40,20 L160,180" />
              <path d="M20,150 L180,50" />
           </svg>
        </div>
        
        <div className="relative w-full h-full border border-ink/10 rounded overflow-hidden">
          {CONCESSIONS.map((c) => (
            <button
              key={c.id}
              onClick={() => setSelected(c)}
              className={`absolute w-6 h-6 rounded-full border-2 border-paper transition-all duration-300 transform -translate-x-1/2 -translate-y-1/2 z-10 ${
                selected?.id === c.id ? 'bg-sealRed scale-150 shadow-lg' : 'bg-ink hover:bg-sealRed'
              }`}
              // Fix: Access x and y directly from c, not position.x/position.y
              style={{ left: `${c.x}%`, top: `${c.y}%` }}
            >
              <span className="absolute -top-6 left-1/2 -translate-x-1/2 whitespace-nowrap text-xs font-bold bg-paper px-1 rounded border border-ink/20">
                {c.title}
              </span>
            </button>
          ))}
          
          <div className="absolute bottom-4 left-4 right-4 bg-paper/90 backdrop-blur-sm border border-ink/30 p-4 rounded min-h-[140px] flex flex-col justify-center transition-all duration-500">
            <AnimatePresence mode="wait">
              {selected ? (
                <motion.div
                  key={selected.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <h4 className="text-xl font-bold text-sealRed underline decoration-ink/20 mb-2">{selected.title}</h4>
                  <p className="text-sm italic leading-snug">{selected.description}</p>
                </motion.div>
              ) : (
                <motion.p
                  key="placeholder"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center text-ink/60 italic"
                >
                  "In the cracks of sovereignty, the ink found its room to breathe."
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Section1;
