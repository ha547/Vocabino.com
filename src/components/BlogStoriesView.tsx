import React, { useEffect, useMemo, useState } from "react";
import { allIeltsStories } from "../data/blogStoriesData";
import { IeltsStory, StoryCategory } from "../types/blog";
import { TestSection } from "../types/ielts";
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Clock, Search, Volume2 } from "lucide-react";

interface BlogStoriesViewProps {
  onNavigateToTest: (section: TestSection | "fulltests", testId: number) => void;
}

const categories: Array<StoryCategory | "All"> = [
  "All", "Reading", "Listening", "Writing Task 1", "Writing Task 2", "Speaking", "Vocabulary", "Study Planning"
];

export const BlogStoriesView: React.FC<BlogStoriesViewProps> = ({ onNavigateToTest }) => {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<StoryCategory | "All">("All");
  const [selected, setSelected] = useState<IeltsStory | null>(null);
  const [revealedAnswer, setRevealedAnswer] = useState(false);

  const filtered = useMemo(() => allIeltsStories.filter(story => {
    const matchesCategory = category === "All" || story.category === category;
    const haystack = [story.title, story.summary, story.category, ...story.tags,
      ...story.sections.map(section => section.body),
      ...story.vocabularyBank.map(item => item.word)].join(" ").toLowerCase();
    return matchesCategory && haystack.includes(query.trim().toLowerCase());
  }), [category, query]);

  useEffect(() => {
    if (!selected) return;
    const scriptId = "vocabino-editorial-article-schema";
    document.getElementById(scriptId)?.remove();
    const script = document.createElement("script");
    script.id = scriptId;
    script.type = "application/ld+json";
    script.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Article",
      headline: selected.title,
      description: selected.summary,
      dateModified: "2026-12-24",
      author: { "@type": "Organization", name: "Vocabino Editorial Team" },
      publisher: { "@type": "Organization", name: "Vocabino" },
      mainEntityOfPage: window.location.href
    });
    document.head.appendChild(script);
    return () => document.getElementById(scriptId)?.remove();
  }, [selected]);

  const openStory = (story: IeltsStory) => {
    setSelected(story);
    setRevealedAnswer(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const speak = (word: string, example: string) => {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(word + ". " + example);
    utterance.lang = "en-GB";
    utterance.rate = 0.9;
    window.speechSynthesis.speak(utterance);
  };

  if (selected) {
    return (
      <main className="mx-auto max-w-4xl space-y-7 pb-16">
        <button onClick={() => setSelected(null)} className="inline-flex items-center gap-2 text-sm font-semibold text-blue-800 hover:text-blue-950">
          <ArrowLeft className="h-4 w-4" /> Back to learning guides
        </button>
        <article className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 shadow-sm space-y-7">
          <header className="space-y-4 border-b border-slate-100 pb-6">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-500">
              <span className="rounded-full bg-blue-50 px-3 py-1 text-blue-800">{selected.category}</span>
              <span>{selected.level}</span><span>•</span><span>{selected.updatedDate}</span><span>•</span>
              <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" />{selected.readTime}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-950">{selected.title}</h1>
            <p className="text-base leading-7 text-slate-600">{selected.summary}</p>
            <p className="text-xs text-slate-500">Written by the Vocabino Editorial Team. These are independent study materials, not official IELTS questions or examiner reports.</p>
          </header>

          <div className="space-y-7">
            {selected.sections.map((section, index) => (
              <section key={section.heading} className="space-y-2">
                <h2 className="text-xl font-bold text-slate-900">{index + 1}. {section.heading}</h2>
                <p className="text-sm sm:text-base leading-7 text-slate-700">{section.body}</p>
                {section.example && <blockquote className="rounded-xl border-l-4 border-blue-500 bg-blue-50 p-4 text-sm leading-7 text-slate-800">{section.example}</blockquote>}
              </section>
            ))}
          </div>

          <section className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50 p-5">
            <h2 className="text-lg font-bold text-slate-900">Vocabulary in context</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {selected.vocabularyBank.map(item => (
                <div key={item.word} className="rounded-xl border border-slate-200 bg-white p-4 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <strong className="text-blue-900">{item.word}</strong>
                    <span className="text-xs text-slate-500">{item.pos}</span>
                    <button onClick={() => speak(item.word, item.example)} aria-label={`Hear ${item.word}`} className="rounded-lg p-2 text-blue-700 hover:bg-blue-50"><Volume2 className="h-4 w-4" /></button>
                  </div>
                  <p className="text-sm text-slate-700">{item.definition}</p>
                  <p className="text-xs italic text-slate-500">{item.example}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-3 rounded-2xl border border-amber-200 bg-amber-50 p-5">
            <h2 className="text-lg font-bold text-amber-950">Check your understanding</h2>
            <p className="text-sm leading-6 text-amber-950">{selected.exercise.question}</p>
            <div className="space-y-2">
              {selected.exercise.options.map((option, index) => (
                <div key={option} className={`rounded-lg border px-3 py-2 text-sm ${revealedAnswer && index === selected.exercise.answerIndex ? "border-emerald-400 bg-emerald-50 text-emerald-900" : "border-amber-200 bg-white text-slate-800"}`}>
                  {String.fromCharCode(65 + index)}. {option}
                  {revealedAnswer && index === selected.exercise.answerIndex && <CheckCircle2 className="ml-2 inline h-4 w-4" />}
                </div>
              ))}
            </div>
            <button onClick={() => setRevealedAnswer(value => !value)} className="rounded-lg bg-amber-900 px-4 py-2 text-sm font-bold text-white hover:bg-amber-800">
              {revealedAnswer ? "Hide explanation" : "Reveal answer and explanation"}
            </button>
            {revealedAnswer && <p className="rounded-lg bg-white p-3 text-sm leading-6 text-slate-700"><strong>Explanation:</strong> {selected.exercise.explanation}</p>}
          </section>

          <section className="rounded-2xl bg-slate-950 p-5 text-white space-y-3">
            <h2 className="text-lg font-bold">Apply the skill in practice</h2>
            <p className="text-sm text-slate-300">Continue with a related Vocabino practice activity. Practice results are estimates for learning and are not official IELTS scores.</p>
            <button onClick={() => onNavigateToTest(selected.recommendedPracticeTest.section, selected.recommendedPracticeTest.id)} className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-4 py-3 text-sm font-bold text-slate-950 hover:bg-amber-300">
              {selected.recommendedPracticeTest.title}<ArrowRight className="h-4 w-4" />
            </button>
          </section>
        </article>
      </main>
    );
  }

  return (
    <main className="space-y-7 pb-16">
      <section className="rounded-3xl bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 p-7 sm:p-10 text-white">
        <div className="flex items-center gap-2 text-sm font-semibold text-blue-200"><BookOpen className="h-5 w-5" /> Vocabino Learning Library</div>
        <h1 className="mt-3 max-w-3xl text-3xl sm:text-4xl font-black tracking-tight">Practical IELTS Academic guides</h1>
        <p className="mt-3 max-w-2xl text-sm sm:text-base leading-7 text-slate-300">Original study guides with worked examples, vocabulary in context and short knowledge checks. Materials are written for practice and are not official IELTS examination content.</p>
        <p className="mt-3 text-xs text-slate-400">{allIeltsStories.length} editorial guides · Reviewed 24 December 2026</p>
      </section>

      <section className="space-y-4">
        <label className="relative block">
          <span className="sr-only">Search learning guides</span>
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search reading, listening, writing, speaking or vocabulary" className="w-full rounded-xl border border-slate-300 bg-white py-3 pl-10 pr-4 text-sm text-slate-900 outline-none focus:border-blue-600" />
        </label>
        <div className="flex flex-wrap gap-2" aria-label="Filter by topic">
          {categories.map(item => <button key={item} onClick={() => setCategory(item)} className={`rounded-full border px-3 py-2 text-xs font-bold ${category === item ? "border-blue-900 bg-blue-900 text-white" : "border-slate-300 bg-white text-slate-700 hover:bg-slate-100"}`}>{item}</button>)}
        </div>
        <p className="text-xs text-slate-500">{filtered.length} guide{filtered.length === 1 ? "" : "s"} found</p>
        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map(story => (
            <article key={story.id} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between gap-2 text-xs text-slate-500"><span className="rounded-full bg-blue-50 px-3 py-1 font-bold text-blue-800">{story.category}</span><span>{story.readTime}</span></div>
              <h2 className="mt-4 text-xl font-bold leading-snug text-slate-950">{story.title}</h2>
              <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">{story.summary}</p>
              <div className="mt-4 flex flex-wrap gap-2">{story.tags.map(tag => <span key={tag} className="rounded-md bg-slate-100 px-2 py-1 text-xs text-slate-600">#{tag}</span>)}</div>
              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                <span className="text-xs text-slate-500">{story.level} · {story.updatedDate}</span>
                <button onClick={() => openStory(story)} className="inline-flex items-center gap-2 text-sm font-bold text-blue-800 hover:text-blue-950">Read guide <ArrowRight className="h-4 w-4" /></button>
              </div>
            </article>
          ))}
        </div>
        {filtered.length === 0 && <p className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-600">No guides match this search. Try a broader keyword or choose another topic.</p>}
      </section>
    </main>
  );
};
