export type SectionId =
  | 'ana-sayfa'
  | 'film-analizi'
  | 'karakterler'
  | 'tasarim-yaklasimi'
  | 'degerlendirme'
  | 'sonuc';

export interface NavItem {
  id: SectionId;
  label: string;
}

export interface AnalysisCardData {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  footnote: string;
  accent: 'sunset' | 'orbital' | 'organic';
  imageKey: 'cardWaste' | 'cardTech' | 'cardHope';
}

export interface CharacterProfile {
  id: 'walle' | 'eve';
  name: string;
  classification: string;
  tagline: string;
  summary: string;
  themes: string[];
  accent: 'sunset' | 'orbital';
  imageKey: 'charWalle' | 'charEve';
}

export interface ComparisonPillar {
  label: string;
  title: string;
  description: string;
}

export interface StoryBlockData {
  chapter: string;
  tag: string;
  title: string;
  lead: string;
  body: string;
  atmosphere: 'waste' | 'tech' | 'nature' | 'hope';
  imageKey: 'storyWaste' | 'storyPassive' | 'storyNature' | 'storyPlant';
}

export interface ProcessStageData {
  step: string;
  title: string;
  summary: string;
  focus: string;
  iconName: 'film' | 'lightbulb' | 'sparkles' | 'code' | 'globe' | 'clapperboard';
}

export interface EvaluationQuestion {
  id: number;
  code: string;
  category: string;
  text: string;
  reflectionHint: string;
}

export interface StudentMeta {
  fullName: string;
  studentNumber: string;
  courseSection: string;
}

export interface QuestionnaireState {
  answers: Record<number, string>;
  meta: StudentMeta;
  lastUpdated: string | null;
}
