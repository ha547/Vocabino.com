export type StoryCategory =
  | "Reading"
  | "Listening"
  | "Writing Task 1"
  | "Writing Task 2"
  | "Speaking"
  | "Vocabulary"
  | "Study Planning";

export interface IeltsStory {
  id: string;
  slug: string;
  title: string;
  category: StoryCategory;
  level: "Foundation" | "Intermediate" | "Advanced";
  updatedDate: string;
  readTime: string;
  summary: string;
  sections: { heading: string; body: string; example?: string }[];
  vocabularyBank: { word: string; pos: string; definition: string; example: string }[];
  exercise: { question: string; options: string[]; answerIndex: number; explanation: string };
  recommendedPracticeTest: {
    section: "reading" | "listening" | "writing" | "speaking" | "fulltests";
    id: number;
    title: string;
  };
  tags: string[];
}
