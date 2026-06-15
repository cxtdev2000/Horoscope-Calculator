export interface BirthInfo {
  year: number;
  month: number;
  day: number;
  hour: number;
  gender: 'male' | 'female';
  name?: string;
}

export interface LunarInfo {
  lunarYear: number;
  lunarMonth: number;
  lunarDay: number;
  yearStem: number;
  yearBranch: number;
  isLeapMonth: boolean;
}

export type SiHua = '禄' | '权' | '科' | '忌';

export interface Star {
  name: string;
  type: 'major' | 'minor' | 'lucky' | 'sha';
  siHua?: SiHua;
  brightness?: 'bright' | 'normal' | 'dim';
}

export interface Palace {
  branch: number;
  stem: number;
  name: string;
  stars: Star[];
  daXianAge?: [number, number];
  isCurrentDaXian?: boolean;
  isMingGong?: boolean;
  isShenGong?: boolean;
  oppositeBranch?: number;
  isEmpty?: boolean;
  borrowedFromBranch?: number;
  borrowedFromName?: string;
  borrowedStars?: string[];
}

export interface DaXian {
  startAge: number;
  endAge: number;
  palaceBranch: number;
  palaceName: string;
}

export interface ZiweiChart {
  birthInfo: BirthInfo;
  lunarInfo: LunarInfo;
  mingGongBranch: number;
  shenGongBranch: number;
  wuxingJu: number;
  wuxingJuName: string;
  ziweiPos: number;
  palaces: Palace[];
  daXians: DaXian[];
  currentAge: number;
  currentDaXianIndex: number;
}
