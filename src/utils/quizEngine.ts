import type {QuizQuestion} from '../types/domain';

export type QuizMasteryTier = 'excellent' | 'solid' | 'review';

export interface QuizScoreSummary {
  totalQuestions: number;
  answeredCount: number;
  correctCount: number;
  percentage: number;
  tier: QuizMasteryTier;
}

export function isOptionCorrect(
  question: QuizQuestion,
  selectedOptionId: string | undefined
): boolean {
  if (!selectedOptionId) return false;
  return question.correctOptionId === selectedOptionId;
}

export function evaluateQuizAnswers(
  questions: readonly QuizQuestion[],
  answers: Readonly<Record<string, string>>
): QuizScoreSummary {
  const totalQuestions = questions.length;
  let answeredCount = 0;
  let correctCount = 0;

  for (const question of questions) {
    const chosen = answers[question.id];
    if (chosen) {
      answeredCount += 1;
      if (isOptionCorrect(question, chosen)) {
        correctCount += 1;
      }
    }
  }

  const percentage =
    totalQuestions === 0
      ? 0
      : Math.round((correctCount / totalQuestions) * 100);

  let tier: QuizMasteryTier = 'review';
  if (percentage >= 80) {
    tier = 'excellent';
  } else if (percentage >= 50) {
    tier = 'solid';
  }

  return {
    totalQuestions,
    answeredCount,
    correctCount,
    percentage,
    tier,
  };
}
