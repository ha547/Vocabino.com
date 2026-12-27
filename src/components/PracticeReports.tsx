import React, { useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, BookOpen, ChartNoAxesCombined, FileText, Headphones, Mic, PenTool, Printer, Search } from "lucide-react";
import type { FullIeltsTest, IeltsCatalogue, TestSection } from "../types/ielts";
import type { ProgressState } from "../utils/storage";
import { CataloguePagination, useCataloguePage } from "./CataloguePagination";
import { VocabinoLogo } from "./LingofiLogo";
import { combinedPracticeBand, fullReport, reportEntry, REPORT_SKILLS, type ReportScope } from "./practiceReportModel";

const SKILLS = {
  listening: { label: "Listening", icon: Headphones },
  reading: { label: "Reading", icon: BookOpen },
  writing: { label: "Writing", icon: PenTool },
  speaking: { label: "Speaking", icon: Mic },
};
const STATUS = { "not-started": "Not started", saved: "Saved activity", "in-progress": "Practice in progress", submitted: "Submitted" };
const formatDate = (value?: string) => {
  if (!value || !Number.isFinite(Date.parse(value))) return "—";
  return new Date(value).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });
};
const words = (text?: string) => text?.trim() ? text.trim().split(/\s+/).length : 0;
type ReportRow = { id: number; title: string; scope: ReportScope; entries: ReturnType<typeof fullReport> };
type Props = {
  database: IeltsCatalogue;
  fullTests: readonly FullIeltsTest[];
  progress: ProgressState;
  initialScope?: ReportScope | null;
  compact?: boolean;
  onSelectTest: (section: TestSection, id: number) => void;
  onSelectFullTest: (test: FullIeltsTest) => void;
  onOpenVerificationPortal?: () => void;
};

