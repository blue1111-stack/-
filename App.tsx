import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Camera, Map as MapIcon, Users, History, 
  Quote, Globe, Compass, X,
  Landmark, Shield, Navigation, User, Newspaper, Eye, ChevronDown
} from 'lucide-react';

/**
 * =====================================================================
 * 【样式配置】
 * =====================================================================
 */
const evolutionStyles = {
  party: { border: 'border-red-800', bg: 'bg-[#FDF6E3]', cardBg: 'bg-red-800/5', text: 'text-red-900', tag: '纳入体制', accent: 'bg-red-800' },
  merged: { border: 'border-stone-600', bg: 'bg-[#E5E7EB]', cardBg: 'bg-stone-600/5', text: 'text-stone-800', tag: '短暂独立', accent: 'bg-stone-600' },
  main: { border: 'border-amber-700', bg: 'bg-white', cardBg: 'bg-white', text: 'text-amber-900', tag: '正统延续', accent: 'bg-amber-700' },
  hk: { border: 'border-blue-800', bg: 'bg-blue-50/50', cardBg: 'bg-blue-50/50', text: 'text-blue-900', tag: '海外窗口', accent: 'bg-blue-800' }
};

/**
 * =====================================================================
 * 【核心内容数据库】
 * =====================================================================
 */
