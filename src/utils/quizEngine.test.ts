import assert from 'node:assert/strict';
import test from 'node:test';
import {QUIZ_QUESTIONS} from '../data/quizQuestions';
import {evaluateQuizAnswers, isOptionCorrect} from './quizEngine';

test('quiz questions cover all 4 languages cleanly', () => {
  assert.equal(QUIZ_QUESTIONS.length, 10);
  for (const q of QUIZ_QUESTIONS) {
    assert.ok(q.prompt.tg && q.prompt.ru && q.prompt.uz && q.prompt.en);
    assert.ok(
      q.options.some((opt) => opt.id === q.correctOptionId),
      `Question ${q.id} must have a valid correctOptionId`
    );
  }
});

test('evaluateQuizAnswers computes exact score, percentage, and mastery tier', () => {
  const allCorrect: Record<string, string> = {};
  for (const q of QUIZ_QUESTIONS) {
    allCorrect[q.id] = q.correctOptionId;
  }

  const perfect = evaluateQuizAnswers(QUIZ_QUESTIONS, allCorrect);
  assert.equal(perfect.correctCount, 10);
  assert.equal(perfect.answeredCount, 10);
  assert.equal(perfect.percentage, 100);
  assert.equal(perfect.tier, 'excellent');

  const partial = evaluateQuizAnswers(QUIZ_QUESTIONS, {
    q1: QUIZ_QUESTIONS[0].correctOptionId,
    q2: QUIZ_QUESTIONS[1].correctOptionId,
    q3: QUIZ_QUESTIONS[2].correctOptionId,
    q4: QUIZ_QUESTIONS[3].correctOptionId,
    q5: QUIZ_QUESTIONS[4].correctOptionId,
  });
  assert.equal(partial.correctCount, 5);
  assert.equal(partial.percentage, 50);
  assert.equal(partial.tier, 'solid');

  const low = evaluateQuizAnswers(QUIZ_QUESTIONS, {
    q1: 'a',
  });
  assert.equal(low.correctCount, 0);
  assert.equal(low.tier, 'review');
  assert.equal(isOptionCorrect(QUIZ_QUESTIONS[0], 'a'), false);
  assert.equal(isOptionCorrect(QUIZ_QUESTIONS[0], 'b'), true);
});
