import { ExamQuestion, StimulusGroup } from '../types/exam';
import { GROUP_1_QUESTIONS, GROUP_1_STIMULUS } from './group1';
import { GROUP_2_QUESTIONS } from './group2Questions';
import { GROUP_3_QUESTIONS } from './group3Questions';

export const GROUP_2_STIMULUS: StimulusGroup = {
  id: 'group2',
  order: 2,
  title: 'Stimulus 2 · Dual Passage (Text 1 & Text 2)',
  subtitle: 'Cognitive Empathy, Theatre Training & Brain Activity (Questions 6–12)',
  sourcePages: 'Halaman 38–40 dari 46',
  type: 'pdf-image',
  imageSrc: '/assets/stimuli/stimulus-2.png',
  imageAlt:
    'Stimulus 2 asli dari PDF: Text 1 mengenai cognitive empathy dan proses penciptaan karakter oleh aktor, serta Text 2 mengenai kolaborasi peneliti dengan Flute Theatre menggunakan metode Hunter Heartbeat pada adegan Shakespeare A Midsummer Night’s Dream.',
  narrationSummary:
    'Stimulus 2 consists of two academic texts about acting and the brain. Text 1 explains how cognitive empathy helps actors suppress their everyday self to create and perform a new character, involving brain regions like the temporoparietal junction and posterior cingulate/precuneus. Text 2 reports a study collaborating with Flute Theatre using wearable brain imaging on six actors rehearsing Shakespeare’s A Midsummer Night’s Dream, finding suppressed self-awareness responses in the left anterior prefrontal cortex when hearing their own name during performance.',
  questionNumbers: [6, 7, 8, 9, 10, 11, 12],
};

export const GROUP_3_STIMULUS: StimulusGroup = {
  id: 'group3',
  order: 3,
  title: 'Stimulus 3 · Dual Passage (Text 1 & Text 2)',
  subtitle: 'Social Media Advertising & Audience Optimization (Questions 13–20)',
  sourcePages: 'Halaman 40–42 dari 46',
  type: 'pdf-image',
  imageSrc: '/assets/stimuli/stimulus-3.png',
  imageAlt:
    'Stimulus 3 asli dari PDF: Text 1 mengenai definisi, keunggulan biaya, dan strategi pemilihan platform iklan media sosial, serta Text 2 mengenai efektivitas iklan media sosial, data 26% dan 27% pengguna, dominasi 68% Gen Z dan milenial, serta tiga prinsip optimasi.',
  narrationSummary:
    'Stimulus 3 presents two texts about social media advertising. Text 1 outlines how advertisers use social networks, data sources, and personalized content to hyper-target audiences cost-effectively, stressing the need to pick suitable platforms for each audience. Text 2 examines advertising effectiveness, noting that 26 percent of users tend to buy uncostly advertised brands, 27 percent research products primarily on social platforms, and Gen Z and millennials represent 68 percent of those users, concluding with three keys to standing out in saturated feeds.',
  questionNumbers: [13, 14, 15, 16, 17, 18, 19, 20],
};

export const STIMULUS_GROUPS: StimulusGroup[] = [
  GROUP_1_STIMULUS,
  GROUP_2_STIMULUS,
  GROUP_3_STIMULUS,
];

export const EXAM_QUESTIONS: ExamQuestion[] = [
  ...GROUP_1_QUESTIONS,
  ...GROUP_2_QUESTIONS,
  ...GROUP_3_QUESTIONS,
];

export const TOTAL_QUESTIONS = EXAM_QUESTIONS.length;

export function getQuestionsByGroup(groupId: string): ExamQuestion[] {
  return EXAM_QUESTIONS.filter((q) => q.stimulusId === groupId);
}

export function getGroupIndexByQuestion(questionNumber: number): number {
  const question = EXAM_QUESTIONS.find((q) => q.number === questionNumber);
  if (!question) return 0;
  const idx = STIMULUS_GROUPS.findIndex((g) => g.id === question.stimulusId);
  return idx >= 0 ? idx : 0;
}

export function getQuestionByNumber(questionNumber: number): ExamQuestion | undefined {
  return EXAM_QUESTIONS.find((q) => q.number === questionNumber);
}
