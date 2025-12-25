import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { POLICIES } from '../constants';
import { Map as MapIcon, Radio, X, Navigation } from 'lucide-react';

interface Location {
  id: string;
  city: string;
  pos: { top: string; left: string };
  title: string;
  content: string;
}

const LOCATIONS: Location[] = [
  { id: "tianjin", city: "天津", pos: { top: "27.5%", left: "68.5%" }, title: "起点：天津", content: "1937年卢沟桥事变后，拒绝日军检查，忍痛停刊南下。" },
  { id: "shanghai", city: "上海", pos: { top: "54.0%", left: "79.0%" }, title: "第一站：上海", content: "在租界孤岛复刊，发表《不投降论》。" },
  { id: "hankou", city: "汉口", pos: { top: "56.5%", left: "67.0%" }, title: "第二站：汉口", content: "武汉成为抗战临时中心，号召全国“在此一战”。" },
  { id: "chongqing", city: "重庆", pos: { top: "60.5%", left: "56.5%" }, title: "第三站：重庆", content: "在日机大轰炸下，大公报人在防空洞中坚持出报。" },
  { id: "guilin", city: "桂林", pos: { top: "73.0%", left: "63.5%" }, title: "第四站：桂林", content: "太平洋战争爆发后，香港版撤退至桂林岩洞中出版。" },
  { id: "hk", city: "香港", pos: { top: "82.0%", left: "71.5%" }, title: "第五站：香港", content: "1938年创办香港版，成为新中国对外的窗口。" }
];

