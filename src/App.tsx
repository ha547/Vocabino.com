import React, { useState, useEffect } from "react";
import "./practice-workspace.css";
import { TestSection, IeltsMock, FullIeltsTest } from "./types/ielts";
import { ieltsDatabase, loadIeltsMock, singleMockDatabase } from "./data/ieltsData";
import { loadProgress, resetSectionProgress, ProgressState } from "./utils/storage";
import { Header, NavTab } from "./components/Header";
import { Dashboard } from "./components/Dashboard";
import { OfflineDownloadButton } from "./components/OfflineDownloadButton";
const SectionListView = React.lazy(() => import("./components/SectionListView").then(m => ({ default: m.SectionListView })));
const ReadingRunner = React.lazy(() => import("./components/ReadingRunner").then(m => ({ default: m.ReadingRunner })));
const ListeningRunner = React.lazy(() => import("./components/ListeningRunner").then(m => ({ default: m.ListeningRunner })));
const WritingRunner = React.lazy(() => import("./components/WritingRunner").then(m => ({ default: m.WritingRunner })));
const SpeakingRunner = React.lazy(() => import("./components/SpeakingRunner").then(m => ({ default: m.SpeakingRunner })));
const FormatGuide = React.lazy(() => import("./components/FormatGuide").then(m => ({ default: m.FormatGuide })));
const PracticeReports = React.lazy(() => import("./components/PracticeReports").then(m => ({ default: m.PracticeReports })));
import type { ReportScope } from "./components/practiceReportModel";
const FullTestListView = React.lazy(() => import("./components/FullTestListView").then(m => ({ default: m.FullTestListView })));
const FullTestRunner = React.lazy(() => import("./components/FullTestRunner").then(m => ({ default: m.FullTestRunner })));
const CertificateVerificationPortal = React.lazy(() => import("./components/CertificateVerificationPortal").then(m => ({ default: m.CertificateVerificationPortal })));
const IeltsVideoHub = React.lazy(() => import("./components/IeltsVideoHub").then(m => ({ default: m.IeltsVideoHub })));
const CreatorProfileView = React.lazy(() => import("./components/CreatorProfileView").then(m => ({ default: m.CreatorProfileView })));
const PromotionsView = React.lazy(() => import("./components/PromotionsView").then(m => ({ default: m.PromotionsView })));


import { fullIeltsTests } from "./data/fullTestsData";

