import { FullIeltsTest } from "../types/ielts";

// Only simulations backed by published, curated reading content are listed.
export const fullIeltsTests: FullIeltsTest[] = [
  {
    id: 1,
    title: "Four-Skill Practice Simulation 1",
    subTitle: "Roman engineering, marine biology, urban development and communication",
    readingId: 1,
    listeningId: 1,
    writingId: 1,
    speakingId: 1,
    difficulty: "Advanced Academic Practice",
    estimatedTime: "2 hrs 45 mins",
  },
  {
    id: 2,
    title: "Four-Skill Practice Simulation 2",
    subTitle: "Historical trade, renewable energy, neuroscience and cultural exchange",
    readingId: 2,
    listeningId: 2,
    writingId: 2,
    speakingId: 2,
    difficulty: "Advanced Academic Practice",
    estimatedTime: "2 hrs 45 mins",
  },
];
