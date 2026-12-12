import type { Question } from '../models/question';
import { QUESTIONS, TOTAL_DAYS, getQuestion, validateQuestions } from './questions';

describe('questions data', () => {
  it('contains exactly one question for every day', () => {
    expect(QUESTIONS).toHaveLength(TOTAL_DAYS);

    const days = QUESTIONS.map((question) => question.day).sort((a, b) => a - b);

    expect(days).toEqual(Array.from({ length: TOTAL_DAYS }, (_, index) => index + 1));
  });

  it('looks up questions by day', () => {
    const question = getQuestion(1);

    expect(question).toBeDefined();
    expect(question?.type).toBe('mc');
    expect(getQuestion(25)).toBeUndefined();
  });

  it('rejects duplicate days', () => {
    const broken = QUESTIONS.map((question, index) =>
      index === 1 ? { ...question, day: 1 } : question,
    ) as Question[];

    expect(() => validateQuestions(broken)).toThrow(/Duplicate question/);
  });

  it('rejects invalid correct indices', () => {
    const broken = QUESTIONS.map((question, index) =>
      index === 0 && question.type === 'mc' ? { ...question, correctIndex: 99 } : question,
    ) as Question[];

    expect(() => validateQuestions(broken)).toThrow(/invalid correct index/);
  });
});
