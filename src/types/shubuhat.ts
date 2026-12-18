export type LanguageCode = 'ar' | 'en' | 'fr';
export type ThemeMode = 'light' | 'dark';
export type FontScale = 'sm' | 'md' | 'lg';

export type PageRoute =
  | 'home'
  | 'encyclopedia'
  | 'article'
  | 'explorer'
  | 'comparative'
  | 'science'
  | 'journey'
  | 'assistant'
  | 'library'
  | 'ask'
  | 'admin'
  | 'topic';

export type EpistemicCategory =
  | 'established_fact'
  | 'scholarly_interpretation'
  | 'philosophical_argument'
  | 'area_of_disagreement'
  | 'unresolved_question';

export type WorkflowStatus =
  | 'draft'
  | 'research_review'
  | 'editorial_review'
  | 'approved'
  | 'published';

export type DifficultyLevel = 'مبتدئ' | 'متوسط' | 'متقدم';

export interface Topic {
  id: string;
  order: number;
  titleAr: string;
  titleEn: string;
  titleFr: string;
  descriptionAr: string;
  descriptionEn: string;
  descriptionFr: string;
  keyQuestions: string[];
  recommendedPathId: string;
}

export interface VerifiedReference {
  id: string;
  title: string;
  author: string;
  work: string;
  details: string;
  kind: 'primary' | 'secondary';
  url?: string;
}

export interface ArgumentNode {
  id: string;
  label: string;
  role: 'claim' | 'assumption' | 'version' | 'response' | 'evaluation' | 'source';
  summary: string;
  epistemicTag: EpistemicCategory;
  details: string;
  children?: ArgumentNode[];
}

export interface EvidenceScaleItem {
  id: string;
  claim: string;
  supportingEvidence: string[];
  counterArguments: string[];
  sourceQuality: 'عالية التوثيق' | 'موثق مع تعدد القراءات' | 'استدلال فلسفي مرجّح';
  certaintyDegree: 'قطعي الثبوت' | 'راجح عقلاً ونقلاً' | 'مسألة خلافية معتبرة';
  epistemicNote: string;
}

export interface KnowledgeGraphNode {
  id: string;
  label: string;
  type: 'doubt' | 'argument' | 'response' | 'scholar' | 'source';
  summary: string;
  x: number;
  y: number;
}

export interface KnowledgeGraphEdge {
  from: string;
  to: string;
  relation: string;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  topicId: string;
  difficulty: DifficultyLevel;
  readingTimeMinutes: number;
  status: WorkflowStatus;
  authorUid: string;
  authorName: string;
  summary: string;
  isEvidenceOfWeek?: boolean;
  isFeatured?: boolean;
  epistemicHighlights: {
    label: string;
    category: EpistemicCategory;
    statement: string;
  }[];
  sections: {
    introduction: string;
    disputePoint: string;
    strongestObjection: string;
    historicalBackground: string;
    assumptionsAnalysis: string;
    logicalAnalysis: string;
    quranHadithEvidence: string;
    scientificHistoricalEvidence: string;
    counterObjections: string;
    conclusion: string;
  };
  references: VerifiedReference[];
  relatedArticleIds: string[];
  argumentTree?: ArgumentNode;
  evidenceScale?: EvidenceScaleItem[];
  knowledgeGraph?: {
    nodes: KnowledgeGraphNode[];
    edges: KnowledgeGraphEdge[];
  };
  version: number;
  updatedAtLabel: string;
}

export interface LearningPath {
  id: string;
  title: string;
  audience: string;
  description: string;
  estimatedHours: number;
  steps: {
    id: string;
    title: string;
    summary: string;
    articleId?: string;
    reflectionPrompt: string;
  }[];
}

export interface ComparativeTopic {
  id: string;
  title: string;
  subtitle: string;
  historicalContext: string;
  coreDistinction?: string;
  relatedArticleId?: string;
  traditions: {
    aspect: string;
    islam: string;
    christianity?: string;
    judaism?: string;
    eastern?: string;
    secular?: string;
    references: string;
  }[];
  methodologicalNote: string;
}

export interface IslamCoreDistinction {
  id: string;
  numeral: string;
  title: string;
  islamPosition: string;
  contrastSummary: string;
  verseRef?: string;
  articleId: string;
}

export interface SciencePhilosophyModule {
  id: string;
  title: string;
  domain: 'science' | 'philosophy';
  summary: string;
  scientificFindings: string;
  philosophicalInterpretations: string;
  islamicFramework: string;
  openQuestions: string;
  references: string[];
}

export interface LibrarySource {
  id: string;
  title: string;
  author: string;
  category:
    | 'كتب إسلامية كلاسيكية'
    | 'أبحاث إسلامية معاصرة'
    | 'الفلسفة'
    | 'مقارنة الأديان'
    | 'أوراق أكاديمية'
    | 'وثائق تاريخية'
    | 'نصوص دينية أصلية'
    | 'معاجم وموسوعات'
    | 'مؤسسات بحثية';
  sourceKind: 'primary' | 'secondary';
  language: string;
  publicationInfo: string;
  description: string;
  externalUrl?: string;
}

export interface SubmittedQuestion {
  id: string;
  authorUid: string;
  authorLabel: string;
  title: string;
  details: string;
  topicId: string;
  visibility: 'public' | 'private';
  isAnonymous: boolean;
  status: 'pending_review' | 'in_research' | 'answered' | 'archived';
  editorialResponse?: string;
  createdAtText?: string;
}

export interface BookmarkRecord {
  id: string;
  userId: string;
  articleId: string;
  articleTitle: string;
  topicId: string;
}

export interface ReadingHistoryRecord {
  id: string;
  userId: string;
  itemId: string;
  itemType: 'article' | 'lesson';
  title: string;
  progressPercent: number;
}

export interface UserProfile {
  uid: string;
  displayName: string;
  email?: string;
  role: 'reader' | 'researcher' | 'admin';
  preferredLanguage: LanguageCode;
}
