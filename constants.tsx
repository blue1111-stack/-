
import { PolicyCard, MapNode, Character, FateOption, ConcessionPoint } from './types';

export const POLICIES: PolicyCard[] = [
  { title: "不党", chinese: "不党", description: "不盲从任何政党。大公报不作为任何党派的喉舌，保持超然的中立地位。" },
  { title: "不卖", chinese: "不卖", description: "拒绝任何政治津贴。维护经济独立，以广告和发行维持尊严。" },
  { title: "不私", chinese: "不私", description: "无私人的利益。办报为社会公器，绝不为私人或特定利益集团谋福利。" },
  { title: "不盲", chinese: "不盲", description: "不盲目、求真相。坚持客观理性的态度，不做随波逐流的偏激之辞。" }
];

export const ACT1_CHARACTERS: Character[] = [
  { 
    name: "英敛之", 
    role: "创始人", 
    description: "天主教徒，变法维新的倡导者。", 
    story: "1902年创刊大公，以“敢言”著称，在满清末期发出启蒙之声。" 
  },
  { 
    name: "吕碧城", 
    role: "第一位女编辑", 
    description: "近代女权运动先驱。", 
    story: "1904年只身赴津，加盟大公报，开创中国女权言论先河。" 
  }
];

export const MIGRATION_MAP: MapNode[] = [
  { city: "天津", year: "1902", event: "发祥之地", details: "在租界的掩护下，开启百年言路。", x: 350, y: 130 },
  { city: "上海", year: "1936", event: "《不投降论》", details: "日寇逼近，发表檄文：誓不接受日寇检查！", x: 415, y: 220, triggerEvent: "发布《不投降论》" },
  { city: "汉口", year: "1937", event: "战火西进", details: "由于上海沦陷，迁往武汉继续战斗。", x: 345, y: 240 },
  { city: "重庆", year: "1938", event: "空袭下的社评", details: "张季鸾在空袭警报中坚持写稿，社评成为国民精神号角。", x: 260, y: 265, triggerEvent: "空袭警报" },
  { city: "桂林", year: "1941", event: "文化孤岛", details: "于炮火间隙记录抗战的坚毅。", x: 305, y: 315 },
  { city: "西北", year: "1935", event: "范长江报道", details: "《中国的西北角》：打破新闻封锁，报道红军真相。", x: 180, y: 180, triggerEvent: "红军真相" },
  { city: "香港", year: "1948", event: "海外视窗", details: "立足南海之滨，成为国际瞭望中国的关键窗口。", x: 365, y: 335 }
];

// Added TIMELINE alias for MIGRATION_MAP to fix missing import error in Section2.tsx
export const TIMELINE = MIGRATION_MAP;

export const FATE_CHOICES: FateOption[] = [
  { id: "1", name: "王芸生", role: "总编辑", destination: "beijing", result: "1949年后北上北京，主持《大公报》全国版合并改组。" },
  { id: "2", name: "王文彬", role: "重庆经理", destination: "chongqing", result: "重庆版改为《重庆日报》，正式纳入地方党报体系。" },
  { id: "3", name: "香港版", role: "分馆", destination: "hongkong", result: "留守香港，继续作为联系海内外的窗口，存续至今。" }
];

// Added CONCESSIONS data to fix missing import error in Section1.tsx
export const CONCESSIONS: ConcessionPoint[] = [
  { 
    id: "tj-british", 
    title: "天津英租界", 
    description: "1902年创刊于此，在西式法律庇护下，大公报早期的独立言论得以在乱世生存。", 
    x: 45, 
    y: 55 
  },
  { 
    id: "tj-french", 
    title: "天津法租界", 
    description: "随着报纸影响力扩大，迁至法租界。这里是大公报辉煌时期的见证地。", 
    x: 55, 
    y: 45 
  },
  { 
    id: "tj-japanese", 
    title: "日租界边缘", 
    description: "在列强势力交织的缝隙中，报纸始终保持着民族立场的独立与公允。", 
    x: 35, 
    y: 65 
  }
];
