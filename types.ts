export type View = 'overview' | 'energy' | 'water' | 'gas' | 'ai';

export type Language = 'en' | 'es';

export interface KPIProps {
  title: string;
  value: string;
  unit: string;
  change: string;
  isPositive: boolean;
  icon: string;
  colorClass: string;
}

export interface Dictionary {
  [key: string]: {
    en: string;
    es: string;
  }
}