const contentData = {
  hero: {
    title: "一支笔的浮沉",
    subtitle: "《大公报》与百年中国",
    concept: "时局、报业与报人的命运交响",
    members: "第3小组：陈韵合、胡清蓝、黄越、赵晨语"
  },

  act1: {
    title: "第一幕：英记大公报的诞生与浮沉",
    subtitle: "1902-1925：在权力更替的夹缝中生存",
    description: "英记《大公报》的命运是 1900—1925 年中国时局的缩影。列强挤压让英记《大公报》在不同租界中迁移， 革命动荡让报人的命运跌宕，在军阀混战中，《大公报》成为安福系的喉舌，随着政派力量的此消彼长，《大公报》走向衰亡。",

    governmentCases: [
      {
        id: "japan",
        name: "东北局势紧张，列强对华侵略加深（1895年-1905年）",
        situation: "沙俄占领东北铁路沿线，实施军事驻扎与事实统治。\n日本在甲午战争后迅速崛起，伸向东北与朝鲜半岛。\n英、德、美在华经济扩张加剧，“瓜分中国”危机最为严重。",
        newspaper: "1902年6月17日，《大公报》在天津法租界首次出版。\n【拒法控制】拒绝法国领事安插“出名人”以控制报务大权的企图。\n【坚持反俄】顶住俄方施压，持续刊文谴责沙俄侵略，导致法领事不满。\n【博弈生存】为保言论独立，被迫迁入日租界，利用列强势力平衡延续报脉。"
      },

      {
        id: "qing",
        name: "清末新政与革命思潮（1901-1911）",
        situation: "受辱求和，国内政治腐败，改革半途而废。\n各地革命组织建立，反清风潮上升。\n社会舆论转向要求改革甚至革命。",
        newspaper: "【舆论阵地】利用法租界“治外法权”作为政治避风港，对抗清廷压力。\n【早期立场】支持“新政”，积极呼吁立宪与教育改革。\n【立场转变】因新政流于形式，转为犀利揭露官场敷衍与腐败。"
      },
      {
        id: "russia",
        name: "日俄战争爆发（1904—1905）",
        situation: " 中国领土成为战场，两国争夺满洲主导权。\n清政府“中立”实则无能，被动观望。\n日本与英国结盟，列强间势力重新洗牌。\n【舆论氛围】出现“中日合作保国”的声音。",
        newspaper: "在英敛之的主持下，宣扬“中日联盟”以保全国家\n法国领事无法容忍，被迫从法租界搬至日租界。\n报道逐渐强调国家主权与民族利益。\n通过时事评论，激发公众对“瓜分危机”的警惕，助推革命思潮。"
      }

    ]
  },

  section2: {
    meta: {
      title: "第二幕：新记大公报的坚守与漂泊",
      subtitle: "1926-1949：笔铸风骨，纸映山河",
      description: "新记《大公报》的兴衰，是 1926-1949 年中国时局的鲜活镜像：北洋乱局中立足→抗战烽火中坚守→内战分裂中分化，报人以笔为刃，在时代浪潮里书写专业与风骨，最终随政权更迭走向不同归宿。"
    },
    
    part1: {
      title: "新记续统：三驾马车",
      desc: "1926年，吴鼎昌、胡政之、张季鸾三人重组大公报，确立'四不主义'，在军阀混战中开辟出一条独立的言论道路。",
      policies: [
        { title: "不党", chinese: "不党", desc: "拒绝依附任何政党，保持独立判断" },
        { title: "不卖", chinese: "不卖", desc: "拒绝接受任何政治津贴，维护经济独立" },
        { title: "不私", chinese: "不私", desc: "破除家族私产传统，为社会公器" },
        { title: "不盲", chinese: "不盲", desc: "抵制激进民粹情绪，坚持理性声音" }
      ],
      triumvirate: [
        { name: "吴鼎昌", role: "社长", desc: "以实业资本奠定报馆经济基础，主张'商业独立才能言论独立'。", avatar: "" },
        { name: "胡政之", role: "总经理", desc: "采访巴黎和会第一人，也是报馆经营管理的操盘手。", avatar: "" },
        { name: "张季鸾", role: "总编辑", desc: "主笔政，以'文人论政'享誉全国，其社评被视为'中国舆论之权威'。", avatar: "" }
      ]
    },

    mapData: {
      title: "抗战烽火中的 “舆论旗帜”(1931-1945)",
      desc: "一路流亡，一路发声：战火中的办报长征",
      locations: [
        { id: "tianjin", city: "天津", pos: { top: "39%", left: "65%" }, title: "起点：天津", content: "1937年8月沦陷停刊。停刊启事:‘决与中华民国在津合法统治同其运命’。拒绝在日占区出版。" },
        { id: "shanghai", city: "上海", pos: { top: "63%", left: "73%" }, title: "第一站：上海", content: "淞沪会战报道主力。1937年12月因拒日军新闻检查停刊。王芸生发表《不投降论》。" },
        { id: "hankou", city: "汉口", pos: { top: "62%", left: "59%" }, title: "第二站：汉口", content: "1937年12月创刊，大量报道敌后抗战。见证国共合作蜜月期。" },
        { id: "chongqing", city: "重庆", pos: { top: "63%", left: "52%" }, title: "第三站：重庆", content: "1938-1945，战时首都的言论心脏。报馆数次被炸毁，员工在防空洞内坚持出报，从未间断。" },
        { id: "guilin", city: "香港", pos: { top: "86%", left: "63%" }, title: "第四站：香港", content: "1938年8月创刊，海外窗口。独家刊载汪日密约，销量大增。" },
        { id: "hk", city: "桂林", pos: { top: "80%", left: "55%" }, title: "第五站：桂林", content: "1941年12月港版人员内迁创办，大后方文化重镇。" }
      ]
    },

    figures: [
      {
        name: "张季鸾",
        title: "以生命殉信仰 “报界宗师”",
        desc: "《国人应共知警惕》\n全面抗战爆发后，在上海租界怒斥南京大屠杀，在重庆防空洞咳血改稿\n《大公报》获密苏里新闻学院奖章\n肺结核晚期仍坚持撰写 “团结抗战” 社评，临终前仍在改稿。",
        image: "" 
      },
      {
        name: "王芸生",
        title: "炮火中崛起的“笔阵主将”",
        desc: "《大时代中的大上海》\n《不投降论》立誓\n《台儿庄胜利以后》社评\n1943年《看重庆，念中原》\n从普通编辑到掌舵一方，他在炮火中完成蜕变，更读懂战时报人 “独立” 背后的勇气与枷锁。",
        image: "" 
      },
      {
        name: "范长江",
        title: "因信仰分道的“先锋记者”",
        desc: "《中国的西北角》\n《动荡之西北大局》主张“团结各党派抗战”\n这场抉择既是个人信仰的归宿，更折射出战时 “中间派报人” 的立场困境。",
        image: "" 
      },
      {
        name: "徐铸成",
        title: "流亡中守风骨“报界中坚”",
        desc: "《广州探险记》\n邀进步学者倡“民主抗战”，刊八路军游击战报道。\n埋设备、毁档案，贴身藏最后一期报纸小样突围。\n无显赫资历却每遇抉择必守底线，成为普通报人在乱世中守护民族尊严的缩影。",
        image: "" 
      }
    ]
  },

  section3: {
    meta: {
      title: "第三幕：历史的十字路口",
      subtitle: "1949-1953：殊途与归宿",
      intro: "1949年，随着新政权的建立，旧有的报业体系面临彻底重构. 大公报的四个版本，以及无数报人的命运，在时代的洪流中走向了不同的终局。"
    },
    
    editions: [
      {
        id: "cq_edition",
        name: "重庆版",
        tag: "纳入体制",
        status: "改组为《重庆日报》",
        desc: "1952年停刊，硬件与人员被官方接收。",
        popupContent: "【重庆版的结局】\n1952年8月，重庆《大公报》正式停刊。其厂房、设备及大部分人员被中共重庆市委机关报《重庆日报》接收。这意味着大公报在西南地区的民营历史彻底终结，完全融入了党报体制。",
        colorKey: "party"
      },
      {
        id: "tj_edition",
        name: "天津版",
        tag: "短暂独立",
        status: "改为《进步日报》",
        desc: "服务于知识分子改造，后并入北京。",
        popupContent: "【天津版的变迁】\n天津版改组为《进步日报》，定位为“适应知识分子需要的报纸”。虽然保留了部分大公报骨干，但实质上已纳入新政权的宣传体系。1953年，该报再次与上海版合并，北上成立北京《大公报》。",
        colorKey: "merged"
      },
      {
        id: "sh_edition",
        name: "上海/北京版",
        tag: "正统延续",
        status: "北上迁京",
        desc: "王芸生率队北上，专注于财经报道。",
        popupContent: "【北京版的诞生】\n1953年，在周恩来总理的亲自过问下，上海《大公报》与天津《进步日报》合并，北上迁往北京，出版新的《大公报》。它不再是综合性大报，而是转型为以财经、国际问题为主的专业性报纸，继续由王芸生主持。",
        colorKey: "main"
      },
      {
        id: "hk_edition",
        name: "香港版",
        tag: "海外窗口",
        status: "留守孤岛",
        desc: "费彝民住持，成为对外统战阵地。",
        popupContent: "【香港版的坚守】\n1948年复刊的香港版，成为大公报体系中唯一保留原名、且身处资本主义社会的版本。在费彝民社长的带领下，它既是新中国的“喉舌”，又是海外华侨了解祖国的窗口，在复杂的国际统战工作中发挥了独特作用。",
        colorKey: "hk"
      }
    ],

    people: [
      {
        id: "wangyunsheng",
        name: "王芸生",
        role: "社评灵魂",
        tag: "北上",
        shortDesc: "从《不投降论》到《对上海发刊辞》，他选择了拥抱新政权。",
        popupContent: "【性格火爆的王芸生】\n王芸生1929年为张季鸾慧眼识得，当时 he 屡次写文章批驳张季鸾的观点，打了几场笔仗，倒让张季鸾对这个年轻人十分欣赏，将他聘请到《大公报》。 王的才华不逊色于张，但性格比他的恩师激烈得多. 他在国民党内对官员极为不屑。蒋介石对陈布雷感慨：‘张季鸾在世的时候，《大公报》还提出一些很好的建议，还是比较友好的。王芸生当政之后，尤其是现在，是在恶毒地骂我们啊。’"
      },
      {
        id: "wangwenbin",
        name: "王文彬",
        role: "职业经理人",
        tag: "留守",
        shortDesc: "由民营报馆经理转身为党报副社长。",
        popupContent: "【见证黎明前的时刻】\n1945年8月28日，毛泽东飞抵重庆。9月5日下午，毛泽东邀请王芸生、《大公报》记者孔昭恺和采访主任王文彬长谈。“不是我们要另起炉灶，而是国民党炉灶里不许我们造饭。”毛泽东特意留下他们吃便饭，翌日《大公报》在第二版以大标题发表报道。"
      },
      {
        id: "fanchangjiang",
        name: "范长江",
        role: "战地记者",
        tag: "投身新政",
        shortDesc: "曾深入大西北写下《中国的西北角》，解放后迅速投身新政。",
        popupContent: "【广交好友的范长江】\n范长江开朗热情。他常说，做记者重要的是交朋友。他的朋友无所不有：从政府的部长到军队的司令，以至土司、活佛、喇嘛。正是这种广交朋友的气概，使他采访路子广，同时时代的记者几乎无人能比。"
      },
      {
        id: "feiyimin",
        name: "费彝民",
        role: "外交报人",
        tag: "南下",
        shortDesc: "在香港长袖善舞，搭建中外沟通桥梁。",
        popupContent: "【费彝民的舞台】\n1963年，费彝民促成了孟小冬与马连良、张君秋等人在香港的会面. 很多难于蜀道的事，到了费彝民手中，似乎都变得游陵有余。《大公报》同仁赞誉他是‘处理对外关系的第一流人选’，对立人士也佩服他是‘统战高手’。"
      }
    ],

    footerQuote: "新闻的公共性与批判性，是在制度压力中不断被谈判、被争取、被争取。平衡报道与坚守立场，是那个时代最艰难的必修课。"
  }
};

