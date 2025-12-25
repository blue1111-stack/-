import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ACT1_CHARACTERS } from '../constants';
import { Info, Zap, Quote, Camera } from 'lucide-react';

/**
 * =====================================================================
 * 【内部通用组件】
 * =====================================================================
 */
const SmartImage = ({ label, className = "", style = {} }: { label: string, className?: string, style?: React.CSSProperties }) => (
  <div className={`placeholder-box rounded-sm shadow-md overflow-hidden bg-ink/5 border-2 border-dashed border-ink/20 flex flex-col items-center justify-center ${className}`} style={style}>
    <Camera size={24} strokeWidth={1} className="mb-2 opacity-30" />
    <span className="text-[10px] font-bold uppercase tracking-widest text-ink/40 text-center px-4">
      {label}
    </span>
  </div>
);

const Act1: React.FC = () => {
  const [balance, setBalance] = useState(0); // -1: Idealism, 1: Power
  const [selectedChar, setSelectedChar] = useState<string | null>(null);

  return (
    <section id="act1" className="py-32 px-6 max-w-7xl mx-auto space-y-32 relative">
      {/* 章节标题 */}
      <div className="space-y-6 text-left">
        <div className="space-y-2">
          <span className="text-sealRed font-bold text-xs uppercase tracking-[0.4em]">Act 01</span>
          <h2 className="text-6xl md:text-8xl font-black tracking-tight ink-bleed">英记大公报：诞生与浮沉</h2>
        </div>
        <h3 className="text-3xl font-brush text-sealRed opacity-90">
          (1902-1925) 在权力更替的夹缝中生存
        </h3>
      </div>

      {/* --- 新设计的图文特稿区域 --- */}
      <div className="grid md:grid-cols-12 gap-16 items-center relative">
        {/* 背景大字水印 */}
        <div className="absolute top-0 left-0 pointer-events-none select-none text-[18rem] md:text-[24rem] font-brush text-ink/[0.03] -translate-x-16 -translate-y-20 z-0">
          创
        </div>
        
        {/* 左侧文字排版 */}
        <div className="md:col-span-8 space-y-12 relative z-10">
          {/* 第一段：首字下沉 */}
          <p className="text-xl md:text-2xl leading-relaxed text-ink/80 font-serif first-letter:text-8xl first-letter:font-brush first-letter:text-sealRed first-letter:mr-4 first-letter:float-left first-letter:leading-[0.8] text-justify">
            1902年，英敛之在天津法租界创办《大公报》。彼时的中国，正处于清末新政与革命风暴的前夜。报纸以‘忘己之为大，无私之谓公’为信条，试图在保皇与革命之间寻找一条改良主义的道路。在这个风雨飘摇的时代，墨水成为了对抗旧世界最锋利的武器。
          </p>

          {/* 第二段：重点引文块 */}
          <div className="bg-sealRed/5 border-l-[6px] border-sealRed p-8 md:p-10 relative">
            <Quote className="absolute -top-6 -left-4 text-sealRed/20 w-16 h-16" />
            <p className="text-xl md:text-3xl italic font-serif leading-relaxed text-ink/90 text-justify">
              “从袁世凯称帝到军阀混战，大公报早期的历史就是一部在夹缝中求生存的历史。它见证了王朝的崩塌，也记录了共和的艰难起步。”
            </p>
          </div>

          {/* 第三段：总结与装饰线 */}
          <div className="border-l border-dashed border-ink/20 pl-8 space-y-6">
            <p className="text-lg md:text-xl font-serif text-ink/60 leading-relaxed text-justify">
              权力的更迭从未停止，但大公报人手中的那支笔，始终在努力锚定一个真实而独立的中国。在旧制度的废墟与新时代的黎明之间，他们用墨水刻画着民族的疼痛与希望，让真相在枪炮声中依然清晰可辨。
            </p>
            <div className="h-px w-32 bg-sealRed/30" />
            <p className="text-sm font-black text-sealRed uppercase tracking-[0.3em] font-serif">
              —— 历史的见证与民族的启蒙
            </p>
          </div>
        </div>

        {/* 右侧复古相框图片 */}
        <div className="md:col-span-4 flex justify-center">
          <motion.div 
            whileHover={{ scale: 1.05, rotate: 0 }}
            className="relative group border-4 border-double border-ink/20 p-4 shadow-2xl bg-white rotate-3 transition-all duration-500 max-w-sm w-full"
          >
            <SmartImage 
              label="1902年天津创刊影像" 
              className="aspect-[3/4.5] w-full sepia contrast-110 brightness-95 group-hover:sepia-0 group-hover:contrast-100 group-hover:brightness-100 transition-all duration-700" 
            />
            <div className="mt-6 border-t border-ink/10 pt-4 text-center">
              <span className="font-brush text-3xl text-ink/60 block mb-1">大公報</span>
              <span className="text-[10px] font-bold text-ink/30 uppercase tracking-widest font-serif">VOL. 01 • TIANJIN 1902</span>
            </div>
            {/* 模拟相片角贴 */}
            <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-ink/10 -m-1" />
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-ink/10 -m-1" />
          </motion.div>
        </div>
      </div>

      {/* 历史博弈部分 (保留并调整间距) */}
      <div className="pt-24 grid lg:grid-cols-2 gap-20 items-center border-t border-ink/5">
        {/* 左：理想主义 */}
        <div className="space-y-12">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-paper border-2 border-ink rounded-full shadow-lg">
              <Zap className="text-sealRed" />
            </div>
            <h3 className="text-3xl font-black italic font-brush tracking-widest">理想主义：文人论政</h3>
          </div>

          <div className="grid gap-8">
            {ACT1_CHARACTERS.map(char => (
              <motion.div
                key={char.name}
                whileHover={{ x: 10 }}
                onClick={() => setSelectedChar(char.name)}
                className="p-8 border-l-4 border-sealRed bg-white shadow-sm cursor-pointer relative group transition-all"
              >
                <div className="absolute top-4 right-4 opacity-10 group-hover:opacity-100 transition-opacity">
                  <Info size={16} />
                </div>
                <h4 className="text-2xl font-bold mb-2 font-serif">{char.name} <span className="text-sm font-normal text-ink/40 ml-2 font-sans">{char.role}</span></h4>
                <p className="text-ink/60 italic font-serif">{char.description}</p>
                
                <AnimatePresence>
                  {selectedChar === char.name && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="mt-4 pt-4 border-t border-ink/10 text-base leading-relaxed font-serif text-ink/80"
                    >
                      {char.story}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 右：现实引力 */}
        <div className="space-y-12">
          <div className="bg-ink/5 p-12 rounded-sm border border-ink/10 relative overflow-hidden shadow-inner">
             <div className="text-center mb-12">
               <h4 className="text-2xl font-black mb-4 font-serif">现实引力：政治资本</h4>
               <p className="text-sm text-ink/40 font-serif italic">1916年王郅隆收购，报纸一度沦为“安福系”喉舌</p>
             </div>

             <div className="relative h-64 flex flex-col items-center justify-center">
                <motion.div 
                  animate={{ rotate: balance * 20 }}
                  className="w-full h-2 bg-ink relative rounded-full"
                >
                  <div className="absolute -left-12 -top-12 text-center w-24">
                    <div className="text-[10px] font-bold uppercase mb-2 tracking-widest opacity-40">言论独立</div>
                    <div className="w-14 h-14 bg-white border-2 border-ink rounded-sm mx-auto flex items-center justify-center shadow-lg font-brush text-2xl">言</div>
                  </div>
                  <div className="absolute -right-12 -top-12 text-center w-24">
                    <div className="text-[10px] font-bold uppercase mb-2 tracking-widest opacity-40">政治资本</div>
                    <div className="w-14 h-14 bg-ink text-paper rounded-sm mx-auto flex items-center justify-center shadow-lg font-brush text-2xl">权</div>
                  </div>
                </motion.div>
                <div className="w-1 h-32 bg-ink/10 mt-[-2px]" />
                
                <div className="mt-8 flex gap-4">
                  <button 
                    onClick={() => setBalance(-1)}
                    className="px-6 py-2 border-2 border-ink text-xs font-bold hover:bg-ink hover:text-white transition-all rounded-sm uppercase tracking-widest"
                  >
                    英敛之时期
                  </button>
                  <button 
                    onClick={() => setBalance(1)}
                    className="px-6 py-2 bg-ink text-paper text-xs font-bold hover:bg-sealRed border-2 border-ink transition-all rounded-sm uppercase tracking-widest"
                  >
                    王郅隆时期
                  </button>
                </div>
             </div>

             <AnimatePresence>
               {balance === 1 && (
                 <motion.div
                   initial={{ opacity: 0, y: 20 }}
                   animate={{ opacity: 1, y: 0 }}
                   exit={{ opacity: 0, y: 20 }}
                   className="absolute inset-0 bg-ink/95 backdrop-blur-md flex flex-col items-center justify-center p-8 text-white text-center z-50"
                 >
                    <motion.div 
                      animate={{ x: [-2, 2, -2] }}
                      transition={{ duration: 0.1, repeat: Infinity }}
                      className="text-4xl font-black text-sealRed mb-4 font-serif"
                    >
                      关东大地震 (1923)
                    </motion.div>
                    <p className="italic text-lg font-serif mb-4">“王郅隆客死异乡，安福系财神梦碎。”</p>
                    <p className="text-xs text-white/40 font-serif leading-relaxed">
                      依附于军阀权力的报业终随政治的崩坏而凋零。<br/>
                      英记大公报的历史，在此画上了充满悲剧色彩的句点。
                    </p>
                    <button 
                      onClick={() => setBalance(0)} 
                      className="mt-8 px-6 py-2 border border-white/20 text-[10px] uppercase tracking-[0.3em] hover:bg-white hover:text-ink transition-all"
                    >
                      重置历史
                    </button>
                 </motion.div>
               )}
             </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Act1;
