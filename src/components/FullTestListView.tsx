import React, { useState } from "react";
import { CataloguePagination, useCataloguePage } from "./CataloguePagination";
import { fullIeltsTests } from "../data/fullTestsData";
import { FullIeltsTest } from "../types/ielts";
import { ProgressState } from "../utils/storage";
import { ArrowRight, ChartNoAxesColumn, CheckCircle2, Clock, BookOpen, Headphones, PenLine, Mic, Search, Layers } from "lucide-react";

interface FullTestListViewProps {
  progress: ProgressState;
  onSelectFullTest: (test: FullIeltsTest) => void;
  onOpenCertificate: () => void;
  onOpenReport: (id: number) => void;
}

export const FullTestListView: React.FC<FullTestListViewProps> = ({
  progress,
  onSelectFullTest,
  onOpenCertificate,
  onOpenReport,
}) => {
  const [search, setSearch] = useState("");
  const query = search.trim().toLowerCase();
  const filtered = fullIeltsTests.filter(test => /^\d+$/.test(query) ? test.id === Number(query) : test.title.toLowerCase().includes(query));
  const pagination = useCataloguePage(filtered);
  return (
    <div className="vb-catalogue vb-mocks">
      <section className="vb-catalogue-hero">
        <div>
          <div className="vb-catalogue-meta"><Layers size={16} />IELTS Academic · {fullIeltsTests.length} mock tests</div>
          <h1>Full mock tests</h1>
          <p>Practise all four skills in order, then review your answers and download a practice report. Scores are estimates for study purposes.</p>
        </div>
      </section>
      <div className="vb-test-filters">
        <button className="vb-text-button" onClick={onOpenCertificate}><ChartNoAxesColumn size={18} /> Browse practice reports</button>
        <label className="vb-search">
          <Search size={18} />
          <input type="search" value={search} aria-label="Search full mocks" onChange={event => { setSearch(event.target.value); pagination.setPage(1); }} placeholder="Search by test number" />
        </label>
      </div>
      <div className="vb-catalogue-grid">
        {pagination.visible.map(test => {
          const skills = [
            {name:"Listening", section:"listening", icon:Headphones, detail:"40 questions", id:test.listeningId},
            {name:"Reading", section:"reading", icon:BookOpen, detail:"40 questions", id:test.readingId},
            {name:"Writing", section:"writing", icon:PenLine, detail:"2 tasks", id:test.writingId},
            {name:"Speaking", section:"speaking", icon:Mic, detail:"3 parts", id:test.speakingId},
          ].map(skill => ({...skill, saved: Boolean(progress.attempts[`${skill.section}-${skill.id}`] || progress.attempts[`${skill.section}_${skill.id}`])}));
          const saved = skills.filter(skill => skill.saved).length;
          return (
            <article key={test.id} className="vb-catalogue-card">
              <div className="vb-card-label"><span>{test.difficulty}</span><span><Clock size={14} />{test.estimatedTime}</span></div>
              <h3>{test.title}</h3>
              <div className="vb-mock-parts">
                {skills.map(({section,icon:Icon,name,detail,saved}) => <div key={section} data-skill={section}>
                  <Icon size={18} /><span>{name}<small>{detail}</small></span>
                  {saved && <CheckCircle2 size={15} aria-label="Saved" />}
                </div>)}
              </div>
              <p>{saved} of 4 skills with saved activity</p>
              <div className="vb-card-actions">
                <button className="vb-text-button" onClick={() => onOpenReport(test.id)}><ChartNoAxesColumn size={16} />View test report</button>
                <button className="vb-primary" onClick={() => onSelectFullTest(test)}>
                  {saved === 4 ? "Retake Full Examination" : "Start Full Examination"} <ArrowRight size={16} />
                </button>
              </div>
            </article>
          );
        })}
      </div>
      {!filtered.length && <p className="vb-empty">No matching full mock tests. <button className="vb-text-button" onClick={() => setSearch("")}>Clear search</button></p>}
      <CataloguePagination {...pagination} setPage={page => { pagination.setPage(page); window.scrollTo({top:0}); }} />
    </div>
  );
};
