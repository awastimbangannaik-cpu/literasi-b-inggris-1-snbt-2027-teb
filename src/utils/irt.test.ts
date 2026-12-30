import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildTestCharacteristicCurve,
  estimateTheta,
  evaluateTryOut,
  irt3PLProbability,
  thetaToSnbtScore,
  validateExamBank,
} from './irt';
import { detectTextLanguage, segmentMixedLanguageText } from './tts';
import { EXAM_QUESTIONS, STIMULUS_GROUPS } from '../data/questions';
import { OptionKey } from '../types/exam';

test('exam bank matches PDF structure: 20 sequential questions across 3 stimulus groups', () => {
  const report = validateExamBank(STIMULUS_GROUPS, EXAM_QUESTIONS, 20);
  assert.equal(report.valid, true, `Validation errors: ${report.errors.join('; ')}`);
  assert.equal(STIMULUS_GROUPS.length, 3);
  assert.deepEqual(STIMULUS_GROUPS[0].questionNumbers, [1, 2, 3, 4, 5]);
  assert.deepEqual(STIMULUS_GROUPS[1].questionNumbers, [6, 7, 8, 9, 10, 11, 12]);
  assert.deepEqual(STIMULUS_GROUPS[2].questionNumbers, [13, 14, 15, 16, 17, 18, 19, 20]);
});

test('IRT 3PL probability stays strictly bounded between 0 and 1', () => {
  const low = irt3PLProbability(-6, { a: 1.4, b: 0.2, c: 0.2 });
  const high = irt3PLProbability(6, { a: 1.4, b: 0.2, c: 0.2 });
  assert.ok(low > 0 && low < 0.25);
  assert.ok(high > 0.99 && high < 1);
  assert.ok(Number.isFinite(low) && Number.isFinite(high));
});

test('all-correct answers produce finite score 800 and 100% accuracy', () => {
  const allCorrect: Record<number, OptionKey> = {};
  for (const q of EXAM_QUESTIONS) {
    allCorrect[q.number] = q.correctAnswer;
  }
  const result = evaluateTryOut(EXAM_QUESTIONS, allCorrect);
  assert.equal(result.correctCount, 20);
  assert.equal(result.wrongCount, 0);
  assert.equal(result.unansweredCount, 0);
  assert.equal(result.accuracyPercent, 100);
  assert.equal(result.scaledScore, 800);
  assert.ok(Number.isFinite(result.theta));
  assert.ok(Number.isFinite(result.standardError));
});

test('all-wrong answers produce finite score 200 and 0% accuracy (no NaN/Infinity)', () => {
  const allWrong: Record<number, OptionKey> = {};
  for (const q of EXAM_QUESTIONS) {
    allWrong[q.number] = q.correctAnswer === 'A' ? 'B' : 'A';
  }
  const result = evaluateTryOut(EXAM_QUESTIONS, allWrong);
  assert.equal(result.correctCount, 0);
  assert.equal(result.wrongCount, 20);
  assert.equal(result.unansweredCount, 0);
  assert.equal(result.accuracyPercent, 0);
  assert.equal(result.scaledScore, 200);
  assert.ok(Number.isFinite(result.theta));
  assert.ok(Number.isFinite(result.standardError));
});

test('all-unanswered returns safe score 200 and 20 unanswered', () => {
  const result = evaluateTryOut(EXAM_QUESTIONS, {});
  assert.equal(result.correctCount, 0);
  assert.equal(result.wrongCount, 0);
  assert.equal(result.unansweredCount, 20);
  assert.equal(result.scaledScore, 200);
});

test('IRT difficulty-weighted mastery rewards solving harder questions and 3PL score scales monotonically', () => {
  const sortedByDifficulty = [...EXAM_QUESTIONS].sort((a, b) => a.irt.b - b.irt.b);
  const easiestFive: Record<number, OptionKey> = {};
  const hardestFive: Record<number, OptionKey> = {};
  const tenItems: Record<number, OptionKey> = {};
  const fifteenItems: Record<number, OptionKey> = {};

  for (const q of sortedByDifficulty.slice(0, 5)) easiestFive[q.number] = q.correctAnswer;
  for (const q of sortedByDifficulty.slice(-5)) hardestFive[q.number] = q.correctAnswer;
  for (const q of sortedByDifficulty.slice(0, 10)) tenItems[q.number] = q.correctAnswer;
  for (const q of sortedByDifficulty.slice(0, 15)) fifteenItems[q.number] = q.correctAnswer;

  const rEasy5 = evaluateTryOut(EXAM_QUESTIONS, easiestFive);
  const rHard5 = evaluateTryOut(EXAM_QUESTIONS, hardestFive);
  const r10 = evaluateTryOut(EXAM_QUESTIONS, tenItems);
  const r15 = evaluateTryOut(EXAM_QUESTIONS, fifteenItems);

  // Harder items have strictly higher difficulty-weighted contribution
  assert.ok(
    rHard5.weightedDifficultyScore > rEasy5.weightedDifficultyScore,
    `Expected hard weighted score (${rHard5.weightedDifficultyScore}) > easy (${rEasy5.weightedDifficultyScore})`
  );

  // Consistent mastery progression scales monotonically in 3PL EAP
  assert.ok(rEasy5.theta < r10.theta && r10.theta < r15.theta);
  assert.ok(rEasy5.scaledScore < r10.scaledScore && r10.scaledScore < r15.scaledScore);
  // Any non-zero correct count stays strictly above 200 and below 800
  assert.ok(rHard5.scaledScore > 200 && rHard5.scaledScore < 800);
});

test('test characteristic curve increases monotonically with theta', () => {
  const curve = buildTestCharacteristicCurve(EXAM_QUESTIONS, 15);
  assert.equal(curve.length, 15);
  for (let i = 1; i < curve.length; i++) {
    assert.ok(curve[i].expectedScore >= curve[i - 1].expectedScore);
  }
});

test('TTS language detector distinguishes English and Indonesian text and segments mixed prose', () => {
  assert.equal(
    detectTextLanguage('Who explicitly suggests to live frugally by not purchasing any stuff?'),
    'en-US'
  );
  assert.equal(
    detectTextLanguage('Jawaban yang benar adalah karena penulis secara jelas menyebutkan bukti tersebut.'),
    'id-ID'
  );

  const mixed = segmentMixedLanguageText(
    'Pada paragraf kedua disebutkan "Social media advertisements are also cost-effective" yang artinya iklan tersebut hemat biaya.'
  );
  assert.ok(mixed.length >= 2);
  assert.equal(mixed.some((s) => s.lang === 'id-ID'), true);
  assert.equal(mixed.some((s) => s.lang === 'en-US'), true);
});
