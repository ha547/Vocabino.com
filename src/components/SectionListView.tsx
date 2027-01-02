import React, { useEffect, useState } from "react";
import { TestSection, IeltsCatalogue } from "../types/ielts";
import { CataloguePagination, useCataloguePage } from "./CataloguePagination";
import { ProgressState } from "../utils/storage";
import { ArrowRight, ChartNoAxesColumn, CheckCircle2, Clock, Search } from "lucide-react";

interface SectionListViewProps {
  section: TestSection;
  database: IeltsCatalogue;
  progress: ProgressState;
  onSelectTest: (section: TestSection, testId: number) => void;
  onOpenReport: (section: TestSection, testId: number) => void;
}

export const SectionListView: React.FC<SectionListViewProps> = ({
  section,
  database,
  progress,
  onSelectTest,
  onOpenReport,
}) => {
  const [filter, setFilter] = useState<"all" | "completed" | "uncompleted">("all");
  const [searchTerm, setSearchTerm] = useState("");

  const meta = {
    reading: {
      title: "Academic Reading Practice Tests",
      count: database.reading.length,
      time: "60 minutes • 3 passages • 40 questions",
      desc: "Explore original academic passages with True/False/Not Given, multiple-choice and completion questions. Scores are practice estimates.",
    },
    listening: {
      title: "Listening Practice Tests",
      count: database.listening.length,
      time: "30 minutes • 4 parts • 40 questions",
      desc: "Scripted listening practice for social and academic contexts, played using browser text-to-speech voices. Scores are practice estimates.",
    },
    writing: {
      title: "Academic Writing Practice Tests",
      count: database.writing.length,
      time: "60 minutes • 2 tasks • 150 and 250 words",
      desc: "Distinct Task 1 visuals and Task 2 essay prompts, with optional automated learning feedback.",
    },
    speaking: {
      title: "Speaking Practice Tests",
      count: database.speaking.length,
      time: "11–14 minutes • Parts 1, 2 & 3",
      desc: "Interview questions, interactive Part 2 cue cards with 1-min preparation timer, live voice recording, and AI speech evaluation.",
    },
  }[section];


  let completedInSection = 0;
  for (let i = 1; i <= meta.count; i++) {
    if (progress.completed[`${section}-${i}`]) completedInSection++;
  }

  // Raw tests array
  const rawList: IeltsCatalogue[TestSection][number][] = database[section];

  const filtered = rawList.filter(t => {
    const query = searchTerm.trim().toLowerCase();
    const matchesSearch = /^\d+$/.test(query) ? t.id === Number(query) :
      `${t.title} ${"task1_type" in t ? t.task1_type : ""}`.toLowerCase().includes(query);
    if (!matchesSearch) return false;
    const isDone = !!progress.completed[`${section}-${t.id}`];
    if (filter === "completed") return isDone;
    if (filter === "uncompleted") return !isDone;
    return true;
  });

  const pagination = useCataloguePage(filtered);
  useEffect(() => pagination.setPage(1), [section, searchTerm, filter]);

  const percent = meta.count ? Math.round(completedInSection * 100 / meta.count) : 0;
  return (
    <div className="vb-catalogue" data-skill={section}>
      <section className="vb-catalogue-hero">
        <div>
          <div className="vb-catalogue-meta"><Clock size={16} />{meta.time}</div>
          <h1>{meta.title}</h1>
          <p>{meta.desc}</p>
          <div className="vb-catalogue-progress">
            <progress value={percent} max={100} aria-label={`${section} progress`} />
            {completedInSection} of {meta.count} completed ({percent}%)
          </div>
        </div>
        <span className="vb-skill-illustration" aria-hidden="true" />
      </section>

      <div className="vb-test-filters">
        <div className="vb-filter-buttons" role="group" aria-label="Filter by completion">
          <button onClick={() => setFilter("all")} aria-pressed={filter === "all"}>All ({meta.count})</button>
          <button onClick={() => setFilter("uncompleted")} aria-pressed={filter === "uncompleted"}>Not started ({meta.count - completedInSection})</button>
          <button onClick={() => setFilter("completed")} aria-pressed={filter === "completed"}>Completed ({completedInSection})</button>
        </div>
        <label className="vb-search"><Search size={18} />
          <input value={searchTerm} type="search" onChange={e => setSearchTerm(e.target.value)} placeholder="Topic or test number" aria-label="Search practice tests" />
        </label>
      </div>
      <div className="vb-catalogue-grid">
        {pagination.visible.map(t => {
          const isDone = !!progress.completed[`${section}-${t.id}`];
          const attempt = progress.attempts[`${section}-${t.id}`];
          return (
            <article key={t.id} className="vb-catalogue-card">
              <div className="vb-card-label">
                <span>Test {String(t.id).padStart(2,"0")}</span>
                {isDone && <span className="vb-completed"><CheckCircle2 size={16} />
                  {attempt?.score !== undefined && `${attempt.score}/40 · `}
                  {attempt?.band ? `Band ${attempt.band}` : "Done"}</span>}
              </div>
              <h3>{t.title}</h3>
              <p>{"task1_type" in t ? `Task 1 · ${t.task1_type} and Task 2 · essay` :
                section === "speaking" ? "Interview, cue card and discussion" : meta.time}</p>
              <div className="vb-card-actions">
                <button className="vb-text-button" onClick={() => onOpenReport(section, t.id)}><ChartNoAxesColumn size={16} />View test report</button>
                <button className="vb-primary" onClick={() => onSelectTest(section, t.id)}>
                  {isDone ? "Review Test" : "Start Test"}<ArrowRight size={16} />
                </button>
              </div>
            </article>
          );
        })}
        {filtered.length === 0 && (
          <div className="vb-empty">No matching practice tests. <button onClick={() => { setSearchTerm(""); setFilter("all"); }} className="vb-text-button">Clear filters</button></div>
        )}
      </div>
      <CataloguePagination {...pagination} setPage={page => {
        pagination.setPage(page);
        window.scrollTo({top:0});
      }} />
    </div>
  );
};
