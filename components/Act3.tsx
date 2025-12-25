
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FATE_CHOICES } from '../constants';
import { GitBranch, MapPin, CheckCircle2 } from 'lucide-react';

const Act3: React.FC = () => {
  const [fates, setFates] = useState<Record<string, string>>({});

  const destinations = [
    { id: 'beijing', label: '北京 (改组全国版)', color: 'bg-sealRed' },
    { id: 'chongqing', label: '重庆 (改为地方党报)', color: 'bg-ink' },
    { id: 'hongkong', label: '香港 (海外视窗)', color: 'bg-sepia' }
  ];

  const handleAssign = (charId: string, destId: string) => {
    setFates(prev => ({ ...prev, [charId]: destId }));
  };

  const isCorrect = (charId: string) => {
    const char = FATE_CHOICES.find(c => c.id === charId);
    return fates[charId] === char?.destination;
  };

  return (
    <section id="act3" className="py-32 px-6 max-w-7xl mx-auto space-y-24">
      <div className="text-center space-y-6">
        <h2 className="text-6xl font-black tracking-tighter">第三章：十字路口</h2>
        <p className="text-2xl text-sealRed font-bold italic">1949 — 1953: 殊途与归宿</p>
        <div className="w-16 h-1 bg-ink mx-auto" />
      </div>

      <div className="relative p-12 bg-sepia/10 border-2 border-ink/10 rounded-xl space-y-16 overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-5">
           <GitBranch size={200} />
        </div>

        <div className="max-w-3xl mx-auto text-center space-y-4 relative z-10">
          <p className="text-xl italic">
            “新闻的公共性与批判性，是在制度压力中不断被谈判、被争取的。”
          </p>
          <p className="text-sm text-ink/40">点击下方报人/分馆，为他们选择最终的历史归宿：</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 relative z-10">
          {FATE_CHOICES.map(char => (
            <div key={char.id} className="p-6 bg-paper border border-ink/10 shadow-sm flex flex-col gap-6">
              <div className="space-y-2">
                <h4 className="text-2xl font-black">{char.name}</h4>
                <p className="text-xs text-ink/40 font-mono uppercase tracking-widest">{char.role}</p>
              </div>

              {!fates[char.id] ? (
                <div className="flex flex-col gap-2">
                  {destinations.map(dest => (
                    <button
                      key={dest.id}
                      onClick={() => handleAssign(char.id, dest.id)}
                      className="text-left px-3 py-2 text-xs border border-ink/10 hover:border-sealRed transition-colors flex items-center justify-between group"
                    >
                      {dest.label}
                      <MapPin size={12} className="opacity-0 group-hover:opacity-100" />
                    </button>
                  ))}
                </div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className={`p-4 rounded text-white text-sm italic ${isCorrect(char.id) ? 'bg-ink' : 'bg-sealRed/80'}`}
                >
                  <div className="flex items-center gap-2 mb-2 font-bold not-italic">
                    <CheckCircle2 size={16} />
                    {isCorrect(char.id) ? '历史的选择' : '不，史实并非如此'}
                  </div>
                  {char.result}
                  <button 
                    onClick={() => setFates(prev => {
                      const n = {...prev};
                      delete n[char.id];
                      return n;
                    })}
                    className="mt-4 block text-[10px] underline uppercase opacity-60"
                  >
                    重新审视
                  </button>
                </motion.div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Act3;