export default function App() {
  const [reportVersion, setReportVersion] = useState(0);
  const [reportScope, setReportScope] = useState<ReportScope | null>(null);
  const [currentTab, setCurrentTab] = useState<NavTab>(() => {
    const target = new URLSearchParams(window.location.search).get("practice");
    return target === "fulltests" || target === "reading" || target === "listening" || target === "writing" || target === "speaking" ? target : "dashboard";
  });
  const [activeTest, setActiveTest] = useState<{ section: TestSection; id: number } | null>(null);
  const [activeFullTest, setActiveFullTest] = useState<FullIeltsTest | null>(null);
  const [loaded, setLoaded] = useState<{ id: number; mock?: IeltsMock; error?: string } | null>(null);
  const [retry, setRetry] = useState(0);
  const selectedMockId = activeFullTest?.id ?? activeTest?.id ?? null;
  const selectedMock = loaded?.id === selectedMockId ? loaded.mock : undefined;
  const loadError = loaded?.id === selectedMockId ? loaded.error : undefined;

  useEffect(() => {
    if (selectedMockId === null) { setLoaded(null); return; }
    let cancelled = false;
    setLoaded(null);
    loadIeltsMock(selectedMockId).then(
      mock => { if (!cancelled) setLoaded({ id: selectedMockId, mock }); },
      () => { if (!cancelled) setLoaded({ id: selectedMockId, error: "This test could not be loaded. Check your connection or saved offline library and retry." }); }
    );
    return () => { cancelled = true; };
  }, [selectedMockId, retry]);

  const [verificationTrfCode, setVerificationTrfCode] = useState<string>("");
  const [progress, setProgress] = useState<ProgressState>({ completed: {}, attempts: {} });

  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(error => {
        console.warn("Vocabino offline support could not be registered:", error);
      });
    }
  }, []);

  useEffect(() => {
    setProgress(loadProgress());
  }, []);
  const handleRefreshProgress = () => {
    setProgress(loadProgress());
  };

  const handleSelectTest = (section: TestSection, id: number) => {
    setActiveFullTest(null);
    setActiveTest({ section, id });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSelectFullTest = (fullTest: FullIeltsTest) => {
    setActiveTest(null);
    setActiveFullTest(fullTest);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBackToCatalog = () => {
    setActiveTest(null);
    setActiveFullTest(null);
    handleRefreshProgress();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openReport = (scope: ReportScope | null = null) => {
    handleRefreshProgress();
    setReportScope(scope);
    setReportVersion(v => v + 1);
    setActiveTest(null);
    setActiveFullTest(null);
    setCurrentTab("certificate");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const handleOpenCertificate = () => openReport();
  const handleTestCompleteAndRedirectToTRF = () => {
    openReport(activeFullTest ? { kind: "full", id: activeFullTest.id }
      : activeTest ? { kind: "skill", section: activeTest.section, id: activeTest.id } : null);
  };

  const handleOpenVerificationPortal = (trfCode?: string | unknown) => {
    setActiveTest(null);
    setActiveFullTest(null);
    if (typeof trfCode === "string" && trfCode.trim()) {
      setVerificationTrfCode(trfCode.trim());
    } else {
      setVerificationTrfCode("");
    }
    setCurrentTab("verify");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleResetAllProgress = () => {
    if (window.confirm("Are you sure you want to reset all your completed test history and scores?")) {
      localStorage.removeItem("ielts_mastery_progress_v2");
      setProgress({ completed: {}, attempts: {} });
    }
  };

  const handleNavigateFromContent = (section: TestSection | "fulltests", testId: number) => {
    if (section === "fulltests") {
      const ft = fullIeltsTests.find(t => t.id === testId);
      if (ft) handleSelectFullTest(ft);
    } else {
      handleSelectTest(section, testId);
    }
  };

  const totalPracticeActivities = ieltsDatabase.reading.length + ieltsDatabase.listening.length + ieltsDatabase.writing.length + ieltsDatabase.speaking.length;
  const completedCount = (["listening", "reading", "writing", "speaking"] as const).reduce(
    (total, skill) => total + ieltsDatabase[skill].filter(test => progress.completed[`${skill}-${test.id}`] || progress.completed[`${skill}_${test.id}`]).length, 0
  );
  const examMode = Boolean(activeTest || activeFullTest);

  const canGoBack = Boolean(activeTest || activeFullTest || currentTab !== "dashboard");
  const handleUniversalBack = () => {
    if (activeTest || activeFullTest) {
      handleBackToCatalog();
    } else {
      setCurrentTab("dashboard");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // Keyboard shortcut: Press Escape to trigger Universal Back on PC
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInput = target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable);
      if (e.key === "Escape" && canGoBack && !isInput) {
        handleUniversalBack();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [canGoBack, activeTest, activeFullTest, currentTab]);

  return (
    <div className={`vb-app min-h-screen flex flex-col ${examMode ? "vb-exam" : ""}`}>
      {/* Top Navigation */}
      <Header
        currentTab={activeFullTest ? "fulltests" : activeTest ? activeTest.section : currentTab}
        onSelectTab={tab => {
          setActiveTest(null);
          setActiveFullTest(null);
          if (tab === "certificate") { openReport(); return; }
          setCurrentTab(tab);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        completedCount={completedCount}
        totalTests={totalPracticeActivities}
        onResetProgress={handleResetAllProgress}
        examMode={examMode}
        canGoBack={canGoBack}
        onBack={handleUniversalBack}
      />

      {/* Main Content Area */}
      <main id="practice-main" tabIndex={-1} className="vb-main flex-1">
        <React.Suspense fallback={
          <div role="status" aria-live="polite" className="flex min-h-[30vh] items-center justify-center text-sm font-medium text-slate-500">
            Loading practice module…
          </div>
        }>
        {selectedMockId !== null && !selectedMock ? (
          <div role={loadError ? "alert" : "status"} className="mx-auto max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 text-center text-slate-700">
            <p className="font-bold">{loadError || `Loading practice test ${selectedMockId}…`}</p>
            {loadError && <div className="mt-4 flex flex-wrap justify-center gap-3">
              <button type="button" onClick={() => { setLoaded(null); setRetry(n => n + 1); }} className="rounded-lg bg-blue-900 px-4 py-2 text-sm font-bold text-white">Retry</button>
              <button type="button" onClick={handleBackToCatalog} className="rounded-lg border px-4 py-2 text-sm font-bold">Back to catalogue</button>
            </div>}
          </div>
        ) : activeFullTest && selectedMock ? (
          // Full IELTS Simulation Runner (All 4 skills + certification)
          <FullTestRunner
            test={activeFullTest}
            database={singleMockDatabase(selectedMock)}
            progress={progress}
            onBack={handleBackToCatalog}
            onComplete={handleRefreshProgress}
            onOpenCertificate={handleTestCompleteAndRedirectToTRF}
            onOpenVerificationPortal={handleOpenVerificationPortal}
          />
        ) : activeTest && selectedMock ? (
          // Single Section Runner View
          <div>
            {activeTest.section === "reading" && (
              <ReadingRunner
                test={selectedMock.reading}
                onBack={handleBackToCatalog}
                onComplete={handleTestCompleteAndRedirectToTRF}
              />
            )}

            {activeTest.section === "listening" && (
              <ListeningRunner
                test={selectedMock.listening}
                onBack={handleBackToCatalog}
                onComplete={handleTestCompleteAndRedirectToTRF}
              />
            )}

            {activeTest.section === "writing" && (
              <WritingRunner
                test={selectedMock.writing}
                onBack={handleBackToCatalog}
                onComplete={handleTestCompleteAndRedirectToTRF}
              />
            )}

            {activeTest.section === "speaking" && (
              <SpeakingRunner
                test={selectedMock.speaking}
                onBack={handleBackToCatalog}
                onComplete={handleTestCompleteAndRedirectToTRF}
                onOpenCertificate={handleTestCompleteAndRedirectToTRF}
              />
            )}
          </div>
        ) : (
          // Tabbed Views
          <div>
            {currentTab === "dashboard" && (
              <Dashboard
                database={ieltsDatabase}
                progress={progress}
                onSelectTest={handleSelectTest}
                onSelectSection={sec => {
                  setCurrentTab(sec);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                onOpenCertificate={handleOpenCertificate}
                onSelectFullTests={() => {
                  setCurrentTab("fulltests");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                onOpenVerificationPortal={handleOpenVerificationPortal}
                    onOpenVideos={() => {
                  setCurrentTab("videos");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                onOpenCreatorProfile={() => {
                  setCurrentTab("creator");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
              />
            )}

            {currentTab === "creator" && (
              <CreatorProfileView
                practiceCounts={{
                  reading: ieltsDatabase.reading.length,
                  listening: ieltsDatabase.listening.length,
                  writing: ieltsDatabase.writing.length,
                  speaking: ieltsDatabase.speaking.length,
                }}
                totalPracticeActivities={totalPracticeActivities}
                fullSimulationCount={fullIeltsTests.length}
                onBack={() => {
                  setCurrentTab("dashboard");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                onNavigateToTest={tab => {
                  setCurrentTab(tab as NavTab);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
              />
            )}

            {currentTab === "videos" && (
              <IeltsVideoHub onNavigateToTest={handleNavigateFromContent} />
            )}

            {currentTab === "promotions" && <PromotionsView />}

            {currentTab === "fulltests" && (
              <FullTestListView
                progress={progress}
                onSelectFullTest={handleSelectFullTest}
                onOpenCertificate={handleOpenCertificate}
                onOpenReport={id => openReport({kind: "full", id})}
              />
            )}

            {(currentTab === "reading" ||
              currentTab === "listening" ||
              currentTab === "writing" ||
              currentTab === "speaking") && (
              <SectionListView
                section={currentTab}
                database={ieltsDatabase}
                progress={progress}
                onSelectTest={handleSelectTest}
                onOpenReport={(section, id) => openReport({kind: "skill", section, id})}
              />
            )}

            {currentTab === "guide" && <FormatGuide />}

            {currentTab === "certificate" && (
              <PracticeReports
                key={reportVersion}
                database={ieltsDatabase}
                fullTests={fullIeltsTests}
                progress={progress}
                initialScope={reportScope}
                onSelectTest={handleSelectTest}
                onSelectFullTest={handleSelectFullTest}
                onOpenVerificationPortal={() => handleOpenVerificationPortal()}
              />
            )}

            {currentTab === "verify" && (
              <CertificateVerificationPortal
                initialTrfCode={verificationTrfCode}
                onBackToApp={() => {
                  setCurrentTab("dashboard");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                onViewCertificate={handleOpenCertificate}
              />
            )}
          </div>
        )}
        </React.Suspense>
        {!examMode && <div className="vb-offline"><OfflineDownloadButton /></div>}
      </main>

      {/* Footer */}
      {!examMode && <footer className="vb-footer border-t text-center text-xs">
        <div className="mx-auto max-w-7xl px-4 space-y-4">
          <div className="vb-footer-links flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-bold">
            <button onClick={() => { setCurrentTab("dashboard"); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="cursor-pointer">Overview</button>
            <button onClick={() => { setCurrentTab("fulltests"); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="cursor-pointer">Full Mock Practice</button>
            <button onClick={() => { setCurrentTab("reading"); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="cursor-pointer">Reading Practice</button>
            <button onClick={() => { setCurrentTab("listening"); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="cursor-pointer">Listening Practice</button>
            <button onClick={() => { setCurrentTab("writing"); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="cursor-pointer">Writing Practice</button>
            <button onClick={() => { setCurrentTab("speaking"); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="cursor-pointer">Speaking Practice</button>
            <button onClick={() => { setCurrentTab("videos"); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="text-red-800 cursor-pointer">IELTS Video Search</button>
            <button onClick={() => { setCurrentTab("promotions"); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="text-amber-800 cursor-pointer">Promotions</button>
            <button onClick={handleOpenCertificate} className="cursor-pointer">Practice Report</button>
            <button onClick={() => { setCurrentTab("verify"); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="text-emerald-900 cursor-pointer">Practice Record Check</button>
            <button onClick={() => { setCurrentTab("creator"); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="text-amber-900 font-extrabold cursor-pointer">About Creator: Hamid Ali</button>
            <button onClick={() => { setCurrentTab("guide"); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="cursor-pointer">Exam Format Guide</button>
            <a href="/ielts-mock-test">IELTS mock tests</a>
            <a href="/ielts-reading-practice-test">IELTS Reading practice tests</a>
            <a href="/ielts-listening-practice-test">IELTS Listening practice tests</a>
            <a href="/ielts-writing-practice">IELTS Writing Task 1 and Task 2 practice</a>
            <a href="/ielts-speaking-practice">IELTS Speaking practice questions</a>
            <a href="/ielts-band-score-calculator">IELTS band score calculator</a>
            <a href="/ielts-study-plan">30-day IELTS study plan</a>
            <a href="/ielts-vocabulary-practice">IELTS vocabulary practice</a>
            <a href="/ielts-writing-task-1-sample">IELTS Writing Task 1 sample answer</a>
            <a href="/ielts-academic-practice">IELTS Practice Guide</a>
            <a href="/about">About</a>
            <a href="/privacy-policy">Privacy</a>
            <a href="/terms">Terms</a>
            <a href="/editorial-policy">Editorial Policy</a>
            <a href="/contact">Contact</a>
            <a href="/ielts-academic-reading-guide">Reading Guide</a>
            <a href="/ielts-academic-listening-guide">Listening Guide</a>
            <a href="/ielts-academic-writing-guide">Writing Guide</a>
            <a href="/ielts-speaking-guide">Speaking Guide</a>
          </div>

          <div className="vb-footer-meta flex flex-col items-center gap-2 pt-4">
            <div className="flex flex-col sm:flex-row items-center gap-2">
              <span className="font-bold text-slate-800">
                Vocabino • Independent IELTS Academic Practice Platform
              </span>
              <span className="hidden sm:inline text-slate-300">•</span>
              <button
                onClick={() => { setCurrentTab("creator"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                className="font-bold transition cursor-pointer"
                title="View full biography and works of Hamid Ali"
              >
                Created & Owned by Hamid Ali (IIUI)
              </button>
            </div>
            <span>{totalPracticeActivities} Published Practice Activities • {fullIeltsTests.length} Four-Skill Simulations • 8 Original Learning Guides • Video Search</span>
          </div>
        </div>
      </footer>}
    </div>
  );
}
