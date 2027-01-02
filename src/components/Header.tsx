import React, { useEffect, useRef, useState } from "react";
import { ArrowLeft, ChartNoAxesColumn, LibraryBig, Award, BookOpen, ChevronDown, FileCheck, GraduationCap, Headphones, LayoutDashboard, Layers, Megaphone, Mic, PenLine, RotateCcw, User, Youtube } from "lucide-react";
import { TestSection } from "../types/ielts";
import { fullIeltsTests } from "../data/fullTestsData";
import { stopAllActiveMedia } from "../utils/audioControl";
import { VocabinoLogo } from "./LingofiLogo";
import { VocabinoMascots, VocabinoMascotsControl } from "./VocabinoMascots";

export type NavTab = "dashboard" | TestSection | "guide" | "certificate" | "fulltests" | "verify" | "videos" | "creator" | "promotions";

interface HeaderProps {
  currentTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  completedCount: number;
  totalTests: number;
  onResetProgress: () => void;
  onBack?: () => void;
  canGoBack?: boolean;
  examMode?: boolean;
}

const primary = [
  { tab: "dashboard", label: "Overview", icon: LayoutDashboard },
  { tab: "fulltests", label: "Mock tests", icon: Layers },
  { tab: "listening", label: "Listening", icon: Headphones },
  { tab: "reading", label: "Reading", icon: BookOpen },
  { tab: "writing", label: "Writing", icon: PenLine },
  { tab: "speaking", label: "Speaking", icon: Mic },
] as const;
const resources = [
  { tab: "guide", label: "Exam format guide", icon: GraduationCap },
  { tab: "certificate", label: "My practice report", icon: Award },
  { tab: "verify", label: "Check a practice record", icon: FileCheck },
  { tab: "videos", label: "Video lessons", icon: Youtube },
  { tab: "promotions", label: "Promotions", icon: Megaphone },
  { tab: "creator", label: "About Hamid Ali", icon: User },
] as const;

export const Header: React.FC<HeaderProps> = ({ currentTab, onSelectTab, completedCount, totalTests, onResetProgress, onBack, canGoBack, examMode }) => {
  const [open, setOpen] = useState(false);
  const [mascotsPaused, setMascotsPaused] = useState(false);
  const dropdown = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const navigate = (tab: NavTab) => {
    stopAllActiveMedia();
    setOpen(false);
    onSelectTab(tab);
  };
  const back = () => {
    stopAllActiveMedia();
    setOpen(false);
    onBack?.();
  };
  useEffect(() => {
    if (!open) return;
    const outside = (event: PointerEvent) => {
      if (event.target instanceof Node && !dropdown.current?.contains(event.target)) setOpen(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        setOpen(false);
        trigger.current?.focus();
      }
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape, true);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape, true);
    };
  }, [open]);
  useEffect(() => setOpen(false), [currentTab, examMode]);

  return (
    <header className={`vb-header ${examMode ? "vb-header-exam" : ""}`} data-brand-motion={mascotsPaused ? "paused" : "playing"}>
      <a href="#practice-main" className="vb-skip">Skip to practice content</a>
      <div className="vb-header-top">
        {examMode ? <>
          <div className="vb-brand"><VocabinoLogo size="sm" variant="icon" />Vocabino</div>
          <button type="button" onClick={back} className="vb-secondary vb-leave"><ArrowLeft size={17} /> Exit practice</button>
        </> : <>
          <button type="button" className="vb-brand" onClick={() => navigate("dashboard")} aria-label="Vocabino home">
            <VocabinoLogo size="sm" variant="icon" />Vocabino
          </button>
          <div className="vb-header-actions">
            <div ref={dropdown} className="vb-resources" onBlur={event => {
              if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
            }}>
              <button ref={trigger} type="button" aria-label="Resources" title="Resources" onClick={() => setOpen(value => !value)}
                className="vb-resource-trigger" aria-expanded={open} aria-controls={open ? "vb-resource-links" : undefined}>
                <LibraryBig size={18} /><span>Resources</span><ChevronDown size={15} />
              </button>
              {open && <div id="vb-resource-links" className="vb-dropdown">
                {resources.map(({ tab, label, icon: Icon }) => <button key={tab} type="button" onClick={() => navigate(tab)} aria-current={currentTab === tab ? "page" : undefined}><Icon size={18} aria-hidden="true" />{label}</button>)}
                {completedCount > 0 && <button type="button" onClick={() => { setOpen(false); onResetProgress(); }}><RotateCcw size={18} aria-hidden="true" /> Reset progress</button>}
              </div>}
            </div>
            <button type="button" className="vb-report-link" aria-label="My progress" title="My progress" aria-current={currentTab === "certificate" ? "page" : undefined} onClick={() => navigate("certificate")}>
              <ChartNoAxesColumn size={19} strokeWidth={2.6} /><span>My progress</span>
            </button>
            <VocabinoMascotsControl paused={mascotsPaused} onToggle={() => setMascotsPaused(value => !value)} />
          </div>
        </>}
      </div>
      {!examMode && <VocabinoMascots paused={mascotsPaused} />}
      {!examMode && <div className="vb-nav-wrap">
        <nav className="vb-nav" aria-label="Practice navigation">
          {primary.map(({ tab, label, icon: Icon }) => <button key={tab} type="button" onClick={() => navigate(tab)} aria-label={label} aria-current={currentTab === tab ? "page" : undefined}>
            <Icon size={18} aria-hidden="true" /><span>{label}</span>
            {tab === "fulltests" && <span className="vb-nav-count">{fullIeltsTests.length}</span>}
          </button>)}
        </nav>
        <div className="vb-header-progress" aria-label="Your learning progress">
          <span>{completedCount} / {totalTests} completed</span>
          <progress aria-label="Completed practice activities" value={completedCount} max={totalTests || 1} />
        </div>
      </div>}
      {!examMode && canGoBack && <div className="vb-back-wrap"><button type="button" onClick={back}><ArrowLeft size={16} aria-hidden="true" /> Back to overview</button></div>}
    </header>
  );
};