const Act2: React.FC = () => {
  const [activeCity, setActiveCity] = useState<Location | null>(null);

  const pathD = LOCATIONS.map((loc, i) => {
    const x = parseFloat(loc.pos.left);
    const y = parseFloat(loc.pos.top);
    return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
  }).join(' ');

  return (
    <section id="act2" className="py-32 bg-ink text-paper overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 space-y-32">
        <div className="text-center space-y-6">
          <h2 className="text-6xl font-black tracking-tighter">第二章：乱世立魂</h2>
          <p className="text-2xl text-paper/60 italic font-light">1926 — 1949: “文人办报”的黄金时代</p>
          <div className="w-24 h-1 bg-sealRed mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {POLICIES.map((policy, idx) => (
            <motion.div
              key={policy.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.2 }}
              viewport={{ once: true }}
              className="group relative h-96 bg-paper/5 border border-paper/10 overflow-hidden flex flex-col justify-end p-8"
            >
              <div className="absolute top-8 left-8 text-8xl font-black text-paper/5 group-hover:text-sealRed/20 transition-colors">
                {policy.chinese}
              </div>
              <div className="relative z-10 space-y-4">
                <h4 className="text-3xl font-black border-b border-paper/20 pb-2">{policy.title}</h4>
                <p className="text-sm text-paper/60 italic leading-relaxed group-hover:text-paper transition-colors">
                  {policy.description}
                </p>
              </div>
              <div className="absolute bottom-0 left-0 h-1 bg-sealRed w-0 group-hover:w-full transition-all duration-500" />
            </motion.div>
          ))}
        </div>

        <div className="space-y-16">
          <div className="flex items-center gap-4">
            <MapIcon className="text-sealRed" />
            <h3 className="text-4xl font-black uppercase tracking-tighter">战火中的长征：流亡轨迹</h3>
          </div>

          <div className="space-y-8">
            <div className="text-lg text-paper/70 leading-relaxed max-w-3xl">
              <p>
                抗战爆发后，《大公报》坚持“不投降”的民族气节. 
                报馆几经搬迁，却从未在炮火中沉默，一支笔杆撑起了民族的脊梁。
              </p>
            </div>

            <div 
              className="relative w-full aspect-[1.43] border-4 border-paper/20 shadow-2xl overflow-hidden group"
              onClick={() => setActiveCity(null)}
            >
              <img 
                src="https://upload.wikimedia.org/wikipedia/commons/c/c2/China_old_map_1936.jpg" 
                alt="1936 China Map" 
                className="w-full h-full object-contain filter sepia-[.6] contrast-125 transition-all duration-1000"
              />

              <div className="absolute inset-0 bg-sepia/10 pointer-events-none mix-blend-multiply" />
               
              <svg 
                className="absolute inset-0 w-full h-full pointer-events-none z-10"
                viewBox="0 0 100 100" 
                preserveAspectRatio="none"
              >
                <motion.path
                  d={pathD}
                  fill="none"
                  stroke="#B22222"
                  strokeWidth="0.5"
                  strokeDasharray="2,1"
                  initial={{ pathLength: 0, opacity: 0 }}
                  whileInView={{ pathLength: 1, opacity: 0.8 }}
                  transition={{ duration: 4, ease: "easeInOut" }}
                  viewport={{ once: true }}
                />
                
                {LOCATIONS.slice(0, -1).map((loc, i) => {
                  const nextLoc = LOCATIONS[i + 1];
                  const x1 = parseFloat(loc.pos.left);
                  const y1 = parseFloat(loc.pos.top);
                  const x2 = parseFloat(nextLoc.pos.left);
                  const y2 = parseFloat(nextLoc.pos.top);
                  
                  return (
                    <motion.line
                      key={`line-${i}`}
                      x1={x1} y1={y1} x2={x2} y2={y2}
                      stroke="#B22222"
                      strokeWidth="0.8"
                      initial={{ pathLength: 0, opacity: 0 }}
                      whileInView={{ pathLength: 1, opacity: 0.6 }}
                      transition={{ delay: i * 0.6, duration: 1.2, ease: "linear" }}
                      viewport={{ once: true }}
                    />
                  );
                })}
              </svg>

              {LOCATIONS.map((loc) => (
                <button 
                  key={loc.id}
                  className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer z-20 focus:outline-none rounded-full"
                  style={{ top: loc.pos.top, left: loc.pos.left }}
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveCity(loc);
                  }}
                >
                  <div className={`absolute inset-0 bg-sealRed/40 rounded-full scale-[3] animate-ping ${activeCity?.id === loc.id ? 'opacity-100' : 'opacity-0 group-hover:opacity-40'}`} />
                  <motion.div
                    animate={{ scale: activeCity?.id === loc.id ? 1.5 : 1 }}
                    className="w-4 h-4 rounded-full bg-sealRed border-2 border-white shadow-xl relative z-20"
                  />
                  <span className="absolute top-6 left-1/2 -translate-x-1/2 px-2 py-0.5 bg-ink/80 text-white text-[10px] font-bold rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                    {loc.city}
                  </span>
                </button>
              ))}

              <AnimatePresence>
                {activeCity && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    onClick={(e) => e.stopPropagation()}
                    className="absolute bottom-4 left-4 md:bottom-8 md:left-8 w-[calc(100%-2rem)] md:w-[28rem] backdrop-blur-xl bg-white/95 border border-ink/10 shadow-2xl z-30 rounded-sm overflow-hidden flex flex-col max-h-[75%]"
                  >
                    <button 
                      onClick={() => setActiveCity(null)}
                      className="absolute top-4 right-4 text-ink/40 hover:text-sealRed transition-colors z-50"
                    >
                      <X size={20} />
                    </button>
                    
                    <div className="p-8 overflow-y-auto custom-scrollbar flex flex-col gap-6">
                      <div className="flex items-center gap-2 text-sealRed/60 mb-2">
                         <Navigation size={16} />
                         <span className="text-[10px] font-black uppercase tracking-widest">Wartime Log</span>
                      </div>

                      <h4 className="text-3xl font-black font-serif leading-tight text-ink">
                        {activeCity.title}
                      </h4>
                      
                      <div className="bg-[#f3f4f6] p-8 border border-ink/5 border-r-[10px] border-r-gray-600 rounded-sm shadow-inner space-y-6">
                        <p className="text-base md:text-lg italic font-serif leading-relaxed text-ink/90 text-justify">
                          “{activeCity.content}”
                        </p>
                      </div>
                      
                      <div className="mt-4 pt-4 border-t border-ink/5 flex items-center justify-between text-[10px] font-bold text-ink/30 uppercase tracking-widest">
                         <span>大公报史料库</span>
                         <span>1937-1945</span>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            
          </div>
        </div>

        <div className="flex justify-center pt-8">
          <div className="flex items-center gap-4 p-6 bg-paper/5 border border-paper/10 rounded max-w-2xl text-center italic">
            <Radio className="text-sealRed shrink-0" />
            <p className="text-sm text-paper/60">
              “只要能在香港多出一天的报，我们就要出一天。” —— 胡政之 (1938)
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Act2;
