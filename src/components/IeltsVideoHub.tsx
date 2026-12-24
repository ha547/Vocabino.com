import React, { useMemo, useState } from "react";
import { allIeltsYoutubeTrends, IELTS_TRENDING_CATEGORIES } from "../data/ieltsYoutubeTrendsData";
import { TestSection } from "../types/ielts";
import { Search, Youtube, ExternalLink, BookOpen, Copy, CheckCircle2 } from "lucide-react";

interface IeltsVideoHubProps {
  onNavigateToTest: (section: TestSection | "fulltests", testId: number) => void;
}

export const IeltsVideoHub: React.FC<IeltsVideoHubProps> = ({ onNavigateToTest }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>("All Categories");
  const [searchQuery, setSearchQuery] = useState("");
  const [copiedQueryId, setCopiedQueryId] = useState<string | null>(null);

  const filteredTopics = useMemo(() => allIeltsYoutubeTrends.filter(topic => {
    const matchesCategory = selectedCategory === "All Categories" || topic.category === selectedCategory;
    const query = searchQuery.trim().toLowerCase();
    const matchesQuery = !query || [topic.title, topic.query, topic.category, topic.keyFocus, topic.recommendedFor]
      .join(" ").toLowerCase().includes(query);
    return matchesCategory && matchesQuery;
  }), [selectedCategory, searchQuery]);

  const openSearch = (query: string) => {
    window.open(`https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`, "_blank", "noopener,noreferrer");
  };

  const copyQuery = async (id: string, query: string) => {
    if (!navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(query);
      setCopiedQueryId(id);
      window.setTimeout(() => setCopiedQueryId(null), 1500);
    } catch {
      setCopiedQueryId(null);
    }
  };

  return (
    <main className="space-y-7 pb-16">
      <section className="rounded-3xl bg-gradient-to-br from-slate-950 via-red-950 to-slate-900 p-7 sm:p-10 text-white">
        <div className="flex items-center gap-2 text-sm font-semibold text-red-200"><Youtube className="h-5 w-5" /> IELTS video search</div>
        <h1 className="mt-3 max-w-3xl text-3xl sm:text-4xl font-black tracking-tight">Find third-party IELTS learning videos</h1>
        <p className="mt-3 max-w-2xl text-sm sm:text-base leading-7 text-slate-300">Browse suggested search topics or enter your own query. Each link opens YouTube search results; videos, creators, credentials and popularity are controlled by third parties and are not verified or endorsed by Vocabino.</p>
        <label className="relative mt-6 block max-w-3xl">
          <span className="sr-only">Search suggested video topics</span>
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input value={searchQuery} onChange={event => setSearchQuery(event.target.value)} onKeyDown={event => { if (event.key === "Enter" && searchQuery.trim()) openSearch(searchQuery.trim()); }} placeholder="Search a topic or enter a YouTube query" className="w-full rounded-xl border border-slate-700 bg-slate-800 py-3 pl-10 pr-28 text-sm text-white placeholder-slate-400 outline-none focus:border-red-400" />
          <button type="button" onClick={() => searchQuery.trim() && openSearch(searchQuery.trim())} disabled={!searchQuery.trim()} className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg bg-red-600 px-3 py-2 text-xs font-bold text-white disabled:opacity-40">Search YouTube</button>
        </label>
      </section>

      <section className="space-y-4">
        <div className="flex flex-wrap gap-2" aria-label="Filter video search suggestions">
          {IELTS_TRENDING_CATEGORIES.map(category => (
            <button key={category} onClick={() => setSelectedCategory(category)} className={`rounded-full border px-3 py-2 text-xs font-bold ${selectedCategory === category ? "border-red-700 bg-red-700 text-white" : "border-slate-300 bg-white text-slate-700 hover:bg-slate-100"}`}>{category}</button>
          ))}
        </div>
        <p className="text-xs text-slate-500">{filteredTopics.length} suggested search topics. This is a curated list, not a live trend or search-volume ranking.</p>
        <div className="grid gap-4 md:grid-cols-2">
          {filteredTopics.map(topic => (
            <article key={topic.id} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between gap-2 text-xs text-slate-500"><span className="rounded-full bg-red-50 px-3 py-1 font-bold text-red-800">{topic.category}</span><span>{topic.recommendedFor}</span></div>
              <h2 className="mt-4 text-lg font-bold leading-snug text-slate-950">{topic.title}</h2>
              <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">{topic.keyFocus}</p>
              <div className="mt-4 rounded-lg bg-slate-50 p-3 text-xs text-slate-600"><strong>Suggested query:</strong> {topic.query}</div>
              <div className="mt-4 flex flex-wrap gap-2">
                <button onClick={() => openSearch(topic.query)} className="inline-flex items-center gap-2 rounded-lg bg-red-700 px-4 py-2.5 text-xs font-bold text-white hover:bg-red-800"><Youtube className="h-4 w-4" /> Search on YouTube <ExternalLink className="h-3.5 w-3.5" /></button>
                <button onClick={() => copyQuery(topic.id, topic.query)} className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-3 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50">{copiedQueryId === topic.id ? <CheckCircle2 className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />} Copy query</button>
              </div>
            </article>
          ))}
        </div>
        {filteredTopics.length === 0 && <p className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-600">No suggested topics match. Try a broader search or select All Categories.</p>}
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900"><BookOpen className="h-5 w-5 text-blue-700" /> Use videos critically</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-600">
          <li>Check the publication date and compare advice with the current IELTS test format.</li>
          <li>Do not assume that a video creator is an IELTS examiner or that a sample answer has an official band score.</li>
          <li>Use videos to supplement practice, then review your own answers and mistakes.</li>
        </ul>
        <button onClick={() => onNavigateToTest("reading", 1)} className="mt-5 rounded-lg bg-slate-900 px-4 py-3 text-sm font-bold text-white hover:bg-slate-800">Continue with Vocabino reading practice</button>
      </section>
    </main>
  );
};
