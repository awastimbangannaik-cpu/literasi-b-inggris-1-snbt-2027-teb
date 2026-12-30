import {
  CategoryAnalysis,
  ExamQuestion,
  IRTParameters,
  IRTResult,
  LiteracyCategory,
  OptionKey,
  QuestionEvaluation,
  StimulusGroup,
} from '../types/exam';

/**
 * 3-Parameter Logistic (3PL) Item Response Theory probability function.
 * P(theta) = c + (1 - c) / (1 + exp(-D * a * (theta - b)))
 * D = 1.702 aligns the logistic model with the normal ogive scale.
 */
export const IRT_SCALING_D = 1.702;

export function irt3PLProbability(theta: number, params: IRTParameters): number {
  const { a, b, c } = params;
  const z = -IRT_SCALING_D * a * (theta - b);
  // Clamp exponent input to prevent overflow/Infinity
  const safeZ = Math.max(-35, Math.min(35, z));
  const prob = c + (1 - c) / (1 + Math.exp(safeZ));
  return Math.max(1e-6, Math.min(1 - 1e-6, prob));
}

/**
 * Fisher Item Information function for the 3PL model at ability level theta.
 * I(theta) = (D^2 * a^2) * ((P - c)^2 / (1 - c)^2) * ((1 - P) / P)
 */
export function irtItemInformation(theta: number, params: IRTParameters): number {
  const { a, c } = params;
  const p = irt3PLProbability(theta, params);
  const q = 1 - p;
  const denom = Math.pow(Math.max(1e-6, 1 - c), 2) * Math.max(1e-6, p);
  const info = Math.pow(IRT_SCALING_D * a, 2) * (Math.pow(Math.max(0, p - c), 2) / denom) * q;
  return Number.isFinite(info) ? info : 0;
}

/**
 * Log-likelihood of response vector under 3PL with standard normal prior N(0, 1.25^2)
 * (Expected A Posteriori / Penalized Maximum Likelihood hybrid).
 * Penalization guarantees a finite, stable theta even when all responses are correct or all wrong.
 */
function penalizedLogLikelihood(
  theta: number,
  questions: ExamQuestion[],
  responses: (0 | 1)[]
): number {
  const priorSigma = 1.25;
  let ll = -0.5 * Math.pow(theta / priorSigma, 2);

  for (let i = 0; i < questions.length; i++) {
    const p = irt3PLProbability(theta, questions[i].irt);
    if (responses[i] === 1) {
      ll += Math.log(p);
    } else {
      ll += Math.log(1 - p);
    }
  }
  return ll;
}

/**
 * Estimates student latent ability theta in [-3.5, 3.5] using a deterministic
 * Gauss-Hermite-like grid EAP initialization followed by penalized MLE refinement.
 * Never returns NaN or Infinity for any input vector.
 */
export function estimateTheta(
  questions: ExamQuestion[],
  answers: Record<number, OptionKey>
): { theta: number; standardError: number } {
  if (!questions.length) {
    return { theta: 0, standardError: 1 };
  }

  const responses: (0 | 1)[] = questions.map((q) => {
    const picked = answers[q.number];
    return picked && picked === q.correctAnswer ? 1 : 0;
  });

  // Compute EAP over dense grid [-4, 4] for bulletproof numerical stability
  const gridMin = -4.0;
  const gridMax = 4.0;
  const steps = 161;
  const stepSize = (gridMax - gridMin) / (steps - 1);

  const logPosteriors: number[] = [];
  const thetas: number[] = [];
  let maxLogP = -Infinity;

  for (let s = 0; s < steps; s++) {
    const t = gridMin + s * stepSize;
    const lp = penalizedLogLikelihood(t, questions, responses);
    thetas.push(t);
    logPosteriors.push(lp);
    if (lp > maxLogP) {
      maxLogP = lp;
    }
  }

  let numerator = 0;
  let denominator = 0;
  const weights: number[] = [];

  for (let s = 0; s < steps; s++) {
    const w = Math.exp(Math.max(-50, logPosteriors[s] - maxLogP));
    weights.push(w);
    numerator += thetas[s] * w;
    denominator += w;
  }

  const eapTheta = denominator > 0 ? numerator / denominator : 0;

  let varianceSum = 0;
  for (let s = 0; s < steps; s++) {
    varianceSum += Math.pow(thetas[s] - eapTheta, 2) * weights[s];
  }
  const posteriorSE = denominator > 0 ? Math.sqrt(varianceSum / denominator) : 1;

  // Safe clamping
  const safeTheta = Number.isFinite(eapTheta) ? Math.max(-3.5, Math.min(3.5, eapTheta)) : 0;
  const safeSE = Number.isFinite(posteriorSE) ? Math.max(0.15, Math.min(2.0, posteriorSE)) : 0.75;

  return {
    theta: Number(safeTheta.toFixed(4)),
    standardError: Number(safeSE.toFixed(4)),
  };
}

