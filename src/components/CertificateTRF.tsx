import React from "react";
import { ProgressState } from "../utils/storage";
import { UserTestAttempt, TestSection } from "../types/ielts";

interface CertificateTRFProps {
  progress: ProgressState;
  onClose?: () => void;
  onOpenVerificationPortal?: (reference?: string) => void;
  onNavigateToTest?: (tab: TestSection | "fulltests") => void;
}

const sections: { id: TestSection; label: string }[] = [
  { id: "listening", label: "Listening" },
  { id: "reading", label: "Reading" },
  { id: "writing", label: "Writing" },
  { id: "speaking", label: "Speaking" },
];

export const CertificateTRF: React.FC<CertificateTRFProps> = ({ progress, onClose, onNavigateToTest }) => {
  const attempts = Object.values(progress?.attempts || {}) as UserTestAttempt[];
  const results = sections.map(section => {
    const matches = attempts.filter(item => item?.section === section.id && item.band !== undefined);
    const best = [...matches].sort((a, b) => {
      const scoreA = Number.parseFloat(a.band || "0") || 0;
      const scoreB = Number.parseFloat(b.band || "0") || 0;
      if (scoreA !== scoreB) return scoreB - scoreA;
      return new Date(b.completedAt || 0).getTime() - new Date(a.completedAt || 0).getTime();
    })[0];
    return { ...section, best, band: best ? Number.parseFloat(best.band || "0") : null };
  });
  const completed = results.filter(item => item.band !== null);
  const allFourCompleted = completed.length === 4;
  const overall = allFourCompleted
    ? Math.round((completed.reduce((sum, item) => sum + (item.band || 0), 0) / 4) * 2) / 2
    : null;
  const latestAttempt = [...attempts].sort((a, b) =>
    new Date(b.completedAt || 0).getTime() - new Date(a.completedAt || 0).getTime()
  )[0];

  return (
    <section className="mx-auto max-w-4xl space-y-6 py-6">
      <div className="rounded-2xl border border-blue-200 bg-blue-50 p-5 text-sm leading-6 text-blue-950">
        <strong>Practice report only.</strong> This page summarizes activity saved in this browser. It is not an IELTS Test Report Form, official examination result, certificate or credential. Vocabino is independent and is not affiliated with IELTS, IDP, the British Council or Cambridge University Press & Assessment.
      </div>

      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-blue-700">Vocabino learning record</p>
            <h1 className="mt-1 text-2xl font-black text-slate-900">Your practice summary</h1>
            <p className="mt-2 text-sm text-slate-600">Your highest recorded practice band in each skill is shown below.</p>
          </div>
          <span className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-600">Saved on this device</span>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {results.map(item => (
            <div key={item.id} className="rounded-xl border border-slate-200 p-4">
              <p className="text-xs font-bold text-slate-500">{item.label}</p>
              <p className="mt-1 text-2xl font-black text-slate-900">{item.band === null ? "—" : item.band.toFixed(1)}</p>
              <p className="mt-1 text-[11px] text-slate-500">{item.best ? "Practice estimate" : "No saved result"}</p>
            </div>
          ))}
        </div>

        <div className="mt-4 rounded-xl bg-slate-900 p-5 text-white">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-300">Four-skill practice average</p>
          <p className="mt-1 text-3xl font-black">{overall === null ? "Not available" : overall.toFixed(1)}</p>
          <p className="mt-1 text-xs leading-5 text-slate-300">
            {overall === null
              ? "Complete and save a practice attempt in all four skills to calculate an average. This is not an official IELTS overall band."
              : "Calculated from the four saved skill estimates. This is a learning indicator, not an official IELTS score."}
          </p>
        </div>

        <div className="mt-5 rounded-xl border border-slate-200 p-4">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Latest saved activity</p>
          <p className="mt-1 text-sm text-slate-800">
            {latestAttempt
              ? new Date(latestAttempt.completedAt).toLocaleString()
              : "No completed practice attempts have been saved on this device yet."}
          </p>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          {onNavigateToTest && (
            <button onClick={() => onNavigateToTest("reading")} className="rounded-xl bg-blue-700 px-4 py-2.5 text-sm font-bold text-white hover:bg-blue-800">
              Continue practising
            </button>
          )}
          {onClose && (
            <button onClick={onClose} className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-bold text-slate-700 hover:bg-slate-50">
              Back to overview
            </button>
          )}
        </div>
      </div>
      <p className="text-center text-xs leading-5 text-slate-500">
        Progress is stored in your browser's local storage. Clearing this website's browser data may erase the saved practice history. These records are not independently hosted or verified for third parties.
      </p>
    </section>
  );
};
