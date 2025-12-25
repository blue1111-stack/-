
import React, { useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';

const Hero: React.FC = () => {
  const [isAudio, setIsAudio] = useState(false);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 100, damping: 30 });
  const springY = useSpring(mouseY, { stiffness: 100, damping: 30 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    mouseX.set(clientX);
    mouseY.set(clientY);
  };

  return (
    <section 
      onMouseMove={handleMouseMove}
      className="relative h-screen flex items-center justify-center overflow-hidden cursor-none"
    >
      {/* Sound Toggle */}
      <button 
        onClick={() => setIsAudio(!isAudio)}
        className="fixed top-24 right-8 z-50 p-2 border border-ink/20 rounded-full hover:bg-ink/5 transition-colors"
      >
        {isAudio ? <Volume2 size={20} /> : <VolumeX size={20} />}
      </button>

      {/* Background Masking Text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <h2 className="text-[20vw] font-black text-ink/[0.02] select-none font-brush">大公</h2>
      </div>

      <div className="relative z-10 text-center space-y-8">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="relative"
        >
          {/* Custom Cursor / Ink Bleed Mask */}
          <motion.div 
            style={{ 
              x: springX, 
              y: springY,
              translateX: '-50%',
              translateY: '-50%'
            }}
            className="fixed top-0 left-0 w-64 h-64 bg-sealRed/10 rounded-full blur-[80px] pointer-events-none z-0"
          />

          <div className="space-y-4">
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="w-16 h-1 bg-sealRed mx-auto mb-6"
            />
            <motion.h1 
              initial={{ letterSpacing: '1em', opacity: 0 }}
              animate={{ letterSpacing: '0.1em', opacity: 1 }}
              transition={{ duration: 2 }}
              className="text-7xl md:text-9xl font-black text-ink tracking-tighter"
            >
              大公报百年史鉴
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
              className="text-2xl md:text-3xl font-light italic text-ink/70"
            >
              国家、报业与人的命运交织
            </motion.p>
          </div>
        </motion.div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="mt-20 opacity-30 text-sm font-bold tracking-[0.5em] uppercase"
        >
          向下滚动 开启历史
        </motion.div>
      </div>

      {/* Corner Burnt Effect */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-black/5 to-transparent pointer-events-none rotate-12 -mr-32 -mt-32 border-b border-black/10" />
    </section>
  );
};

export default Hero;
