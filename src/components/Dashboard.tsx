import React, { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight, Award, BookOpen, CheckCircle2, Clock, GraduationCap, Headphones, LayoutGrid, Mic, PenLine, Search, Sparkles, Youtube } from "lucide-react";
import launchArt from "../assets/launch.webp";
import { TestSection, IeltsCatalogue } from "../types/ielts";
import { ProgressState } from "../utils/storage";
import { fullIeltsTests } from "../data/fullTestsData";
import { CataloguePagination, useCataloguePage } from "./CataloguePagination";

interface DashboardProps {
  database: IeltsCatalogue;
  progress: ProgressState;
  onSelectTest: (section: TestSection, id: number) => void;
  onSelectSection: (section: TestSection) => void;
  onOpenCertificate?: () => void;
  onSelectFullTests?: () => void;
  onOpenVerificationPortal?: () => void;
  onOpenBlog?: () => void;
  onOpenVideos?: () => void;
  onOpenCreatorProfile?: () => void;
}
const skills = [
  { key: "listening", title: "Listening", icon: Headphones, time: "30 min", detail: "4 parts · 40 questions" },
  { key: "reading", title: "Reading", icon: BookOpen, time: "60 min", detail: "3 passages · 40 questions" },
  { key: "writing", title: "Writing", icon: PenLine, time: "60 min", detail: "2 tasks" },
  { key: "speaking", title: "Speaking", icon: Mic, time: "11–14 min", detail: "3 parts" },
] as const;

function jumpTo(id: string) {
  const target = document.getElementById(id);
  target?.focus({ preventScroll: true });
  target?.scrollIntoView({ block: "start" });
}