/**
 * =====================================================================
 * 【通用组件】
 * =====================================================================
 */

const SmartImage = ({ label, className = "", style = {} }: { label: string, className?: string, style?: React.CSSProperties }) => (
  <div className={`placeholder-box rounded-sm shadow-md overflow-hidden bg-ink/5 border-2 border-dashed border-ink/20 ${className}`} style={style}>
    <Camera size={24} strokeWidth={1} className="mb-2 opacity-30" />
    <span className="text-[10px] font-bold uppercase tracking-widest text-ink/40 text-center px-4">
      {label}
    </span>
  </div>
);

/**
 * =====================================================================
 * 【第二幕专用组件：InteractiveWarMap (静态图片 + CSS定位)】
 * =====================================================================
 */

const InteractiveWarMap = ({ data }: { data: any }) => {
  const [activeCity, setActiveCity] = useState<any>(data.locations[0]);
  const [showPopup, setShowPopup] = useState(true);

  const handleCityClick = (loc: any) => {
    setActiveCity(loc);
    setShowPopup(true);
  };

  // 生成 SVG 路径 D 属性：天津 -> 上海 -> 汉口 -> 重庆 -> 桂林 -> 香港
  const pathD = data.locations.map((loc: any, i: number) => {
    const x = parseFloat(loc.pos.left);
    const y = parseFloat(loc.pos.top);
    return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
  }).join(' ');

  return (
    <div className="relative w-full aspect-[1.43] border-4 border-ink shadow-[20px_20px_0_rgba(26,26,26,0.1)] overflow-hidden bg-paper group">
      {/* 历史底图：1936年民国地图 */}
      <img 
        src="https://upload.wikimedia.org/wikipedia/commons/c/c2/China_old_map_1936.jpg" 
        alt="1936 China Historic Map" 
        className="w-full h-full object-contain brightness-95 contrast-110 filter sepia-[.6] contrast-125 transition-all duration-1000"
      />
      
      {/* 2. 复古滤镜层 */}
      <div className="absolute inset-0 bg-sepia/10 pointer-events-none mix-blend-multiply" />

      {/* 动态连接线层 (SVG) */}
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
        />
        {/* 逐段描边动画提升视觉引导性 */}
        {data.locations.slice(0, -1).map((loc: any, i: number) => {
          const next = data.locations[i+1];
          const x1 = parseFloat(loc.pos.left);
          const y1 = parseFloat(loc.pos.top);
          const x2 = parseFloat(next.pos.left);
          const y2 = parseFloat(next.pos.top);
          return (
            <motion.line 
              key={i}
              x1={x1} y1={y1} x2={x2} y2={y2}
              stroke="#B22222"
              strokeWidth="0.8"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 0.6 }}
              transition={{ delay: i * 0.6, duration: 1.2 }}
            />
          );
        })}
      </svg>

      {/* 3. 坐标点层 */}
      {data.locations.map((loc: any) => {
        const isActive = activeCity?.id === loc.id;
        return (
          <div 
            key={loc.id}
            className="absolute z-20 -translate-x-1/2 -translate-y-1/2 cursor-pointer group/pin"
            style={{ top: loc.pos.top, left: loc.pos.left }}
            onClick={() => handleCityClick(loc)}
          >
            <div className={`absolute inset-0 rounded-full bg-sealRed/40 scale-[3] ${isActive ? 'animate-ping' : 'hidden group-hover/pin:block'}`} />
            <motion.div
              animate={{ 
                scale: isActive ? 1.6 : 1,
                backgroundColor: isActive ? "#B22222" : "#1A1A1A"
              }}
              className="w-4 h-4 rounded-full border-2 border-white shadow-xl relative z-10"
            />
            <span className={`absolute top-6 left-1/2 -translate-x-1/2 px-2 py-0.5 text-[10px] font-black uppercase tracking-widest whitespace-nowrap rounded transition-all duration-300 ${isActive ? 'bg-sealRed text-white opacity-100 translate-y-0' : 'bg-ink/60 text-white opacity-0 -translate-y-2 group-hover/pin:opacity-100 group-hover/pin:translate-y-0'}`}>
              {loc.city}
            </span>
          </div>
        );
      })}

      {/* 5. 交互弹窗 */}
      <AnimatePresence mode="wait">
        {showPopup && activeCity && (
          <motion.div 
            key={activeCity.id}
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            className="absolute bottom-4 left-4 md:bottom-8 md:left-8 w-[calc(100%-2rem)] md:w-[32rem] backdrop-blur-xl bg-white/95 border border-ink/10 shadow-2xl z-30 rounded-sm overflow-hidden flex flex-col max-h-[75%]"
          >
            {/* 关闭按钮 */}
            <button 
              onClick={(e) => { e.stopPropagation(); setShowPopup(false); }}
              className="absolute top-4 right-4 p-1.5 hover:bg-ink/10 rounded-full z-10 transition-colors"
            >
              <X size={18} className="text-ink/40" />
            </button>

            {/* 弹窗内容区 */}
            <div className="p-8 overflow-y-auto custom-scrollbar flex flex-col gap-6">
              <div className="flex items-center justify-between border-b border-sealRed/20 pb-2">
                <span className="text-[11px] font-black text-sealRed uppercase tracking-[0.4em] font-serif">WARTIME LOG</span>
                <Navigation size={16} className="text-ink/20" />
              </div>

              <div className="space-y-1">
                <h4 className="text-3xl font-black text-ink tracking-tighter font-serif leading-tight">
                  {activeCity.title}
                </h4>
                <div className="h-0.5 bg-ink/5 w-1/4" />
              </div>

              {/* 内容区块 */}
              <div className="bg-[#f3f4f6] p-8 border border-ink/5 border-r-[10px] border-r-gray-600 rounded-sm shadow-inner space-y-6">
                <SmartImage 
                  label={`${activeCity.city} 历史影像预留`} 
                  className="aspect-video w-full opacity-50 bg-white/50 shadow-sm" 
                />
                
                <p className="text-base md:text-lg italic font-serif leading-relaxed text-ink/90 text-justify">
                  “{activeCity.content}”
                </p>
              </div>

              <div className="pt-2 flex items-center justify-between text-[10px] font-black uppercase tracking-widest text-ink/30 border-t border-ink/5">
                 <div className="flex items-center gap-2">
                   <div className="w-2 h-2 rounded-full bg-sealRed animate-pulse" />
                   <span>大公报史料库 · 纪实</span>
                 </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="absolute top-6 left-6 p-6 bg-ink/90 backdrop-blur-lg text-paper border border-paper/10 max-w-xs z-30 shadow-2xl pointer-events-none">
         <div className="flex items-center gap-3 mb-3">
            <Compass size={28} className="text-sealRed" />
            <h3 className="text-2xl font-black italic font-brush tracking-widest">{data.title}</h3>
         </div>
         <p className="text-xs font-serif italic opacity-50 leading-relaxed border-t border-paper/10 pt-3">
           {data.desc}
         </p>
      </div>
    </div>
  );
};

