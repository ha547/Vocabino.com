import { FullIeltsTest } from "../types/ielts";

export const fullIeltsTests: FullIeltsTest[] = Array.from({ length: 20 }, (_, i) => {
  const id = i + 1;
  const difficulties: ("Standard Academic Practice" | "Advanced Academic Practice")[] = [
    "Standard Academic Practice",
    "Advanced Academic Practice",
  ];
  const difficulty = difficulties[i % difficulties.length];

  const themes = [
    "Original Academic Practice Set 1 • Science & Environment",
    "Original Academic Practice Set 2 • Society & Urban Dynamics",
    "Original Academic Practice Set 3 • Technology & Cognitive Science",
    "Original Academic Practice Set 4 • Climate, Oceans & Ecology",
    "Original Academic Practice Set 5 • Economics & Global Logistics",
    "Original Academic Practice Set 6 • Higher Education & Linguistics",
    "Original Academic Practice Set 7 • Renewable Energy & Architecture",
    "Original Academic Practice Set 8 • Healthcare Innovations & Nutrition",
    "Original Academic Practice Set 9 • Astronomy, Space & Exploration",
    "Original Academic Practice Set 10 • Psychology & Human Behavior",
    "Original Academic Practice Set 11 • Transportation & Smart Cities",
    "Original Academic Practice Set 12 • Literature, History & Archaeology",
    "Original Academic Practice Set 13 • Marine Biology & Conservation",
    "Original Academic Practice Set 14 • Artificial Intelligence & Ethics",
    "Original Academic Practice Set 15 • Global Agriculture & Food Security",
    "Original Academic Practice Set 16 • Anthropology & Cultural Heritage",
    "Original Academic Practice Set 17 • Engineering & Material Science",
    "Original Academic Practice Set 18 • Public Health & Epidemiology",
    "Original Academic Practice Set 19 • Media, Communication & Journalism",
    "Original Academic Practice Set 20 • Grand Championship Master Simulation",
  ];

  return {
    id,
    title: `Full IELTS Academic Practice Test ${id}`,
    subTitle: themes[i] || `Full 4-Skill Standard Academic Examination ${id}`,
    readingId: id,
    listeningId: id,
    writingId: id,
    speakingId: id,
    difficulty,
    estimatedTime: "2 hrs 45 mins",
  };
});
