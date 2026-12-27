import React, { useEffect, useState } from "react";
import { ArrowRight, Award, BookOpen, CheckCircle2, Clock, GraduationCap, Headphones, Layers, Mic, PenTool, Search, Youtube } from "lucide-react";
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
  { key: "listening", title: "Listening", icon: Headphones, time: "30 min", detail: "4 parts · 40 questions", description: "Listen for detail, meaning and ideas." },
  { key: "reading", title: "Academic Reading", icon: BookOpen, time: "60 min", detail: "3 passages · 40 questions", description: "Practise identifying information and arguments." },
  { key: "writing", title: "Academic Writing", icon: PenTool, time: "60 min", detail: "Tasks 1 & 2", description: "Describe visual data and develop an essay." },
  { key: "speaking", title: "Speaking", icon: Mic, time: "11–14 min", detail: "3 parts", description: "Build fluency with interview and discussion prompts." },
] as const;

export const Dashboard: React.FC<DashboardProps> = ({ database, progress, onSelectTest, onSelectSection, onOpenCertificate, onSelectFullTests, onOpenVerificationPortal, onOpenBlog, onOpenVideos, onOpenCreatorProfile }) => {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<TestSection | "all">("all");
  const isDone = (section: TestSection, id: number) => Boolean(progress.completed[`${section}-${id}`] || progress.completed[`${section}_${id}`]);
  const items = skills.flatMap(skill => database[skill.key].map(test => ({ ...test, skill })));
  const completed = items.filter(test => isDone(test.skill.key, test.id)).length;
  const total = items.length;
  const percent = total ? Math.round(completed / total * 100) : 0;
  const filtered = items.filter(test => (filter === "all" || filter === test.skill.key) && `${test.id} ${test.title}`.toLowerCase().includes(search.trim().toLowerCase()));
  const pagination = useCataloguePage(filtered);
  useEffect(() => pagination.setPage(1), [filter, search]);
  const browseSkills = () => document.getElementById("vb-skill-practice")?.scrollIntoView({ behavior: "smooth", block: "start" });

  return <div className="vb-dashboard">
    <section className="vb-hero">
      <div className="vb-hero-content">
        <p className="vb-eyebrow">IELTS Academic preparation</p>
        <h1>IELTS Academic practice.<br /><span>Arrive confident.</span></h1>
        <p className="vb-hero-copy">Prepare at your own pace with timed four-skill mock exams, detailed practice activities and your personal learning record.</p>
        <div className="vb-hero-actions">
          {onSelectFullTests && <button type="button" className="vb-primary" onClick={onSelectFullTests}>Explore {fullIeltsTests.length} full mock tests <ArrowRight size={20} aria-hidden="true" /></button>}
          <button type="button" className="vb-secondary" onClick={browseSkills}>Practise by skill</button>
        </div>
        <p className="vb-hero-note">Independent IELTS-style practice. Scores are learning estimates, not official results.</p>
      </div>
      <div className="vb-hero-visual">
        <img src="/campus-community.webp" alt="Smiling students sharing a moment on a British-style university campus" width="1200" height="800" fetchPriority="high" />
        <div className="vb-hero-card"><span className="vb-hero-check"><Layers size={22} aria-hidden="true" /></span><div><strong>{fullIeltsTests.length} full mocks</strong><small>Listening · Reading · Writing · Speaking</small></div></div>
      </div>
    </section>

    <section className="vb-progress-strip" aria-label="Your learning progress">
      <div><span className="vb-stat-label">Your practice progress</span><strong>{completed}<span> / {total} activities</span></strong></div>
      <div className="vb-progress-track" role="progressbar" aria-label="Completed practice activities" aria-valuemin={0} aria-valuemax={100} aria-valuenow={percent}><div style={{ width: `${percent}%` }} /></div>
      <strong className="vb-progress-percent">{percent}%</strong>
      {onOpenCertificate && <button type="button" className="vb-text-button" onClick={onOpenCertificate}>View report <ArrowRight size={16} aria-hidden="true" /></button>}
    </section>

    <section id="vb-skill-practice" className="vb-section">
      <div className="vb-section-heading"><div><h2>Choose a skill</h2><p>Build confidence one section at a time.</p></div></div>
      <div className="vb-skill-grid">
        {skills.map(({ key, title, icon: Icon, time, detail, description }) => {
          const count = database[key].length;
          const done = database[key].filter(test => isDone(key, test.id)).length;
          return <button type="button" className="vb-skill-card" data-skill={key} key={key} onClick={() => onSelectSection(key)} aria-label={`Open ${title}, ${count} practice activities`}>
            <div className="vb-skill-top"><span className="vb-skill-icon"><Icon size={25} aria-hidden="true" /></span><span className="vb-skill-time"><Clock size={15} aria-hidden="true" /> {time}</span></div>
            <h3>{title}</h3><p className="vb-skill-detail">{detail}</p><p>{description}</p>
            <div className="vb-skill-progress"><span>{done} of {count} completed</span><span>{count ? Math.round(done / count * 100) : 0}%</span></div>
            <div className="vb-skill-track"><div style={{ width: `${count ? done / count * 100 : 0}%` }} /></div>
            <span className="vb-skill-action">View practice tests <ArrowRight size={17} aria-hidden="true" /></span>
          </button>;
        })}
      </div>
    </section>

    <section className="vb-section vb-study-resources">
      <div className="vb-section-heading"><div><h2>IELTS practice guides and sample questions</h2><p>Work through an example before starting a timed test.</p></div></div>
      <div className="vb-study-resource-grid">
        {[{"path":"/ielts-mock-test","title":"IELTS mock tests","desc":"Plan a four-skill mock and review your results."},{"path":"/ielts-reading-practice-test","title":"Reading practice questions","desc":"Original passages, answers and explanations."},{"path":"/ielts-listening-practice-test","title":"Listening practice questions","desc":"Note completion and spoken sample exercises."},{"path":"/ielts-writing-practice","title":"Writing Task 1 and Task 2","desc":"Model reports, essay examples and planning."},{"path":"/ielts-speaking-practice","title":"Speaking questions and cue cards","desc":"Practice all three speaking parts."},{"path":"/ielts-academic-practice","title":"IELTS preparation guide","desc":"Understand the test and choose your study path."}].map(resource => <a key={resource.path} href={resource.path} className="vb-study-resource"><span><strong>{resource.title}</strong><small>{resource.desc}</small></span><ArrowRight size={17} aria-hidden="true" /></a>)}
      </div>
    </section>

    <section className="vb-section">
      <div className="vb-section-heading"><div><h2>Find a practice test</h2><p>Search all {total} published activities by topic or test number.</p></div></div>
      <div className="vb-test-filters"><div className="vb-filter-buttons" aria-label="Filter by skill">{[["all", "All skills"], ...skills.map(s => [s.key, s.title])].map(([key,label]) => <button type="button" key={key} aria-pressed={filter === key} onClick={() => setFilter(key as TestSection | "all")}>{label}</button>)}</div>
      <label className="vb-search"><Search size={19} aria-hidden="true" /><input type="search" aria-label="Search practice tests" placeholder="Topic or test number" value={search} onChange={e => setSearch(e.target.value)} /></label></div>
      <div className="vb-test-list">
        {pagination.visible.map(test => <article className="vb-test-row" key={`${test.skill.key}-${test.id}`}>
          <span className="vb-test-icon vb-skill-icon" data-skill={test.skill.key}><test.skill.icon size={21} aria-hidden="true" /></span>
          <div className="vb-test-info"><p>{test.skill.title} · Test {test.id}</p><h3>{test.title}</h3><span>{test.skill.detail} · {test.skill.time}</span></div>
          {isDone(test.skill.key, test.id) && <span className="vb-completed"><CheckCircle2 size={16} aria-hidden="true" /> Completed</span>}
          <button type="button" className="vb-secondary" aria-label={`Start ${test.title}`} onClick={() => onSelectTest(test.skill.key, test.id)}>Start <ArrowRight size={16} aria-hidden="true" /></button>
        </article>)}
        {!filtered.length && <div className="vb-empty">No tests match your search. Try a different topic or test number.</div>}
      </div>
      <CataloguePagination {...pagination} />
    </section>

    <section className="vb-help-grid">
      <article><GraduationCap size={25} aria-hidden="true" /><h2>Understand the exam</h2><p>Explore preparation guidance and the four IELTS Academic skills.</p><a className="vb-text-button" href="/ielts-academic-practice">Read the guide <ArrowRight size={16} aria-hidden="true" /></a><a className="vb-text-button" href="/ielts-study-plan">30-day study plan <ArrowRight size={16} aria-hidden="true" /></a><a className="vb-text-button" href="/ielts-vocabulary-practice">Vocabulary exercises <ArrowRight size={16} aria-hidden="true" /></a>{onOpenBlog && <button className="vb-text-button" onClick={onOpenBlog}>Learning guides</button>}</article>
      {onOpenVideos && <article><Youtube size={25} aria-hidden="true" /><h2>Video lessons</h2><p>Browse public IELTS learning videos.</p><button type="button" className="vb-text-button" onClick={onOpenVideos}>Find videos <ArrowRight size={16} aria-hidden="true" /></button></article>}
      {onOpenCertificate && <article><Award size={25} aria-hidden="true" /><h2>My practice report</h2><p>Review your progress and estimated scores saved on this device.</p><button type="button" className="vb-text-button" onClick={onOpenCertificate}>View report <ArrowRight size={16} aria-hidden="true" /></button><a className="vb-text-button" href="/ielts-band-score-calculator">Band score calculator <ArrowRight size={16} aria-hidden="true" /></a>{onOpenVerificationPortal && <button type="button" className="vb-text-button" onClick={onOpenVerificationPortal}>Check a practice record</button>}</article>}
    </section>
    {onOpenCreatorProfile && <button type="button" className="vb-text-button" onClick={onOpenCreatorProfile}>About Vocabino's creator, Hamid Ali <ArrowRight size={16} aria-hidden="true" /></button>}
  </div>;
};