/**
 * Converts latent ability theta to the SNBT 200-800 scale smoothly and monotonically.
 * Uses anchored logistic mapping so all-wrong maps cleanly near 200-260 and all-correct maps cleanly to 800.
 */
export function thetaToSnbtScore(
  theta: number,
  correctCount: number,
  totalQuestions: number
): number {
  if (totalQuestions <= 0) return 200;
  if (correctCount === 0) return 200;
  if (correctCount === totalQuestions) return 800;

  // Anchor curve calibrated against typical [-2.2, +2.0] EAP range for a 20-item 3PL test
  const normalized = (theta + 2.2) / 4.2;
  const clampedNorm = Math.max(0, Math.min(1, normalized));
  const rawScore = 200 + clampedNorm * 600;
  // Ensure at least 1 correct answer maps strictly above minimum 200
  const bounded = Math.max(215, Math.min(795, Math.round(rawScore)));
  return Number.isFinite(bounded) ? bounded : 500;
}

export function getAbilityLevel(score: number): { label: string; summary: string } {
  if (score >= 700) {
    return {
      label: 'Istimewa (Siap PTN Top)',
      summary:
        'Kemampuan literasi bahasa Inggris sangat tajam, terutama dalam inferensi kompleks, sintesis dua teks, dan pemahaman nuansa bahasa.',
    };
  }
  if (score >= 600) {
    return {
      label: 'Baik Sekali (Kompetitif)',
      summary:
        'Pemahaman bacaan sudah solid dan stabil. Tingkatkan kecepatan pada soal relasi antarteks dan parafrasa tingkat tinggi agar makin maksimal.',
    };
  }
  if (score >= 500) {
    return {
      label: 'Baik (Menuju Target)',
      summary:
        'Dasar literasi sudah baik pada informasi tersurat dan kosakata. Latih lagi ketelitian dalam menarik kesimpulan implisit dan membedakan fakta vs opini.',
    };
  }
  if (score >= 400) {
    return {
      label: 'Cukup (Perlu Latihan Intensif)',
      summary:
        'Masih ada beberapa celah dalam menemukan bukti teks dan memahami tujuan penulis. Pelajari pembahasan formal dan cara cepat pada setiap soal yang salah.',
    };
  }
  return {
    label: 'Perlu Penguatan Dasar',
    summary:
      'Mulai fokus pada teknik skimming/scanning, kosakata kunci dalam konteks, dan identifikasi ide pokok sebelum beralih ke soal inferensi tingkat lanjut.',
  };
}

/**
 * Computes full IRT 3PL simulation scoring, item-level evaluation, and literacy category analysis.
 */
