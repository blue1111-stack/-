
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-ink text-paper py-32 px-6 border-t-[20px] border-sealRed">
      <div className="max-w-4xl mx-auto text-center space-y-16">
        <div className="space-y-6">
          <div className="text-7xl text-sealRed font-brush opacity-80">“文章报国，道德立身”</div>
          <div className="w-16 h-16 border-4 border-sealRed mx-auto flex items-center justify-center text-sealRed font-black text-3xl bg-paper rotate-45">
            <span className="-rotate-45">公</span>
          </div>
        </div>

        <div className="h-px w-64 bg-paper/10 mx-auto" />

        <div className="space-y-6 opacity-60">
          <h4 className="text-xl font-black tracking-[0.5em] uppercase">大公报百年史鉴项目组</h4>
          <p className="text-sm italic">
            制作：第 3 小组：胡清蓝 陈韵合 黄越 赵晨语<br/>
            资料来源：中国知网、中山大学图书馆、新华社历史资料库
          </p>
          <div className="flex justify-center gap-12 pt-8 text-[10px] uppercase font-bold tracking-[0.3em]">
            <span>1902 - 1953</span>
            <span>史料研究</span>
            <span>沉浸交互</span>
            <span>北京 • 2024</span>
          </div>
        </div>
        
        <p className="text-[10px] opacity-20 uppercase tracking-widest">向中国新闻界前辈致敬</p>
      </div>
    </footer>
  );
};

export default Footer;