export function PracticeReports({ database, fullTests, progress, initialScope, compact, onSelectTest, onSelectFullTest, onOpenVerificationPortal }: Props) {
  const [scope, setScope] = useState<ReportScope | null>(initialScope ?? null);
  const [category, setCategory] = useState<"full" | TestSection>("full");
  const [search, setSearch] = useState("");
  const [savedOnly, setSavedOnly] = useState(false);
  const [learner, setLearner] = useState("");
  const full = scope?.kind === "full" ? fullTests.find(t => t.id === scope.id) : undefined;
  const skillScope = scope?.kind === "skill" ? scope : undefined;
  const skillTest = skillScope ? database[skillScope.section].find(t => t.id === skillScope.id) : undefined;
  const entries = full ? fullReport(progress, full) : skillScope && skillTest ? [reportEntry(progress, skillScope.section, skillScope.id)] : [];
  const overall = full ? combinedPracticeBand(entries) : null;
  const activities = useMemo(() => REPORT_SKILLS.flatMap(section => database[section].map(t => reportEntry(progress, section, t.id))), [database, progress]);
  const saved = activities.filter(e => e.status !== "not-started").length;
  const submitted = activities.filter(e => e.status === "submitted").length;
  const catalogue = useMemo<ReportRow[]>(() => category === "full"
    ? fullTests.map(test => ({ id: test.id, title: test.title, scope: { kind: "full", id: test.id } as ReportScope, entries: fullReport(progress, test) }))
    : database[category].map(test => ({ id: test.id, title: test.title, scope: { kind: "skill", id: test.id, section: category } as ReportScope, entries: [reportEntry(progress, category, test.id)] })),
    [category, database, fullTests, progress]);
  const filtered = catalogue.filter(row => (!savedOnly || row.entries.some(e => e.status !== "not-started")) &&
    (search.trim().match(/^#?\d+$/) ? Number(search.replace("#", "")) === row.id : `${row.id} ${row.title}`.toLowerCase().includes(search.trim().toLowerCase())));
  const page = useCataloguePage<ReportRow>(filtered);
  const open = (next: ReportScope | null) => { setScope(next); window.scrollTo({ top: 0, behavior: "smooth" }); };
  const title = full?.title ?? skillTest?.title;
  return <div className="vb-reports">
    {!scope ? <>
      <section className="vb-report-hero">
        <div><div className="vb-report-kicker"><ChartNoAxesCombined size={18} aria-hidden="true"/> MY PROGRESS</div>
          <h1>Your practice reports</h1><p>Open the report for any full mock or individual skill test. Each report uses only that test's saved activity.</p></div>
        <div className="vb-report-metrics"><div><strong>{saved}</strong><span>Activities with records</span></div><div><strong>{submitted}</strong><span>Submitted activities</span></div><div><strong>{activities.length}</strong><span>Available skill tests</span></div></div>
      </section>
      <section className="vb-report-filter">
        <div className="vb-report-tabs" aria-label="Report type">
          <button aria-pressed={category === "full"} onClick={() => {setCategory("full");page.setPage(1);}}>Full mocks</button>
          {REPORT_SKILLS.map(section => <button key={section} aria-pressed={category === section} onClick={() => {setCategory(section);page.setPage(1);}}>{SKILLS[section].label}</button>)}
        </div>
        <div className="vb-report-search"><label><Search size={18} aria-hidden="true"/><input type="search" aria-label="Find a report" placeholder="Search by test number or topic" value={search} onChange={e => {setSearch(e.target.value);page.setPage(1);}}/></label><label className="vb-report-check"><input type="checkbox" checked={savedOnly} onChange={e => {setSavedOnly(e.target.checked);page.setPage(1);}}/>With saved activity only</label></div>
      </section>
      <div className="vb-report-index"><span>{filtered.length} report{filtered.length !== 1 ? "s" : ""}</span><span>Latest saved attempt per test · this browser</span></div>
      <div className="vb-report-grid">{page.visible.map(row => {
        const recorded = row.entries.filter(e => e.status !== "not-started").length;
        const final = row.entries.filter(e => e.status === "submitted").length;
        return <button key={row.id} className="vb-report-tile" onClick={() => open(row.scope)}>
          <span className="vb-report-tile-top"><span className="vb-report-tile-icon"><FileText size={21} aria-hidden="true"/></span><span className="vb-report-tag">Test {String(row.id).padStart(2,"0")}</span></span>
          <strong>{row.title}</strong>
          <span className="vb-report-tile-meta">{row.scope.kind === "full" ? `${recorded}/4 skills with activity · ${final}/4 submitted` : STATUS[row.entries[0].status]}</span>
          <span className="vb-report-track"><span style={{width: `${recorded / row.entries.length * 100}%`}}/></span>
          <span className="vb-report-tile-action">View report <ArrowRight size={16} aria-hidden="true"/></span>
        </button>;
      })}</div>
      {!filtered.length && <p className="vb-report-empty">No reports match your filters. Try another test number or include all tests.</p>}
      <CataloguePagination {...page}/>
      {onOpenVerificationPortal && <button className="vb-text-button" onClick={onOpenVerificationPortal}>Check a previously issued practice record <ArrowRight size={16}/></button>}
    </> : <>
      {!compact && <button className="vb-text-button vb-report-no-print" onClick={() => open(null)}><ArrowLeft size={17}/> All reports</button>}
      {!title ? <p role="alert" className="vb-report-empty">This test is not available in the published catalogue. No other test has been substituted.</p> :
      <article className="vb-report-paper">
        <header className="vb-report-paper-header">
          <VocabinoLogo size="md"/>
          <span className="vb-report-tag">Independent practice record</span>
        </header>
        <div className="vb-report-title-row"><div><span className="vb-report-kicker">{full ? "FOUR-SKILL MOCK" : SKILLS[skillScope!.section].label.toUpperCase()} · TEST {String(scope.id).padStart(2,"0")}</span>
          <h1>{title}</h1><p>{entries.filter(e => e.status !== "not-started").length} of {entries.length} {entries.length === 1 ? "skill" : "skills"} with saved activity</p>
          {learner.trim() && <p>Learner: {learner.trim()}</p>}</div>
          {full && <div className="vb-report-overall"><span>Combined practice estimate</span><strong>{overall === null ? "—" : overall.toFixed(1)}</strong><small>{overall === null ? "Requires four submitted, scored skills" : "Not an official IELTS score"}</small></div>}
        </div>
        <div className="vb-report-scores">{entries.map(e => {
          const Icon = SKILLS[e.section].icon;
          return <section key={e.section} className="vb-report-score">
            <div className="vb-report-score-top"><span className="vb-report-tile-icon"><Icon size={22}/></span><span className={`vb-report-state vb-report-state-${e.status}`}>{STATUS[e.status]}</span></div>
            <h2>{SKILLS[e.section].label} <small>· Test {e.id}</small></h2>
            <div className="vb-report-band"><strong>{e.band === null ? "—" : e.band.toFixed(1)}</strong><span>{e.band === null ? "No recorded band" : e.status === "submitted" ? "Practice band estimate" : "Saved estimate · not a final result"}</span></div>
            {e.score !== null && <div className="vb-report-raw"><span>Recorded raw score</span><b>{e.score}/40</b><span className="vb-report-track"><span style={{width: `${e.score/40*100}%`}}/></span></div>}
            {e.attempt?.answers && <p>Answers saved: {Object.values(e.attempt.answers).filter(v => typeof v === "string" && v.trim()).length}/40</p>}
            {e.section === "writing" && e.attempt && <p>Task 1: {words(e.attempt.task1Response)} words · Task 2: {words(e.attempt.task2Response)} words</p>}
            <p className="vb-report-date">Last saved: {formatDate(e.attempt?.completedAt)}</p>
            {(e.attempt?.task1Response || e.attempt?.task2Response || e.attempt?.speakingTranscript) && <details><summary>Saved response</summary>{e.attempt.task1Response && <><b>Task 1</b><p>{e.attempt.task1Response}</p></>}{e.attempt.task2Response && <><b>Task 2</b><p>{e.attempt.task2Response}</p></>}{e.attempt.speakingTranscript && <p>{e.attempt.speakingTranscript}</p>}</details>}
            {!compact && <button className="vb-text-button vb-report-no-print" onClick={() => onSelectTest(e.section, e.id)}>{e.attempt ? "Practise again" : "Start practice"} <ArrowRight size={15}/></button>}
          </section>;
        })}</div>
        <div className="vb-report-note"><strong>About this report</strong><p>Scores reflect the latest saved activity for the exact test and skill, including legacy records. A saved estimate is not necessarily a final submission. Writing and Speaking estimates require existing evaluation; unscored work is not assigned a band here. This is not an official IELTS Test Report Form or an examiner-certified result. Records are stored in this browser.</p></div>
        <div className="vb-report-actions vb-report-no-print"><label>Optional display name<input value={learner} maxLength={100} onChange={e => setLearner(e.target.value)} placeholder="Your name (not an ID)"/></label><div><button className="vb-primary" onClick={() => window.print()}><Printer size={18}/> Print / save PDF</button>{full && !compact && <button className="vb-secondary" onClick={() => onSelectFullTest(full)}>Practise mock <ArrowRight size={16}/></button>}</div></div>
      </article>}
    </>}
  </div>;
}
