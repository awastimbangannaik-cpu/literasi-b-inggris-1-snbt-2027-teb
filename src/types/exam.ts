export type OptionKey = 'A' | 'B' | 'C' | 'D' | 'E';

export interface AnswerOption {
  key: OptionKey;
  text: string;
}

export interface ForumPost {
  author: string;
  date: string;
  content: string;
}

export interface PassageText {
  label: string;
  paragraphs: string[];
}

export type StimulusType = 'forum-table' | 'dual-text' | 'pdf-image';

export interface StimulusGroup {
  id: string;
  order: number;
  title: string;
  subtitle: string;
  sourcePages: string;
  type: StimulusType;
  forumPosts?: ForumPost[];
  passages?: PassageText[];
  imageSrc?: string;
  imageAlt?: string;
  narrationSummary?: string;
  questionNumbers: number[];
}

export interface IRTParameters {
  /** Discrimination parameter (a) */
  a: number;
  /** Difficulty parameter (b), typically -3 to +3 */
  b: number;
  /** Pseudo-guessing parameter (c) for 3PL model */
  c: number;
}

export type LiteracyCategory =
  | 'Explicit Information'
  | 'Implicit Information & Inference'
  | 'Vocabulary in Context'
  | 'Reference Words'
  | 'Main Idea & Topic'
  | 'Author Attitude & Tone'
  | "Author's Purpose"
  | 'Text Structure & Relation'
  | 'Paraphrase & Restatement'
  | 'Conclusion & Synthesis';

export interface QuestionDiscussion {
  aspect: string;
  evidence: string;
  formal: string;
  quickMethod: string;
}

export interface ExamQuestion {
  number: number;
  stimulusId: string;
  category: LiteracyCategory;
  difficultyLabel: 'Mudah' | 'Sedang' | 'Sukar';
  prompt: string;
  options: AnswerOption[];
  correctAnswer: OptionKey;
  irt: IRTParameters;
  discussion: QuestionDiscussion;
  /** Text snippets to visually highlight when audio reads, or plain italic notes */
  italicWordInPrompt?: string;
}

export interface MotivationPair {
  header: string;
  footer: string;
}

export type AppView = 'cover' | 'exam' | 'result';

export interface ExamProgress {
  answers: Record<number, OptionKey>;
  currentGroupIndex: number;
  activeQuestionNumber: number;
  isSubmitted: boolean;
  submittedAt: string | null;
  startedAt: string | null;
  lastUpdatedAt: string;
}

export interface CategoryAnalysis {
  category: LiteracyCategory;
  total: number;
  correct: number;
  wrong: number;
  unanswered: number;
  accuracy: number;
  status: 'Kuat' | 'Cukup' | 'Perlu Penguatan';
}

export interface QuestionEvaluation {
  questionNumber: number;
  category: LiteracyCategory;
  difficultyLabel: 'Mudah' | 'Sedang' | 'Sukar';
  selected: OptionKey | null;
  correct: OptionKey;
  isCorrect: boolean;
  isUnanswered: boolean;
  irtInfoContribution: number;
}

export interface IRTResult {
  /** Scaled score strictly between 200 and 800 */
  scaledScore: number;
  /** Raw estimated ability parameter theta */
  theta: number;
  /** Standard error of theta estimate */
  standardError: number;
  /** Model used */
  model: '3PL-EAP-MLE Hybrid';
  correctCount: number;
  wrongCount: number;
  unansweredCount: number;
  totalQuestions: number;
  accuracyPercent: number;
  weightedDifficultyScore: number;
  levelLabel: string;
  levelSummary: string;
  categoryBreakdown: CategoryAnalysis[];
  strengths: LiteracyCategory[];
  weaknesses: LiteracyCategory[];
  evaluations: QuestionEvaluation[];
}