/**
 * =====================================================================
 * 【主页面组件】
 * =====================================================================
 */

const App: React.FC = () => {
  const [activeItem, setActiveItem] = useState<any>(null);
  const containerRef = useRef(null);

  return (
    <div ref={containerRef} className="paper-texture min-h-screen text-ink selection:bg-sealRed selection:text-white">
      
      {/* 顶部导航 */}
      <nav className="fixed top-0 w-full z-50 bg-paper/80 backdrop-blur-md border-b border-ink/10 py-4 px-8 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <span className="text-2xl font-black font-brush text-ink">大公報</span>
          <span className="text-[10px] font-bold tracking-widest text-sealRed uppercase mt-1">SINCE 1902</span>
        </div>
        <div className="flex gap-12 text-[10px] font-bold uppercase tracking-[0.3em] cursor-pointer">
          {["第一幕", "第二幕", "第三幕"].map((t, i) => (
            <a key={t} href={`#act${i+1}`} className="hover:text-sealRed transition-colors whitespace-nowrap font-serif">{t}</a>
          ))}
        </div>
      </nav>

      {/* Hero 封面 */}
      <section className="h-screen flex flex-col items-center justify-center text-center p-6 relative overflow-hidden">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.5 }} className="z-10 space-y-8 flex flex-col items-center">
          <div className="w-24 h-1.5 bg-sealRed mb-4" />
          <h1 className="text-8xl md:text-[10rem] font-black tracking-tighter ink-bleed">{contentData.hero.title}</h1>
          <div className="text-4xl md:text-6xl font-brush text-sealRed/90 italic">{contentData.hero.subtitle}</div>
          <p className="text-2xl md:text-3xl italic opacity-60 font-light max-w-2xl mx-auto font-serif leading-relaxed">{contentData.hero.concept}</p>
          <div className="pt-16 space-y-2">
            <div className="text-2xl md:text-3xl font-bold tracking-[0.3em] opacity-80 uppercase font-serif">{contentData.hero.members}</div>
          </div>
        </motion.div>
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none flex items-center justify-center">
           <span className="text-[40vw] font-black font-brush">公</span>
        </div>
        <ChevronDown className="absolute bottom-12 animate-bounce opacity-30" />
      </section>

      {/* 第一幕 */}
      <section id="act1" className="py-32 px-6 max-w-[1400px] mx-auto border-t border-ink/5">
        <div className="space-y-12">
          {/* Title and Subtitle Area */}
          <div className="space-y-6 text-left">
            <div className="space-y-2">
              <span className="text-sealRed font-bold text-xs uppercase tracking-[0.4em]">Act 01</span>
              <h2 className="text-5xl md:text-7xl font-black tracking-tight ink-bleed">{contentData.act1.title}</h2>
            </div>
            
            {/* 副标题区域 */}
            <div className="mt-4">
              <h3 className="text-3xl font-brush text-sealRed opacity-90">
                (1902-1925) 在权力更替的夹缝中生存
              </h3>
            </div>
          </div>

          <div className="grid md:grid-cols-12 gap-12 items-start">
            <div className="md:col-span-7 space-y-12">
              {/* Main Description */}
              <div className="space-y-6 pt-4">
                <p className="text-xl md:text-2xl leading-relaxed text-ink/70 italic font-serif border-l-4 border-sealRed/30 pl-8">
                  {contentData.act1.description}
                </p>
              </div>

              {/* 正文区域 */}
          <div className="relative space-y-8 text-lg text-ink/80 leading-loose font-serif text-justify pt-4">
         {/* 装饰线 */}
          <div className="absolute -top-4 left-0 w-12 h-1 bg-sealRed/30" />
  
