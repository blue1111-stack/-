
import React from 'react';
import { motion } from 'framer-motion';

const Section3: React.FC = () => {
  return (
    <section className="py-12 md:py-20">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-ink mb-4 italic">1949–1953: The Great Transformation</h2>
        <p className="text-lg text-ink/70 max-w-2xl mx-auto">
          The establishment of the People's Republic of China marked a fundamental shift for the paper. What was once an independent critical voice underwent reorganization to fit the new state structure.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-0 border-4 border-ink overflow-hidden shadow-2xl">
        <div className="p-10 bg-paper border-b md:border-b-0 md:border-r-4 border-ink relative group">
          <div className="absolute top-4 left-4 opacity-5 pointer-events-none text-9xl font-black">OLD</div>
          <h3 className="text-3xl font-bold mb-6 text-ink/80">The Liberal Tradition</h3>
          <ul className="space-y-4 text-ink/70 italic">
            <li className="flex gap-2">
              <span className="text-sealRed">■</span>
              <span>Diverse opinions and critical social commentary.</span>
            </li>
            <li className="flex gap-2">
              <span className="text-sealRed">■</span>
              <span>Privately funded through advertising and circulation.</span>
            </li>
            <li className="flex gap-2">
              <span className="text-sealRed">■</span>
              <span>Symbol of the "Third Force" in Chinese politics.</span>
            </li>
            <li className="flex gap-2">
              <span className="text-sealRed">■</span>
              <span>Multiple regional editions (Tianjin, Chongqing, HK).</span>
            </li>
          </ul>
          <div className="mt-8 pt-8 border-t border-ink/10">
            <p className="text-sm font-bold uppercase text-ink/40 tracking-widest">Pre-1949 Status</p>
          </div>
        </div>

        <div className="p-10 bg-sepia/10 relative group">
          <div className="absolute top-4 right-4 opacity-5 pointer-events-none text-9xl font-black">NEW</div>
          <h3 className="text-3xl font-bold mb-6 text-sealRed">The Reorganization</h3>
          <ul className="space-y-4 text-ink/90">
            <li className="flex gap-2">
              <span className="text-ink">●</span>
              <span>The Chongqing edition becomes the <span className="font-bold">Southwest Daily</span>, a party organ.</span>
            </li>
            <li className="flex gap-2">
              <span className="text-ink">●</span>
              <span>Nationalization of media resources across the mainland.</span>
            </li>
            <li className="flex gap-2">
              <span className="text-ink">●</span>
              <span>Hong Kong edition persists with a pro-Beijing editorial line.</span>
            </li>
            <li className="flex gap-2">
              <span className="text-ink">●</span>
              <span>The end of the "Four No's" as an operational framework.</span>
            </li>
          </ul>
          <div className="mt-8 pt-8 border-t border-ink/10">
            <p className="text-sm font-bold uppercase text-sealRed/60 tracking-widest">1953 Consensus</p>
          </div>
        </div>
      </div>
      
      <div className="mt-12 text-center italic text-ink/60 text-sm max-w-xl mx-auto">
        "In 1953, the Tianjin and Shanghai headquarters merged, eventually leading to the paper we know today, largely centered in Hong Kong, carrying the historic name but a different soul."
      </div>
    </section>
  );
};

export default Section3;
