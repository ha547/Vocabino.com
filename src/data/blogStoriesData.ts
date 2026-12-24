import { IeltsStory } from "../types/blog";

const editorialUpdate = "Updated 24 December 2026";

export const allIeltsStories: IeltsStory[] = [
  {
    id: "guide-reading-tfng",
    slug: "true-false-not-given-evidence-method",
    title: "True, False or Not Given: A Reliable Evidence-Based Method",
    category: "Reading",
    level: "Intermediate",
    updatedDate: editorialUpdate,
    readTime: "7 min read",
    summary: "Learn to distinguish contradiction from missing information, locate the exact evidence, and avoid answering from general knowledge.",
    sections: [
      { heading: "Start with the statement, not the options", body: "Underline the subject, the claim and any limiting words in the statement. Words such as all, only, mainly, first and never can change the meaning. Then identify one or two key ideas to locate in the passage. Do not expect the passage to repeat the statement word for word." },
      { heading: "Find the matching passage and compare meaning", body: "IELTS reading often paraphrases ideas. A statement about a rise in the number of visitors may correspond to a passage describing growing attendance. Once you find the likely location, read the sentence before and after it. Check whether the passage supports the whole statement, not just one matching noun." },
      { heading: "Choose the answer by evidence", body: "Choose TRUE when the passage confirms the complete statement. Choose FALSE when the passage gives information that directly contradicts it. Choose NOT GIVEN when the passage does not provide enough information to decide. A detail that sounds likely in real life is not evidence.", example: "Statement: The research began in 2018. Passage: The research was published in 2018. The publication date does not establish when the research began, so the answer is NOT GIVEN." },
      { heading: "Keep an evidence log", body: "After checking an answer, record the paragraph and the exact phrase that supports it. For a wrong answer, label the cause: missed qualifier, wrong paragraph, assumption, or contradiction overlooked. This makes review more useful than simply repeating the test." }
    ],
    vocabularyBank: [
      { word: "contradict", pos: "verb", definition: "To state or show the opposite of something.", example: "The second paragraph contradicts the claim that costs remained stable." },
      { word: "qualifier", pos: "noun", definition: "A word or phrase that limits or changes the strength of a claim.", example: "The word 'some' is an important qualifier in the statement." },
      { word: "infer", pos: "verb", definition: "To reach a conclusion from available evidence.", example: "Readers should not infer a date that the passage never gives." }
    ],
    exercise: { question: "Passage: The library introduced weekend opening in 2021. Statement: The library first opened in 2021. What is the correct answer?", options: ["TRUE", "FALSE", "NOT GIVEN"], answerIndex: 2, explanation: "The passage gives the date weekend opening began, not the date the library first opened. The statement adds information that is not supplied." },
    recommendedPracticeTest: { section: "reading", id: 1, title: "Reading practice 1" },
    tags: ["TFNG", "evidence", "paraphrasing", "reading accuracy"]
  },
  {
    id: "guide-reading-paraphrase",
    slug: "find-paraphrases-without-keyword-traps",
    title: "How to Find Paraphrases Without Falling for Keyword Traps",
    category: "Reading",
    level: "Intermediate",
    updatedDate: editorialUpdate,
    readTime: "6 min read",
    summary: "Use meaning, grammar and context to connect question wording with the passage instead of matching isolated words.",
    sections: [
      { heading: "Why keyword matching fails", body: "A question may repeat a word from the passage but change the relationship between ideas. A sentence can mention a decline in costs while the question claims that demand declined. Shared vocabulary does not prove that the statement is correct." },
      { heading: "Build a small meaning map", body: "Identify the key concept, its action and its direction. For example, 'the number increased' may be paraphrased as 'there was growth in the total'. Notice whether the subject, time period and comparison remain the same." },
      { heading: "Check grammar as well as vocabulary", body: "Pay attention to active and passive voice, cause and effect, comparisons, and time references. 'Researchers tested the method' is not identical to 'the method tested researchers'. A correct paraphrase preserves who did what and under which conditions.", example: "Question: The scheme reduced waiting times. Passage: After the scheme was introduced, patients waited for fewer minutes. The wording changes, but the result is the same." },
      { heading: "Use a three-step check", body: "Locate the likely sentence, restate it in simple English, then compare that restatement with the question. If the question adds a new cause, date, group or degree, treat that addition as unproven until you find evidence." }
    ],
    vocabularyBank: [
      { word: "equivalent", pos: "adjective", definition: "Having the same value, meaning or effect.", example: "The two phrases are equivalent in this context." },
      { word: "scope", pos: "noun", definition: "The range or extent covered by a statement.", example: "The question changes the scope from some students to all students." },
      { word: "reverse", pos: "verb", definition: "To change something to its opposite direction or order.", example: "The passage says the trend reversed after 2019." }
    ],
    exercise: { question: "Passage: The proportion of homes using solar panels doubled. Statement: Solar-panel use became twice as common among households. Which relationship is expressed?", options: ["A paraphrase with the same meaning", "A contradiction", "A new cause not mentioned"], answerIndex: 0, explanation: "Both sentences describe the proportion becoming two times its earlier level. The wording changes while the central meaning remains." },
    recommendedPracticeTest: { section: "reading", id: 2, title: "Reading practice 2" },
    tags: ["paraphrasing", "keywords", "reading skills"]
  },
  {
    id: "guide-listening-distractors",
    slug: "listening-distractors-corrections-and-signposting",
    title: "Listening Distractors: Hear the Correction, Not Just the First Answer",
    category: "Listening",
    level: "Intermediate",
    updatedDate: editorialUpdate,
    readTime: "6 min read",
    summary: "Practise following corrections, changes of plan, number details and signposting in conversations and short talks.",
    sections: [
      { heading: "Expect speakers to revise information", body: "A speaker may mention one time, price or location and then correct it. The first detail is not automatically the answer. Listen for signals such as actually, sorry, rather, instead, I meant and we have changed it to." },
      { heading: "Read the question before the audio", body: "Use preparation time to predict the kind of answer required: a date, a place, a name, a number or a short phrase. Check word limits and whether the answer needs a singular or plural noun. Prediction helps you listen actively without trying to guess the exact wording." },
      { heading: "Track the speaker's final position", body: "When information changes, note the final confirmed detail. Do not let an early number distract you from a later correction. For multiple-choice questions, listen for why an option is rejected as well as why another is selected.", example: "Speaker: 'The tour was going to start at nine, but the coach is delayed, so departure is now at half past nine.' The confirmed departure time is 9:30." },
      { heading: "Review with a transcript", body: "After the attempt, replay the relevant section and write down the phrase that signals the correction. If you repeatedly miss connected speech, practise short sections and gradually return to full-length audio." }
    ],
    vocabularyBank: [
      { word: "amend", pos: "verb", definition: "To change or correct a plan or document.", example: "The organiser amended the meeting time." },
      { word: "confirm", pos: "verb", definition: "To make clear that information is correct or final.", example: "The final announcement confirmed the new venue." },
      { word: "distractor", pos: "noun", definition: "An option or detail designed to draw attention away from the correct answer.", example: "The earlier date was a distractor because the speaker corrected it." }
    ],
    exercise: { question: "Audio script: 'We originally booked Room 12. That room is unavailable, so the workshop will take place in Room 20.' Which room should you write?", options: ["Room 12", "Room 20", "Both rooms"], answerIndex: 1, explanation: "The speaker explicitly replaces the original booking. The final confirmed venue is Room 20." },
    recommendedPracticeTest: { section: "listening", id: 1, title: "Listening practice 1" },
    tags: ["listening", "distractors", "note completion"]
  },
  {
    id: "guide-writing-task2",
    slug: "task-2-plan-a-clear-position-and-developed-paragraphs",
    title: "IELTS Writing Task 2: Plan a Clear Position Before You Write",
    category: "Writing Task 2",
    level: "Intermediate",
    updatedDate: editorialUpdate,
    readTime: "8 min read",
    summary: "A practical planning routine for answering every part of an essay question with a consistent position and developed support.",
    sections: [
      { heading: "Identify the task type and every instruction", body: "Read the final instruction carefully. A question may ask for your opinion, both views, advantages and disadvantages, causes and solutions, or two separate responses. Underline each required part. An essay can be fluent yet incomplete if it overlooks one instruction." },
      { heading: "Write your position in one sentence", body: "Before drafting the introduction, decide what you actually think. Your position should answer the question directly and remain consistent in the introduction, body paragraphs and conclusion. Avoid a vague position that changes halfway through the essay." },
      { heading: "Develop one main idea per paragraph", body: "A useful body paragraph contains a topic sentence, an explanation, a specific example and a link to the question. The example can be a realistic illustration; do not invent statistics or cite studies that you cannot identify.", example: "Topic sentence: Flexible working can reduce commuting pressure. Explanation: Employees who work from home on some days make fewer daily journeys. Example: A parent may use the saved travel time for childcare or focused work." },
      { heading: "Reserve time to edit", body: "Aim to finish planning quickly, write a complete response and leave several minutes to check grammar, punctuation, articles, subject–verb agreement and repeated words. A simple, accurate sentence is usually more effective than an ambitious sentence whose meaning is unclear." }
    ],
    vocabularyBank: [
      { word: "substantiate", pos: "verb", definition: "To support a claim with reasons or evidence.", example: "The writer substantiates the argument with a relevant example." },
      { word: "counterargument", pos: "noun", definition: "An argument that challenges another point of view.", example: "A brief counterargument can make the discussion more balanced." },
      { word: "coherent", pos: "adjective", definition: "Logical, clear and well connected.", example: "A coherent essay maintains a consistent position." }
    ],
    exercise: { question: "Question: Some people believe public transport should be free. To what extent do you agree or disagree? Which plan best answers the task?", options: ["Discuss transport history without stating an opinion", "State a clear degree of agreement and develop reasons that support it", "List advantages only and omit a position"], answerIndex: 1, explanation: "The instruction asks for the writer's degree of agreement. A direct, consistent position and developed supporting reasons answer that instruction." },
    recommendedPracticeTest: { section: "writing", id: 1, title: "Writing practice 1" },
    tags: ["writing task 2", "essay planning", "coherence"]
  },
  {
    id: "guide-writing-task1",
    slug: "academic-task1-select-and-compare-key-features",
    title: "Academic Writing Task 1: Select and Compare the Main Features",
    category: "Writing Task 1",
    level: "Intermediate",
    updatedDate: editorialUpdate,
    readTime: "7 min read",
    summary: "Learn to identify the overall pattern, select meaningful data and make accurate comparisons in chart reports.",
    sections: [
      { heading: "Read the visual before writing", body: "Check the title, units, categories, time period and source labels. Decide whether the visual shows change over time, differences between groups, stages in a process or locations on a map. Misreading the units can undermine an otherwise clear report." },
      { heading: "Write an overview", body: "The overview should describe the most important features without listing every figure. For a line graph, identify the broad trend and any notable exception. For a bar chart, identify the highest and lowest categories or the most striking contrast." },
      { heading: "Choose data that supports the overview", body: "Group related figures and compare them directly. Avoid describing each bar or year in isolation. Use accurate language for approximate values, stable trends, rises, falls and fluctuations.", example: "Instead of listing every year, you might write: 'The figure for rail travel rose steadily, whereas bus use declined slightly before recovering towards the end of the period.'" },
      { heading: "Check tense and units", body: "Use past tense when the period is entirely in the past, present tense for a current process or timeless description, and future forms when the visual contains projections. Keep units clear: percentages, people, tonnes and millions are not interchangeable." }
    ],
    vocabularyBank: [
      { word: "approximately", pos: "adverb", definition: "Nearly, but not exactly.", example: "The figure reached approximately 40 per cent." },
      { word: "fluctuate", pos: "verb", definition: "To rise and fall irregularly.", example: "Visitor numbers fluctuated throughout the period." },
      { word: "respectively", pos: "adverb", definition: "In the same order as the items already mentioned.", example: "The figures were 12 and 18 for A and B, respectively." }
    ],
    exercise: { question: "A chart shows sales rising from 20 to 50 units between 2010 and 2020. Which overview is accurate?", options: ["Sales fell over the period.", "Sales more than doubled over the period.", "Sales remained unchanged."], answerIndex: 1, explanation: "An increase from 20 to 50 is a rise of 30 units and more than twice the starting value." },
    recommendedPracticeTest: { section: "writing", id: 2, title: "Writing practice 2" },
    tags: ["task 1", "charts", "overview", "data comparison"]
  },
  {
    id: "guide-speaking-part2",
    slug: "speaking-part-2-organise-a-two-minute-response",
    title: "Speaking Part 2: Organise a Natural Two-Minute Response",
    category: "Speaking",
    level: "Foundation",
    updatedDate: editorialUpdate,
    readTime: "6 min read",
    summary: "Use the preparation minute to create a simple route through your answer without memorising a speech.",
    sections: [
      { heading: "Turn the cue card into prompts", body: "Use the preparation minute to write a few keywords, not complete sentences. Cover the main bullet points and add one detail that makes the story specific: a place, a person, a decision or a memorable moment." },
      { heading: "Use a simple time sequence", body: "A clear response can move from context to what happened, why it mattered and how you felt. This structure helps you continue speaking while keeping the answer relevant. You do not need to use complicated vocabulary in every sentence." },
      { heading: "Extend with details, not repetition", body: "If you finish early, add a short explanation, a contrast or a consequence. Avoid repeating the same adjective or restarting the story. Use linking phrases naturally rather than forcing a memorised list.", example: "Cue card: Describe a useful skill you learned. Notes: cooking / grandmother / weekends / first failed attempt / now prepare meals independently." },
      { heading: "Practise fluency and intelligibility", body: "Record one response and listen for long pauses, unclear word endings, repeated fillers and sentences that become difficult to follow. Repeat the task with a different example, not by memorising the previous recording." }
    ],
    vocabularyBank: [
      { word: "memorable", pos: "adjective", definition: "Worth remembering because it is unusual or important.", example: "My first presentation was a memorable experience." },
      { word: "initially", pos: "adverb", definition: "At the beginning.", example: "Initially, I found the task difficult." },
      { word: "independently", pos: "adverb", definition: "Without help from another person.", example: "I can now prepare the meal independently." }
    ],
    exercise: { question: "You have one minute to prepare a Part 2 response. Which note-taking approach is most useful?", options: ["Write a complete memorised speech", "Write brief keywords covering the cue-card points and a specific example", "Write unrelated advanced vocabulary"], answerIndex: 1, explanation: "Keywords preserve planning time and help you speak naturally while addressing the cue-card prompts." },
    recommendedPracticeTest: { section: "speaking", id: 1, title: "Speaking practice 1" },
    tags: ["speaking part 2", "fluency", "note taking"]
  },
  {
    id: "guide-vocabulary",
    slug: "learn-academic-vocabulary-in-context",
    title: "Build Academic Vocabulary Through Context and Retrieval",
    category: "Vocabulary",
    level: "Foundation",
    updatedDate: editorialUpdate,
    readTime: "5 min read",
    summary: "A sustainable vocabulary routine based on meaning, collocation, word form and active recall.",
    sections: [
      { heading: "Learn a word with its grammar", body: "Do not memorise a translation alone. Record the part of speech, common grammatical pattern and a natural example. For instance, 'access' can be a noun in 'access to education' and a verb in 'access information'." },
      { heading: "Store collocations, not isolated synonyms", body: "Words that look similar may not fit the same contexts. Learn phrases such as 'pose a challenge', 'reach a conclusion' and 'conduct research'. A small set of accurate combinations is more useful than a long list of rare words." },
      { heading: "Retrieve before reviewing", body: "Cover the definition and try to explain the word from memory. Then write a new sentence connected to a topic you might discuss in IELTS. Review difficult words more often and remove items you can use accurately.", example: "Word: allocate. Meaning: distribute something for a particular purpose. New sentence: The council allocated additional funds to public libraries." },
      { heading: "Check register and precision", body: "Academic vocabulary should make an idea more precise, not merely sound impressive. If a common word expresses your meaning clearly, it may be the better choice. Check spelling, word form and whether the collocation is natural." }
    ],
    vocabularyBank: [
      { word: "allocate", pos: "verb", definition: "To distribute resources for a particular purpose.", example: "The school allocated more time to independent reading." },
      { word: "significant", pos: "adjective", definition: "Important or large enough to have an effect.", example: "There was a significant difference between the two groups." },
      { word: "contribute", pos: "verb", definition: "To help cause or achieve something.", example: "Reliable public transport can contribute to cleaner air." }
    ],
    exercise: { question: "Which phrase is the most natural collocation?", options: ["do a research", "conduct research", "make a research"], answerIndex: 1, explanation: "'Conduct research' is the standard collocation. 'Research' is generally uncountable in this meaning." },
    recommendedPracticeTest: { section: "writing", id: 1, title: "Writing practice 1" },
    tags: ["vocabulary", "collocations", "active recall"]
  },
  {
    id: "guide-study-plan",
    slug: "build-a-weekly-ielts-study-plan-from-error-analysis",
    title: "Build a Weekly IELTS Study Plan from Your Error Log",
    category: "Study Planning",
    level: "Foundation",
    updatedDate: editorialUpdate,
    readTime: "7 min read",
    summary: "Turn practice results into a balanced weekly routine that targets repeated weaknesses instead of doing tests without review.",
    sections: [
      { heading: "Measure the cause of each mistake", body: "After a practice session, record the question type, your answer, the correct answer and the reason for the error. Useful categories include vocabulary, grammar, missed instruction, timing, attention and misunderstanding the task. A raw score alone does not show what to study next." },
      { heading: "Choose one priority per session", body: "If several reading errors come from confusing NOT GIVEN with FALSE, make that the next session's focus. If listening mistakes come from number corrections, practise that skill with short audio extracts before attempting a complete section." },
      { heading: "Balance input, practice and review", body: "A useful study week includes focused skill work, timed practice, vocabulary review and time to examine mistakes. Keep sessions realistic enough to repeat. Consistency and careful correction are more useful than an ambitious timetable that cannot be maintained." },
      { heading: "Review progress without overinterpreting one score", body: "Compare several attempts under similar conditions. A single high or low result may reflect topic familiarity, concentration or task variation. Look for repeated patterns before changing your whole plan.", example: "Example week: two reading sessions, two listening sessions, one writing task, one speaking recording and one review session. Adjust the balance to your own error log." }
    ],
    vocabularyBank: [
      { word: "diagnose", pos: "verb", definition: "To identify the cause or nature of a problem.", example: "An error log helps diagnose recurring reading problems." },
      { word: "consistent", pos: "adjective", definition: "Regular and dependable over time.", example: "Consistent review makes new vocabulary easier to retain." },
      { word: "prioritise", pos: "verb", definition: "To decide which task is most important.", example: "Prioritise the question types that repeatedly cause errors." }
    ],
    exercise: { question: "You repeatedly lose marks because you ignore the word limit in note-completion questions. What should your next practice session focus on?", options: ["Memorising unrelated vocabulary", "Practising instruction checks and answer-length control", "Taking another full test without reviewing"], answerIndex: 1, explanation: "The error log identifies a specific cause. Targeted practice should address the instruction and word-limit habit directly." },
    recommendedPracticeTest: { section: "fulltests", id: 1, title: "Full mock practice 1" },
    tags: ["study plan", "error log", "self assessment"]
  }
];