{/* 第一段：自定义首字下沉（包裹前两个字符） */}
          <p className="text-xl md:text-3xl leading-relaxed font-serif text-ink/90">
            <span className="float-left text-8xl font-black font-brush text-sealRed mr-4 -mt-2 leading-[0.8]">
              20
            </span>
            世纪初的中国，是一个在内外压力下寻求出路的国家。
          </p>

{/* 第二段：引用样式设计 - 变大、变斜、宋体 */}
          <div className="relative pl-6 border-l-4 border-sealRed/20 py-2 my-6">
            {/* 👇 修改了这里：text-xl (加大), font-serif (衬线/宋体), italic (斜体) */}
            <p className="text-xl md:text-2xl font-serif  text-ink/80 leading-relaxed">
              义和团运动失败后，《辛丑条约》的签订让列强势力渗透到每一个角落。
              <span className="font-black text-sealRed/90 mx-1">天津，成为租界最密集的城市</span>，
              号称"九国租界"，正是这个时代的缩影。
            </p>
          </div>

          {/* 第三段：加重语气 - 稍微加粗、正文风格 */}
          {/* 👇 修改了这里：text-xl (大号正文), font-medium (中等加粗) */}
          <p className="text-xl md:text-2xl font-serif  text-ink/80 leading-relaxed">
            《大公报》诞生在这样的夹缝中。租界成为相对自由的舆论空间，但也受到各国领事的直接干预。
            <span className="text-xl md:text-2xl font-serif  text-ink/80 leading-relaxed text-sealRed/80">媒体一旦触犯某一国家利益，即遭施压。</span>
          </p>