export const Dashboard: React.FC<DashboardProps> = ({ database, progress, onSelectTest, onSelectSection, onOpenCertificate, onSelectFullTests, onOpenVerificationPortal, onOpenBlog, onOpenVideos, onOpenCreatorProfile }) => {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<TestSection | "all">("all");
  const isDone = (section: TestSection, id: number) => Boolean(progress.completed[`${section}-${id}`] || progress.completed[`${section}_${id}`]);
  const items = skills.flatMap(skill => database[skill.key].map(test => ({ ...test, skill })));
  const completed = items.filter(test => isDone(test.skill.key, test.id)).length;
  const total = items.length;
  const percent = total ? Math.round(completed / total * 100) : 0;
  const query = search.trim().toLowerCase();
  const filtered = items.filter(test => {
    if (filter !== "all" && filter !== test.skill.key) return false;
    if (/^\d+$/.test(query)) return test.id === Number(query);
    const keywords = [test.id, test.skill.title, test.title, "task1_type" in test ? test.task1_type : ""].join(" ").toLowerCase();
    return query.split(/\s+/).every(word => keywords.includes(word));
  }).sort((a,b) => a.id - b.id);
  const pagination = useCataloguePage(filtered, 8);
  useEffect(() => pagination.setPage(1), [filter, search]);

  return <div className="vb-dashboard">
    <section className="vb-hero">
      <img className="vb-hero-art" src={launchArt} alt="" fetchPriority="high" width="1620" height="689" />
      <div className="vb-hero-content">
        <p className="vb-eyebrow"><Sparkles size={16} aria-hidden="true" /> IELTS Academic</p>
        <h1>Reach your <span>target band.</span></h1>
        <p className="vb-hero-copy">Take a timed mock test or practise one skill at a time. Review your answers and track your progress.</p>
        <div className="vb-hero-actions">
          {onSelectFullTests && <button type="button" className="vb-primary" onClick={onSelectFullTests}>Explore {fullIeltsTests.length} mock tests <ArrowRight size={18} aria-hidden="true" /></button>}
          <button type="button" className="vb-secondary" onClick={() => jumpTo("vb-skill-practice")}><LayoutGrid size={17} aria-hidden="true" />Practise by skill</button>
        </div>
      </div>
    </section>

    <section id="vb-skill-practice" tabIndex={-1} className="vb-section">
      <div className="vb-section-heading">
        <h2>Practice by skill</h2>
        <button type="button" className="vb-text-button" onClick={() => jumpTo("vb-search-tests")}><Search size={17} />Find a test</button>
      </div>
      <div className="vb-skill-grid">
        {skills.map(({ key, title, time, detail }) => {
          const count = database[key].length;
          const done = database[key].filter(test => isDone(key, test.id)).length;
          return <button type="button" className="vb-skill-card" data-skill={key} key={key} onClick={() => onSelectSection(key)}
            aria-label={`Open ${title} practice, ${detail}, ${time}, ${done} of ${count} completed`}>
            <span className="vb-skill-illustration" aria-hidden="true" />
            <span className="vb-skill-time"><Clock size={14} /> {time}</span>
            <span className="vb-skill-name">{title}</span>
            <span className="vb-skill-detail">{detail}</span>
            <span className="vb-skill-bottom">
              <span className="vb-skill-stat">{done} of {count} completed
                <progress value={done} max={count || 1} />
              </span>
              <span className="vb-skill-action"><ArrowUpRight size={19} /></span>
            </span>
          </button>;
        })}
      </div>
    </section>

    <section className="vb-progress-strip" aria-label="Practice summary">
      <div className="vb-progress-dial" aria-hidden="true" style={{background: `conic-gradient(var(--vb-accent) ${percent}%, #e7e7f6 0)`}}><span>{percent}%</span></div>
      <div><h2>Your progress</h2><p>{completed} of {total} activities completed on this device</p></div>
      {onOpenCertificate && <button type="button" className="vb-text-button" onClick={onOpenCertificate}>View report <ArrowRight size={16} aria-hidden="true" /></button>}
    </section>

    <section className="vb-section" id="vb-test-library" tabIndex={-1}>
      <div className="vb-section-heading"><h2>Practice library</h2><span role="status">{filtered.length} {filtered.length === 1 ? "test" : "tests"}</span></div>
      <div className="vb-test-filters">
        <div className="vb-filter-buttons" role="group" aria-label="Filter by skill">
          {[["all", "All skills"], ...skills.map(s => [s.key, s.title])].map(([key,label]) =>
            <button type="button" key={key} aria-label={`Filter by ${label}`} aria-pressed={filter === key} onClick={() => setFilter(key as TestSection | "all")}>{label}</button>)}
        </div>
        <label className="vb-search">
          <Search size={18} aria-hidden="true" />
          <input id="vb-search-tests" type="search" aria-label="Search practice tests" placeholder="Topic or test number" value={search} onChange={e => setSearch(e.target.value)} />
        </label>
      </div>
      <div className="vb-test-list">
        {pagination.visible.map(test => <article className="vb-test-row" key={`${test.skill.key}-${test.id}`}>
          <span className="vb-test-icon" data-skill={test.skill.key}><test.skill.icon size={21} aria-hidden="true" /></span>
          <div className="vb-test-info">
            <h3>{test.title}</h3><span>{test.skill.detail} · {test.skill.time}</span>
          </div>
          {isDone(test.skill.key, test.id) && <span className="vb-completed"><CheckCircle2 size={16} aria-hidden="true" /> Completed</span>}
          <button type="button" className="vb-secondary" aria-label={`Start ${test.title}`} onClick={() => onSelectTest(test.skill.key, test.id)}>Start <ArrowRight size={16} aria-hidden="true" /></button>
        </article>)}
        {!filtered.length && <div className="vb-empty">No tests match your search. <button type="button" className="vb-text-button" onClick={() => {setFilter("all");setSearch("")}}>Clear filters</button></div>}
      </div>
      <CataloguePagination {...pagination} setPage={page => {pagination.setPage(page); jumpTo("vb-test-library");}} />
    </section>

    <section className="vb-section vb-study-resources">
      <div className="vb-section-heading"><div><h2>Study guides and sample questions</h2><p>Work through an example before starting a timed test.</p></div></div>
      <div className="vb-study-resource-grid">
        {[{"path":"/ielts-mock-test","title":"IELTS mock tests","desc":"Plan a four-skill mock and review your results."},{"path":"/ielts-reading-practice-test","title":"Reading practice questions","desc":"Original passages, answers and explanations."},{"path":"/ielts-listening-practice-test","title":"Listening practice questions","desc":"Note completion and spoken sample exercises."},{"path":"/ielts-writing-practice","title":"Writing Task 1 and Task 2","desc":"Model reports, essay examples and planning."},{"path":"/ielts-speaking-practice","title":"Speaking questions and cue cards","desc":"Practice all three speaking parts."},{"path":"/ielts-academic-practice","title":"IELTS preparation guide","desc":"Understand the test and choose your study path."}].map(resource => <a key={resource.path} href={resource.path} className="vb-study-resource"><span><strong>{resource.title}</strong><small>{resource.desc}</small></span><ArrowRight size={17} aria-hidden="true" /></a>)}
      </div>
    </section>

    <section className="vb-help-grid">
      <article><GraduationCap size={25} aria-hidden="true" /><h2>Understand the exam</h2><p>Explore preparation guidance and the four IELTS Academic skills.</p><a className="vb-text-button" href="/ielts-academic-practice">Read the guide <ArrowRight size={16} aria-hidden="true" /></a><a className="vb-text-button" href="/ielts-study-plan">30-day study plan <ArrowRight size={16} aria-hidden="true" /></a><a className="vb-text-button" href="/ielts-vocabulary-practice">Vocabulary exercises <ArrowRight size={16} aria-hidden="true" /></a>{onOpenBlog && <button className="vb-text-button" onClick={onOpenBlog}>Learning guides</button>}</article>
      {onOpenVideos && <article><Youtube size={25} aria-hidden="true" /><h2>Video lessons</h2><p>Browse public IELTS learning videos.</p><button type="button" className="vb-text-button" onClick={onOpenVideos}>Find videos <ArrowRight size={16} aria-hidden="true" /></button></article>}
      {onOpenCertificate && <article><Award size={25} aria-hidden="true" /><h2>My practice report</h2><p>Review your progress and estimated scores saved on this device.</p><button type="button" className="vb-text-button" onClick={onOpenCertificate}>View report <ArrowRight size={16} aria-hidden="true" /></button><a className="vb-text-button" href="/ielts-band-score-calculator">Band score calculator <ArrowRight size={16} aria-hidden="true" /></a>{onOpenVerificationPortal && <button type="button" className="vb-text-button" onClick={onOpenVerificationPortal}>Check a practice record</button>}</article>}
    </section>
    <p className="vb-note">Vocabino provides independent IELTS practice. Scores are learning estimates, not official results.</p>
    {onOpenCreatorProfile && <button type="button" className="vb-text-button" onClick={onOpenCreatorProfile}>About Vocabino's creator, Hamid Ali <ArrowRight size={16} aria-hidden="true" /></button>}
  </div>;
};