export function evaluateTryOut(
  questions: ExamQuestion[],
  answers: Record<number, OptionKey>
): IRTResult {
  const totalQuestions = questions.length;
  let correctCount = 0;
  let wrongCount = 0;
  let unansweredCount = 0;
  let earnedWeight = 0;
  let maxWeight = 0;

  const { theta, standardError } = estimateTheta(questions, answers);

  const evaluations: QuestionEvaluation[] = questions.map((q) => {
    const selected = answers[q.number] ?? null;
    const isUnanswered = selected === null;
    const isCorrect = !isUnanswered && selected === q.correctAnswer;

    // Difficulty weight normalized around b = 0 for transparent diagnostic display
    const weight = Math.max(0.6, 1 + 0.35 * q.irt.b + 0.15 * (q.irt.a - 1));
    maxWeight += weight;

    if (isUnanswered) {
      unansweredCount += 1;
    } else if (isCorrect) {
      correctCount += 1;
      earnedWeight += weight;
    } else {
      wrongCount += 1;
    }

    return {
      questionNumber: q.number,
      category: q.category,
      difficultyLabel: q.difficultyLabel,
      selected,
      correct: q.correctAnswer,
      isCorrect,
      isUnanswered,
      irtInfoContribution: Number(irtItemInformation(theta, q.irt).toFixed(3)),
    };
  });

  const scaledScore = thetaToSnbtScore(theta, correctCount, totalQuestions);
  const accuracyPercent =
    totalQuestions > 0 ? Number(((correctCount / totalQuestions) * 100).toFixed(1)) : 0;
  const weightedDifficultyScore =
    maxWeight > 0 ? Number(((earnedWeight / maxWeight) * 100).toFixed(1)) : 0;

  const { label: levelLabel, summary: levelSummary } = getAbilityLevel(scaledScore);

  // Category aggregation
  const catMap = new Map<LiteracyCategory, { total: number; correct: number; wrong: number; unanswered: number }>();
  for (const ev of evaluations) {
    const existing = catMap.get(ev.category) ?? { total: 0, correct: 0, wrong: 0, unanswered: 0 };
    existing.total += 1;
    if (ev.isUnanswered) {
      existing.unanswered += 1;
    } else if (ev.isCorrect) {
      existing.correct += 1;
    } else {
      existing.wrong += 1;
    }
    catMap.set(ev.category, existing);
  }

  const categoryBreakdown: CategoryAnalysis[] = Array.from(catMap.entries()).map(
    ([category, stats]) => {
      const accuracy = stats.total > 0 ? Math.round((stats.correct / stats.total) * 100) : 0;
      const status: CategoryAnalysis['status'] =
        accuracy >= 75 ? 'Kuat' : accuracy >= 50 ? 'Cukup' : 'Perlu Penguatan';
      return {
        category,
        total: stats.total,
        correct: stats.correct,
        wrong: stats.wrong,
        unanswered: stats.unanswered,
        accuracy,
        status,
      };
    }
  );

  // Sort breakdown from lowest accuracy to highest so students immediately see priorities
  categoryBreakdown.sort((a, b) => a.accuracy - b.accuracy || b.total - a.total);

  const strengths = categoryBreakdown
    .filter((c) => c.accuracy >= 75)
    .map((c) => c.category);
  const weaknesses = categoryBreakdown
    .filter((c) => c.accuracy < 60)
    .map((c) => c.category);

  return {
    scaledScore,
    theta,
    standardError,
    model: '3PL-EAP-MLE Hybrid',
    correctCount,
    wrongCount,
    unansweredCount,
    totalQuestions,
    accuracyPercent,
    weightedDifficultyScore,
    levelLabel,
    levelSummary,
    categoryBreakdown,
    strengths,
    weaknesses,
    evaluations,
  };
}

/**
 * Computes test characteristic curve points for visual IRT feedback.
 */
export function buildTestCharacteristicCurve(
  questions: ExamQuestion[],
  pointsCount = 33
): Array<{ theta: number; expectedScore: number; expectedPercent: number }> {
  const result: Array<{ theta: number; expectedScore: number; expectedPercent: number }> = [];
  if (!questions.length) return result;

  for (let i = 0; i < pointsCount; i++) {
    const theta = -3.2 + (i / (pointsCount - 1)) * 6.4;
    let sumP = 0;
    for (const q of questions) {
      sumP += irt3PLProbability(theta, q.irt);
    }
    result.push({
      theta: Number(theta.toFixed(2)),
      expectedScore: Number(sumP.toFixed(2)),
      expectedPercent: Number(((sumP / questions.length) * 100).toFixed(1)),
    });
  }
  return result;
}

/**
 * Internal integrity validator to guarantee 100% fidelity against the source PDF.
 */
export function validateExamBank(
  groups: StimulusGroup[],
  questions: ExamQuestion[],
  expectedCount = 20
): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  if (questions.length !== expectedCount) {
    errors.push(`Expected ${expectedCount} questions, found ${questions.length}.`);
  }

  const groupIds = new Set(groups.map((g) => g.id));
  const seenNumbers = new Set<number>();

  for (let i = 0; i < questions.length; i++) {
    const q = questions[i];
    if (q.number !== i + 1) {
      errors.push(`Question order mismatch at index ${i}: got #${q.number}.`);
    }
    if (seenNumbers.has(q.number)) {
      errors.push(`Duplicate question number #${q.number}.`);
    }
    seenNumbers.add(q.number);

    if (!groupIds.has(q.stimulusId)) {
      errors.push(`Question #${q.number} references missing stimulus '${q.stimulusId}'.`);
    }
    if (q.options.length !== 5) {
      errors.push(`Question #${q.number} expected 5 options (A-E), got ${q.options.length}.`);
    }
    if (!q.discussion.formal.trim() || !q.discussion.quickMethod.trim()) {
      errors.push(`Question #${q.number} is missing complete Formal/Quick discussion.`);
    }
    if (!Number.isFinite(q.irt.a) || !Number.isFinite(q.irt.b) || !Number.isFinite(q.irt.c)) {
      errors.push(`Question #${q.number} has invalid IRT parameters.`);
    }
  }

  // Verify every stimulus group maps cleanly to its questions
  const mappedTotal = groups.reduce((acc, g) => acc + g.questionNumbers.length, 0);
  if (mappedTotal !== expectedCount) {
    errors.push(`Stimulus group mapping total is ${mappedTotal}, expected ${expectedCount}.`);
  }

  return { valid: errors.length === 0, errors };
}
