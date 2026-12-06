export type Lang = 'es' | 'en';

export interface BilingualText {
  es: string;
  en: string;
}

export interface BilingualList {
  es: string[];
  en: string[];
}

export interface Service {
  id: string;
  name: BilingualText;
  promise: BilingualText;
  problem: BilingualText;
  forWhom: BilingualText;
  includes: BilingualList;
  timeline: BilingualText;
  price: BilingualText;
  priceNote?: BilingualText;
}

export interface SecondaryService {
  name: BilingualText;
  line: BilingualText;
}

export interface CaseStudy {
  id: string;
  title: string;
  kind: BilingualText;
  client: BilingualText;
  year: string;
  summary: BilingualText;
  role: BilingualText;
  problem: BilingualText;
  solution: BilingualText;
  result: BilingualText;
  /** Capas de arquitectura, de entrada a salida. */
  architecture: { label: string; detail: BilingualText }[];
  stack: string[];
  quote?: BilingualText;
}

export interface ExperienceItem {
  role: BilingualText;
  period: string;
  company: string;
  companySub?: string;
  description: BilingualText;
}

export interface TechnicalNote {
  id: string;
  title: BilingualText;
  excerpt: BilingualText;
  date: string;
  readTime: BilingualText;
  category: BilingualText;
  slug: string;
}
