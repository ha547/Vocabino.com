export type TestSection = 'reading' | 'listening' | 'writing' | 'speaking';

export interface Question {
  type: 'mcq' | 'tfng' | 'completion' | 'short';
  q: string;
  options?: string[];
  answer: string | number;
  /** Optional editorial justification, shown only after submission. */
  explanation?: string;
  /** Exact excerpt used when reviewing the answer key. */
  evidence?: string;
}

export interface ReadingTest {
  id: number;
  title: string;
  passages: string[];
  questions: Question[];
}

export interface ListeningPart {
  part: number;
  script: string;
  questions: Question[];
}

export interface ListeningTest {
  id: number;
  title: string;
  parts: ListeningPart[];
}

export type VisualType = 
  | { kind: 'line' | 'bar'; labels: string[]; series: { name: string; values: number[] }[] }
  | { kind: 'table'; headers: string[]; rows: string[][] }
  | { kind: 'pie'; labels: string[]; values: number[] }
  | { kind: 'process'; steps: string[] }
  | { kind: 'map'; before: string[]; after: string[] };

export interface WritingTest {
  id: number;
  title: string;
  task1: string;
  task1_type: string;
  task2: string;
  visual: VisualType;
}

export interface SpeakingTest {
  id: number;
  title: string;
  part1: string[];
  part2: string;
  part3: string[];
}

export interface FullIeltsTest {
  id: number;
  title: string;
  subTitle: string;
  readingId: number;
  listeningId: number;
  writingId: number;
  speakingId: number;
  difficulty: "Standard Academic Practice" | "Advanced Academic Practice";
  estimatedTime: string;
}

export interface IeltsDatabase {
  reading: ReadingTest[];
  listening: ListeningTest[];
  writing: WritingTest[];
  speaking: SpeakingTest[];
}

export interface UserTestAttempt {
  section: TestSection;
  testId: number;
  completedAt: string;
  /** Optional submission state; older records remain readable without it. */
  reportStatus?: "in-progress" | "submitted";
  score?: number; // e.g. 34/40
  band?: string;
  answers?: Record<string, string>; // learner's objective answers, keyed by question index  // e.g. 7.5
  task1Response?: string;
  task2Response?: string;
  speakingTranscript?: string;
  aiFeedback?: string;
}

export interface WritingAiAnalysis {
  band: string;
  taskAchievement: { score: string; feedback: string };
  coherenceCohesion: { score: string; feedback: string };
  lexicalResource: { score: string; feedback: string };
  grammaticalRange: { score: string; feedback: string };
  wordCount: number;
  wordCountStatus: 'insufficient' | 'adequate' | 'good';
  corrections: { original: string; corrected: string; explanation: string }[];
  strengths: string[];
  keyImprovements: string[];
  rawText?: string;
}

export interface SpeakingAiAnalysis {
  band: string;
  fluencyCoherence: { score: string; feedback: string };
  lexicalResource: { score: string; feedback: string };
  grammaticalRange: { score: string; feedback: string };
  pronunciation: { score: string; feedback: string };
  transcript: string;
  corrections: { original: string; corrected: string; explanation: string }[];
  strengths: string[];
  keyImprovements: string[];
  rawText?: string;
}


/** Metadata used by browse screens; never includes passages, scripts or answers. */
export type IeltsCatalogue = {
  reading: Pick<ReadingTest, "id" | "title">[];
  listening: Pick<ListeningTest, "id" | "title">[];
  writing: Pick<WritingTest, "id" | "title" | "task1_type">[];
  speaking: Pick<SpeakingTest, "id" | "title">[];
};

export type IeltsMock = {
  [K in keyof IeltsDatabase]: IeltsDatabase[K][number];
};

