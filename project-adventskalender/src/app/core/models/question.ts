export interface Reward {
  readonly emoji: string;
  readonly text: string;
}

interface QuestionBase {
  readonly day: number;
  readonly hint: string;
  readonly reward: Reward;
}

export interface McQuestion extends QuestionBase {
  readonly type: 'mc';
  readonly question: string;
  readonly options: readonly string[];
  readonly correctIndex: number;
}

export interface TextQuestion extends QuestionBase {
  readonly type: 'text';
  readonly question: string;
  readonly acceptedAnswers: readonly string[];
}

export interface SpeedClickQuestion extends QuestionBase {
  readonly type: 'speedclick';
  readonly question: string;
  readonly targetEmoji: string;
  readonly sequenceLength: number;
  readonly targetWindowMs: number;
}

export type Question = McQuestion | TextQuestion | SpeedClickQuestion;