</div>
            </div>

            <div className="md:col-span-3">
              <motion.div whileHover={{ scale: 1.02 }} className="bg-white border border-ink/10 shadow-2xl p-6 transform rotate-1">
                <SmartImage label="PPT第6页：大公报创刊号封面" className="aspect-[3/4.5] w-full" />
                <p className="mt-4 text-[11px] text-ink/50 text-center font-serif italic border-t pt-4">1902年6月17日 · 天津创刊</p>
              </motion.div>
            </div>
          </div>

          {/* Lower layout */}
          <div className="grid lg:grid-cols-12 gap-10 items-start pt-16 border-t border-ink/5">
            <div className="lg:col-span-4 space-y-6">
              <div className="flex items-center gap-3 mb-6">
                 <Landmark className="text-ink/30" />
                 <h3 className="text-2xl font-black uppercase tracking-widest font-brush">时局背景</h3>
              </div>
              <div className="space-y-6">
                {contentData.act1.governmentCases.map((item) => (
                  <div key={item.id} className="p-6 bg-white border border-ink/5 rounded-sm shadow-sm hover:border-ink/20 transition-all">
                    <div className="flex items-center gap-2 mb-3">
                      <Globe size={18} className="text-ink/20" />
                      <h4 className="text-lg font-black text-ink/80">{item.name}</h4>
                    </div>
                    <p className="text-lg font-serif text-ink/70 leading-relaxed whitespace-pre-line">{item.situation}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col items-center">
              <div className="flex items-center gap-3 mb-6">
                 <Compass className="text-sealRed/60" />
                 <h3 className="text-2xl font-black uppercase tracking-widest font-brush">天津时局图</h3>
              </div>
              <div className="w-full bg-white border-2 border-ink p-8 shadow-[16px_16px_0_rgba(26,26,26,0.03)] hover:shadow-[16px_16px_0_rgba(178,34,34,0.05)] transition-all">
                <SmartImage label="天津九国租界·地缘博弈地图" className="aspect-square w-full opacity-80 hover:opacity-100 transition-opacity" />
                <div className="mt-6 pt-6 border-t border-ink/5 text-center">
                   <span className="text-xs font-black uppercase tracking-[0.2em] text-ink/40 italic">列强势力交织的缝隙 · 英记大公报发轫地</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 space-y-6">
              <div className="flex items-center gap-3 mb-6">
                 <h3 className="text-2xl font-black uppercase tracking-widest font-brush">报刊响应</h3>
                 <Shield className="text-sealRed/40" />
              </div>
              <div className="space-y-6">
                {contentData.act1.governmentCases.map((item) => (
                  <div key={item.id} className="p-6 bg-[#FDF6E3] border border-sealRed/10 rounded-sm shadow-sm hover:border-sealRed/30 transition-all relative">
                    <div className="flex items-center gap-2 mb-3">
                      <h4 className="text-lg font-black text-sealRed/80">响应/措施</h4>
                      <History size={18} className="text-sealRed/20" />
                    </div>
                    <p className="text-lg font-serif text-ink/70 leading-relaxed whitespace-pre-line">{item.newspaper}</p>
                    <div className="absolute top-0 left-0 w-1 h-full bg-sealRed/10" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 第二幕 */}
      <section id="act2" className="py-32 bg-[#1A1A1A] text-[#FDF6E3] overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 space-y-32">
          
          <div className="text-center space-y-8">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
               <span className="text-sealRed font-bold tracking-[0.4em] uppercase text-xs">Act 02</span>
               <h2 className="text-6xl md:text-7xl font-black tracking-tighter mt-4">{contentData.section2.meta.title}</h2>
               <p className="text-2xl md:text-3xl font-brush text-sealRed mt-4 italic">{contentData.section2.meta.subtitle}</p>
            </motion.div>
            <div className="w-32 h-1 bg-sealRed mx-auto" />
          </div>

          {/* Part 1: Triumvirate */}
          <div className="space-y-16">
            <div className="flex items-center gap-4">
               <Users className="text-sealRed" size={32} />
               <h3 className="text-4xl font-black italic font-brush tracking-widest">{contentData.section2.part1.title}</h3>
            </div>
            <p className="max-w-3xl text-xl text-[#FDF6E3]/60 italic font-serif leading-relaxed">{contentData.section2.part1.desc}</p>
            <div className="grid md:grid-cols-3 gap-12">
              {contentData.section2.part1.triumvirate.map((p, i) => (
                <motion.div key={i} whileHover={{ y: -10 }} className="bg-[#FDF6E3]/5 border border-[#FDF6E3]/10 p-8 space-y-6 group hover:bg-[#FDF6E3] hover:text-[#1A1A1A] transition-all">
                   <div className="w-full aspect-square bg-[#FDF6E3]/5 border border-dashed border-[#FDF6E3]/20 flex flex-col items-center justify-center group-hover:bg-[#1A1A1A]/5">
                      <User size={64} strokeWidth={1} className="opacity-20" />
                      <span className="text-[10px] font-bold uppercase mt-2 opacity-30">Portrait Placeholder</span>
                   </div>
                   <div className="space-y-2">
                      <h4 className="text-3xl font-black">{p.name}</h4>
                      <span className="text-sealRed font-bold tracking-widest text-xs uppercase">{p.role}</span>
                   </div>
                   <p className="text-sm italic font-serif opacity-60 group-hover:opacity-100">{p.desc}</p>
                </motion.div>
              ))}
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-12">
               {contentData.section2.part1.policies.map((policy, idx) => (
                 <div key={idx} className="border-l-2 border-sealRed pl-6 py-4">
                    <div className="text-4xl font-black opacity-10 mb-2">{policy.chinese}</div>
                    <h5 className="text-xl font-black mb-1">{policy.title}</h5>
                    <p className="text-[10px] opacity-40 font-serif leading-tight">{policy.desc}</p>
                 </div>
               ))}
            </div>
          </div>

          {/* Part 2: Interactive War Map */}
          <div className="space-y-16">
            <div className="flex items-center gap-4">
               <Navigation className="text-sealRed" size={32} />
               <h3 className="text-4xl font-black italic font-brush tracking-widest">{contentData.section2.mapData.title}</h3>
            </div>
            <p className="max-w-3xl text-xl text-[#FDF6E3]/60 italic font-serif leading-relaxed">
              {contentData.section2.mapData.desc}
            </p>
            
            <div className="w-full">
              <InteractiveWarMap data={contentData.section2.mapData} />
            </div>
          </div>

          {/* Part 3: Journalists Figure Grid */}
          <div className="space-y-16 pt-32 border-t border-[#FDF6E3]/10">
            <div className="flex flex-col items-center text-center space-y-4 mb-12">
               <div className="flex items-center gap-4">
                  <Users className="text-sealRed" size={40} />
                  <h3 className="text-5xl font-black italic font-brush tracking-[0.2em]">报人群像：时代的记录者</h3>
               </div>
               <p className="max-w-2xl text-[#FDF6E3]/50 font-serif italic">
                 他们以笔为戈，在动荡的世纪中守望着真相与尊严。每一张面孔后，都是一段被历史铭记的风骨。
               </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {contentData.section2.figures.map((figure, idx) => (
                <motion.div 
                  key={idx}
                  whileHover={{ y: -12 }}
                  className="relative group bg-[#FDF6E3] p-4 shadow-[12px_12px_0px_rgba(178,34,34,0.1)] transition-all overflow-hidden"
                >
                  <div className="relative aspect-[3/4] overflow-hidden border border-ink/10 bg-white">
                    <SmartImage 
                      label={`${figure.name} 像`} 
                      className="w-full h-full grayscale group-hover:grayscale-0 transition-all duration-700 sepia group-hover:sepia-0"
                      style={{ filter: "brightness(0.9) contrast(1.1)" }}
                    />
                    <div className="absolute inset-0 bg-ink/90 opacity-0 group-hover:opacity-100 transition-opacity duration-500 p-6 flex flex-col justify-center translate-y-full group-hover:translate-y-0 transition-transform">
                       <p className="text-[#FDF6E3] text-sm font-serif italic leading-relaxed whitespace-pre-line">
                         {figure.desc}
                       </p>
                    </div>
                  </div>
                  <div className="mt-6 space-y-3 relative">
                    <div className="flex items-center justify-between">
                       <h4 className="text-3xl font-black text-ink font-serif tracking-tight">{figure.name}</h4>
                       <span className="bg-sealRed text-[#FDF6E3] px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest shadow-sm">
                         {figure.title}
                       </span>
                    </div>
                    <div className="h-0.5 bg-sealRed/20 w-1/4" />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 第三幕 */}
      <section id="act3" className="py-32 px-6 max-w-7xl mx-auto space-y-24">
        <div className="text-center space-y-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="space-y-4">
            <span className="text-ink/40 font-mono text-xs uppercase tracking-[0.6em]">ACT 03</span>
            <h2 className="text-6xl md:text-7xl font-black tracking-tight">{contentData.section3.meta.title}</h2>
            <p className="text-3xl font-brush text-sealRed">{contentData.section3.meta.subtitle}</p>
          </motion.div>
          <p className="max-w-4xl mx-auto text-xl italic text-ink/60 font-serif leading-relaxed text-center">
            {contentData.section3.meta.intro}
          </p>
        </div>

        {/* 📰 板块一：报业演进 (Newspaper Editions) */}
        <div className="space-y-12">
          <div className="flex items-center gap-4">
             <Newspaper className="text-red-800" size={32} />
             <h3 className="text-3xl font-black tracking-widest uppercase italic font-brush">报业的改组</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contentData.section3.editions.map((edition) => {
              const style = evolutionStyles[edition.colorKey as keyof typeof evolutionStyles];
              return (
                <motion.div
                  key={edition.id}
                  whileHover={{ y: -10, boxShadow: "0 20px 25px -5px rgba(0,0,0,0.1)" }}
                  onClick={() => setActiveItem({ ...edition, type: 'edition' })}
                  className={`p-8 border-t-[10px] ${style.border} ${style.bg} shadow-md cursor-pointer transition-all group`}
                >
                  <div className="space-y-4">
                    <span className={`px-2 py-0.5 text-[10px] font-bold text-white uppercase tracking-widest ${style.accent}`}>
                      {edition.tag}
                    </span>
                    <h4 className="text-3xl font-black text-ink">{edition.name}</h4>
                    <div className="h-px bg-ink/10 w-full" />
                    <p className={`text-lg font-bold ${style.text}`}>{edition.status}</p>
                    <p className="text-sm italic font-serif text-ink/50 leading-relaxed">{edition.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* 👥 板块二：报人抉择 (The Journalists) */}
        <div className="space-y-12">
           <div className="flex items-center gap-4">
              <Users className="text-sealRed" size={32} />
              <h3 className="text-3xl font-black tracking-widest uppercase italic font-brush">报人的抉择</h3>
           </div>
           
           <div className="grid md:grid-cols-2 gap-8">
              {contentData.section3.people.map((p) => (
                <motion.div 
                  key={p.id} 
                  whileHover={{ y: -8, boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)" }}
                  onClick={() => setActiveItem({ ...p, type: 'person' })}
                  className="bg-white border-2 border-ink p-8 flex gap-8 items-start shadow-[8px_8px_0_rgba(26,26,26,1)] hover:shadow-[12px_12px_0_rgba(178,34,34,1)] transition-all cursor-pointer group"
                >
                   <div className="w-32 h-32 shrink-0 bg-ink/5 border-2 border-dashed border-ink/20 flex flex-col items-center justify-center text-ink/20 group-hover:border-sealRed/30 group-hover:text-sealRed/30 transition-colors">
                      <User size={48} strokeWidth={1} />
                      <span className="text-[8px] font-black uppercase mt-2">PORTRAIT</span>
                   </div>
                   <div className="space-y-4 flex-1">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <h4 className="text-3xl font-black">{p.name}</h4>
                          <span className="bg-sealRed text-white px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest">{p.tag}</span>
                        </div>
                        <Eye size={16} className="text-ink/20 group-hover:text-sealRed transition-colors" />
                      </div>
                      <div className="text-xs font-bold uppercase tracking-widest text-ink/40 mb-2">{p.role}</div>
                      <p className="text-base leading-relaxed font-serif italic text-ink/80">{p.shortDesc}</p>
                   </div>
                </motion.div>
              ))}
           </div>
        </div>

        {/* 通用弹窗组件 (Universal Modal) */}
        <AnimatePresence>
          {activeItem && (
            <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 md:p-6 overflow-hidden">
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setActiveItem(null)} className="absolute inset-0 bg-ink/80 backdrop-blur-md" />
              <motion.div initial={{ scale: 0.9, opacity: 0, y: 30 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.9, opacity: 0, y: 30 }} className="relative w-full max-w-2xl max-h-[90vh] flex flex-col bg-paper border-4 border-ink shadow-[24px_24px_0_rgba(0,0,0,0.2)] rounded-sm overflow-hidden" >
                <div className="p-8 md:p-12 pb-6 flex items-start justify-between">
                  <div className="flex items-center gap-6">
                    <div className="w-16 h-16 md:w-20 md:h-20 shrink-0 bg-ink/5 border-2 border-dashed border-ink/20 flex flex-col items-center justify-center rounded-full">
                       {activeItem.type === 'person' ? <User size={32} className="text-ink/20" /> : <Newspaper size={32} className="text-ink/20" />}
                    </div>
                    <div className="space-y-1">
                       <div className="flex items-center gap-4 flex-wrap">
                          <h3 className="text-4xl md:text-5xl font-black">{activeItem.name}</h3>
                          <span className="bg-sealRed text-white px-3 py-1 text-xs font-bold uppercase tracking-widest">{activeItem.tag}</span>
                       </div>
                       <p className="text-lg md:text-xl font-bold italic text-sealRed font-brush">
                         {activeItem.type === 'person' ? activeItem.role : activeItem.status}
                       </p>
                    </div>
                  </div>
                  <button onClick={() => setActiveItem(null)} className="p-2 hover:bg-ink/10 rounded-full transition-colors"><X size={28} /></button>
                </div>
                <div className="px-8 md:px-12"><div className="h-px bg-ink/10 w-full" /></div>
                <div className="flex-1 overflow-y-auto p-8 md:p-12 pt-6 custom-scrollbar">
                  <div className="bg-[#f3f4f6] p-8 md:p-12 border border-ink/10 border-r-[12px] border-r-gray-600 rounded-sm shadow-inner relative min-h-[16rem]">
                     <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none select-none"><span className="text-9xl font-black font-brush">大公</span></div>
                     <div className="relative z-10 font-serif text-xl md:text-2xl leading-[1.8] text-ink/90 text-justify whitespace-pre-line">{activeItem.popupContent}</div>
                  </div>
                </div>
                <div className="p-6 md:p-8 bg-ink/[0.02] border-t border-ink/5 flex items-center justify-between shrink-0">
                   <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-ink/30"><History size={14} /><span>史鉴专题：1949 — 1953</span></div>
                   <div className="text-[10px] font-black uppercase tracking-widest text-ink/30">SINCE 1902</div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        <div className="p-16 bg-ink text-paper rounded-sm text-center space-y-8 border-b-8 border-sealRed relative overflow-hidden group">
           <Quote size={48} className="mx-auto text-sealRed opacity-50" />
           <p className="text-3xl italic font-serif leading-relaxed max-w-4xl mx-auto relative z-10">“{contentData.section3.footerQuote}”</p>
        </div>
      </section>

      {/* 页脚 */}
      <footer className="bg-ink text-paper py-32 px-6 border-t-[20px] border-sealRed">
        <div className="max-w-4xl mx-auto text-center space-y-16">
          <div className="space-y-8">
            <div className="text-6xl md:text-8xl text-sealRed font-brush opacity-90">“文章报国，道德立身”</div>
            <div className="w-16 h-16 border-4 border-sealRed mx-auto flex items-center justify-center text-sealRed font-black text-3xl bg-paper rotate-45">
              <span className="-rotate-45">公</span>
            </div>
          </div>
          <p className="text-lg italic font-serif opacity-60 leading-relaxed">{contentData.hero.members}</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
