
export interface Character {
  name: string;
  role: string;
  description: string;
  story: string;
}

export interface PolicyCard {
  title: string;
  chinese: string;
  description: string;
}

export interface MapNode {
  city: string;
  year: string;
  event: string;
  details: string;
  x: number;
  y: number;
  triggerEvent?: string;
}

export interface FateOption {
  id: string;
  name: string;
  role: string;
  destination: 'beijing' | 'chongqing' | 'hongkong';
  result: string;
}

// Added ConcessionPoint interface to fix missing import error in Section1.tsx
export interface ConcessionPoint {
  id: string;
  title: string;
  description: string;
  x: number;
  y: number;
}
