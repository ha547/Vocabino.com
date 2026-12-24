import React, { useState, useRef, useEffect } from "react";
import { ProgressState, loadProgress } from "../utils/storage";
import { UserTestAttempt } from "../types/ielts";
import {
  Printer,
  ShieldCheck,
  FileCheck,
  RefreshCw,
  Edit3,
  Check,
  Search,
  FileSearch,
  AlertTriangle,
  Lock,
  FileImage
} from "lucide-react";
import html2canvas from "html2canvas-pro";
import { toPng } from "html-to-image";
import { motion, AnimatePresence } from "motion/react";
import {
  generateTrfSecurityCode,
  registerIssuedCertificate
} from "../utils/trfSecurity";

interface CertificateTRFProps {
  progress: ProgressState;
  onClose?: () => void;
  onOpenVerificationPortal?: (trfCode?: string) => void;
  onNavigateToTest?: (tab: "reading" | "listening" | "writing" | "speaking" | "fulltests") => void;
  initialCandidateDetails?: {
    candidateName?: string;
    candidateId?: string;
    scores?: {
      listening?: number;
      reading?: number;
      writing?: number;
      speaking?: number;
    };
  };
}

export const CertificateTRF: React.FC<CertificateTRFProps> = ({ 
  progress, 
  onClose,
  onOpenVerificationPortal,
  onNavigateToTest,
  initialCandidateDetails 
}) => {
  const certificateRef = useRef<HTMLDivElement>(null);
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);

  // Check which modules have actually been completed and get the attempt with the HIGHEST score
  // Always synchronize with fresh localStorage state to directly coordinate with all tests
  const freshStored = typeof window !== "undefined" ? loadProgress() : { completed: {}, attempts: {} };
  const effectiveAttempts = { ...(freshStored?.attempts || {}), ...(progress?.attempts || {}) };
  const effectiveCompleted = { ...(freshStored?.completed || {}), ...(progress?.completed || {}) };

  const attemptList = (Object.values(effectiveAttempts || {}) as UserTestAttempt[])
    .filter(a => a && a.band !== undefined);
  const completedKeys = Object.keys(effectiveCompleted || {});

  // Practice report rule: display the highest saved practice attempt
  const getSectionHighestAttempt = (section: "reading" | "listening" | "writing" | "speaking"): UserTestAttempt | undefined => {
    const attempts = attemptList.filter(a => a.section === section && a.band !== undefined);
    if (attempts.length === 0) return undefined;
    return [...attempts].sort((a, b) => {
      const bandA = parseFloat(a.band || "0") || 0;
      const bandB = parseFloat(b.band || "0") || 0;
      if (bandB !== bandA) return bandB - bandA;
      return new Date(b.completedAt || 0).getTime() - new Date(a.completedAt || 0).getTime();
    })[0];
  };

  const readingAttempt = getSectionHighestAttempt("reading");
  const listeningAttempt = getSectionHighestAttempt("listening");
  const writingAttempt = getSectionHighestAttempt("writing");
  const speakingAttempt = getSectionHighestAttempt("speaking");

  const isReadingCompleted = Boolean(
    initialCandidateDetails?.scores?.reading !== undefined ||
    readingAttempt !== undefined ||
    completedKeys.some(k => k.startsWith("reading-"))
  );
  const isListeningCompleted = Boolean(
    initialCandidateDetails?.scores?.listening !== undefined ||
    listeningAttempt !== undefined ||
    completedKeys.some(k => k.startsWith("listening-"))
  );
  const isWritingCompleted = Boolean(
    initialCandidateDetails?.scores?.writing !== undefined ||
    writingAttempt !== undefined ||
    completedKeys.some(k => k.startsWith("writing-"))
  );
  const isSpeakingCompleted = Boolean(
    initialCandidateDetails?.scores?.speaking !== undefined ||
    speakingAttempt !== undefined ||
    completedKeys.some(k => k.startsWith("speaking-"))
  );

  const getHighestBand = (section: "reading" | "listening" | "writing" | "speaking"): number | null => {
    let best: number | null = initialCandidateDetails?.scores?.[section] ?? null;
    const attempt = getSectionHighestAttempt(section);
    if (attempt?.band) {
      const parsed = parseFloat(attempt.band);
      if (Number.isFinite(parsed) && (best === null || parsed > best)) best = parsed;
    }
    return best;
  };

  // Scores are recorded STRICTLY from the attempt with the highest score.
  // Manual editing is disabled to keep the practice summary consistent with saved attempts.
  const listeningBand = getHighestBand("listening");
  const readingBand = getHighestBand("reading");
  const writingBand = getHighestBand("writing");
  const speakingBand = getHighestBand("speaking");

  interface ActiveSkillItem {
    id: "listening" | "reading" | "writing" | "speaking";
    label: string;
    band: number | null;
    description: string;
  }

  const activeSkills: ActiveSkillItem[] = [];
  if (isListeningCompleted) {
    activeSkills.push({
      id: "listening",
      label: "Listening",
      band: listeningBand,
      description: "Practice activity recorded for the Listening module.",
    });
  }
  if (isReadingCompleted) {
    activeSkills.push({
      id: "reading",
      label: "Reading",
      band: readingBand,
      description: "Practice activity recorded for the Reading module.",
    });
  }
  if (isWritingCompleted) {
    activeSkills.push({
      id: "writing",
      label: "Writing",
      band: writingBand,
      description: "Practice activity recorded for the Writing module.",
    });
  }
  if (isSpeakingCompleted) {
    activeSkills.push({
      id: "speaking",
      label: "Speaking",
      band: speakingBand,
      description: "Practice activity recorded for the Speaking module.",
    });
  }

  const completedSkillsCount = activeSkills.length;
  const isAllCompleted = activeSkills.length === 4;
  const isAllScored = isAllCompleted && activeSkills.every(skill => skill.band !== null);
  const hasCompletedAny = activeSkills.length > 0;
  const completedSkillNames: string[] = activeSkills.map(s => s.label);

  // Candidate Details state
  const [candidateName, setCandidateName] = useState(initialCandidateDetails?.candidateName || "");
  const [candidateId, setCandidateId] = useState(initialCandidateDetails?.candidateId || "");
  const centreNumber = "VBP";
  const [testDate, setTestDate] = useState(() => {
    const d = new Date();
    const months = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
    return `${String(d.getDate()).padStart(2, "0")}/${months[d.getMonth()]}/${d.getFullYear()}`;
  });
  // Practice report reference is supplied by the candidate and should not contain sensitive identifiers


  // Calculate an estimated practice band using the IELTS rounding convention
  const calculateOverall = (): number | null => {
    if (!isAllScored) return null;
    const scoredBands = activeSkills.map(skill => skill.band as number);
    const avg = scoredBands.reduce((sum, band) => sum + band, 0) / scoredBands.length;
    const decimal = avg - Math.floor(avg);
    if (decimal < 0.25) return Math.floor(avg);
    if (decimal < 0.75) return Math.floor(avg) + 0.5;
    return Math.ceil(avg);
  };

  const overallBand = calculateOverall();

  // Generate a local practice reference only after all four skills have recorded attempts.
  const trfSecurityData = generateTrfSecurityCode(
    candidateName.trim() || "Vocabino Learner",
    candidateId.trim() || "LOCAL-PRACTICE",
    testDate,
    centreNumber,
    {
      listening: listeningBand ?? 0,
      reading: readingBand ?? 0,
      writing: writingBand ?? 0,
      speaking: speakingBand ?? 0
    }
  );
  const trfNumber = isAllScored ? trfSecurityData.trfNumber : "";
  const candidateNumber = candidateId.trim() ? candidateId.trim().toUpperCase() : "LOCAL-PRACTICE";


  // Automatically register issued certificate in repository whenever state updates
  useEffect(() => {
    if (!isAllScored || overallBand === null || !trfNumber) return;
    registerIssuedCertificate({
      candidateName,
      candidateId,
      centreNumber,
      testDate,
      candidateNumber,
      scores: {
        listening: listeningBand ?? 0,
        reading: readingBand ?? 0,
        writing: writingBand ?? 0,
        speaking: speakingBand ?? 0,
        overall: overallBand ?? 0,
      },
    });
  }, [
    candidateName,
    candidateId,
    centreNumber,
    testDate,
    candidateNumber,
    listeningBand,
    readingBand,
    writingBand,
    speakingBand,
    overallBand,
    isAllCompleted,
    trfNumber,
  ]);

  // Auto-sync indicator (read-only verification)
  const isScoreLocked = true;

  // High-resolution Image Download (PNG format, not PDF)
  const handleDownloadImage = async () => {
    if (!certificateRef.current) return;
    setIsGeneratingImage(true);
    setDownloadSuccess(false);

    try {
      await new Promise(r => setTimeout(r, 200));

      let imgData: string | null = null;

      try {
        // Render the actual styled report through SVG/foreignObject first.
        // This preserves the page's Tailwind backgrounds, gradients, badges and text colours.
        imgData = await toPng(certificateRef.current, {
          pixelRatio: 3,
          cacheBust: true,
          backgroundColor: "#ffffff",
          style: {
            backgroundColor: "#ffffff",
            color: "#0f172a",
            printColorAdjust: "exact",
            WebkitPrintColorAdjust: "exact",
          } as React.CSSProperties,
        });
      } catch (imageError) {
        console.warn("Colour-preserving image export failed; trying html2canvas-pro:", imageError);
        // Secondary renderer for browsers that cannot rasterize SVG foreignObject.
        const canvas = await html2canvas(certificateRef.current, {
          scale: 3,
          useCORS: true,
          allowTaint: false,
          logging: false,
          backgroundColor: "#ffffff",
          foreignObjectRendering: true,
          onclone: (clonedDocument) => {
            clonedDocument.documentElement.style.colorScheme = "light";
            clonedDocument.body.style.backgroundColor = "#ffffff";
          },
        });
        imgData = canvas.toDataURL("image/png");
      }

      if (!imgData) {
        throw new Error("Could not extract certificate raster data");
      }

      // Format filename with candidate name and TRF number for direct identification and auto-verification
      const cleanCandidateName = candidateName.trim().replace(/[^a-zA-Z0-9_-]/g, "_") || "Candidate";
      const cleanTrf = trfNumber.replace(/[^a-zA-Z0-9_-]/g, "_");
      const filename = `Vocabino_Practice_Report_${cleanCandidateName}_${cleanTrf || "partial"}.png`;

      // Download directly as an image file (PNG)
      const link = document.createElement("a");
      link.download = filename;
      link.href = imgData;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setDownloadSuccess(true);
      setTimeout(() => setDownloadSuccess(false), 4000);
    } catch (err) {
      console.error("Image generation failed:", err);
      window.print();
    } finally {
      setIsGeneratingImage(false);
    }
  };

  const handlePrint = () => {
    try {
      const certElement = certificateRef.current;
      if (!certElement) {
        window.print();
        return;
      }
      // Create off-screen iframe for clean isolated document printing
      const iframe = document.createElement("iframe");
      iframe.style.position = "fixed";
      iframe.style.right = "0";
      iframe.style.bottom = "0";
      iframe.style.width = "0";
      iframe.style.height = "0";
      iframe.style.border = "0";
      document.body.appendChild(iframe);

      const iframeDoc = iframe.contentWindow?.document;
      if (!iframeDoc) {
        window.print();
        return;
      }

      const styles = Array.from(document.querySelectorAll("style, link[rel='stylesheet']"))
        .map(node => node.outerHTML)
        .join("\n");

      iframeDoc.open();
      iframeDoc.write(`
        <!DOCTYPE html>
        <html>
          <head>
            <title>Vocabino Practice Report - ${candidateName}</title>
            ${styles}
            <style>
              @page { size: A4 portrait; margin: 8mm; }
              body { margin: 0; padding: 0; background: #ffffff !important; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
              #official-trf-canvas { width: 100% !important; max-width: 100% !important; box-shadow: none !important; border: 3px solid #002d62 !important; margin: 0 auto !important; }
            </style>
          </head>
          <body>
            ${certElement.outerHTML}
          </body>
        </html>
      `);
      iframeDoc.close();

      setTimeout(() => {
        try {
          iframe.contentWindow?.focus();
          iframe.contentWindow?.print();
        } catch (e) {
          console.warn("Iframe printing fallback to window.print", e);
          window.print();
        } finally {
          setTimeout(() => {
            if (document.body.contains(iframe)) {
              document.body.removeChild(iframe);
            }
          }, 3000);
        }
      }, 350);
    } catch (err) {
      console.error("Print failed:", err);
      window.print();
    }
  };

  // If no test has been completed yet, lock the certificate view and guide to tests
  if (!hasCompletedAny) {
    return (
      <div className="flex flex-col gap-6">
        <div role="note" className="rounded-xl border border-blue-200 bg-blue-50 p-4 text-sm leading-relaxed text-blue-950"><strong>Important:</strong> This is a Vocabino-generated practice report based on platform activity. It is not an official IELTS Test Report Form and is not issued, endorsed or verified by IELTS, IDP, the British Council or Cambridge.</div>
        <div className="rounded-3xl border border-slate-200 bg-white p-8 sm:p-12 shadow-sm text-center max-w-2xl mx-auto my-6">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-50 text-amber-700 mx-auto mb-5 border border-amber-200 shadow-xs">
            <Lock className="h-8 w-8" />
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-red-100 px-3.5 py-1 text-xs font-black uppercase tracking-wider text-red-800 mb-3">
            Practice report available after saved activity
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Vocabino Practice Report
          </h2>
          <p className="mt-3 text-sm text-slate-600 leading-relaxed max-w-lg mx-auto font-medium">
            Vocabino practice reports summarize recorded platform attempts. They are not official IELTS scores or certificates.
          </p>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-left">
            <div className="rounded-2xl border border-blue-200 bg-blue-50/60 p-4">
              <span className="text-xs font-black uppercase tracking-wide text-blue-900 block mb-1">
                Single Test Completed
              </span>
              <p className="text-xs text-slate-600 leading-relaxed">
                If you complete one test (Reading, Listening, Writing, or Speaking), an practice report for that skill will be provided specifically for that skill.
              </p>
            </div>
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-4">
              <span className="text-xs font-black uppercase tracking-wide text-emerald-900 block mb-1">
                All Tests Completed
              </span>
              <p className="text-xs text-slate-600 leading-relaxed">
                If you complete all 4 module tests or take a Full Mock Test, a complete four-skill practice report with an estimated overall band will be generated.
              </p>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-slate-100">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3.5">
              Choose an examination test to begin:
            </h4>
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              <button
                onClick={() => onNavigateToTest?.("reading") || onClose?.()}
                className="rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-blue-700 transition shadow-xs cursor-pointer"
              >
                Start Reading Test
              </button>
              <button
                onClick={() => onNavigateToTest?.("listening") || onClose?.()}
                className="rounded-xl bg-cyan-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-cyan-700 transition shadow-xs cursor-pointer"
              >
                Start Listening Test
              </button>
              <button
                onClick={() => onNavigateToTest?.("writing") || onClose?.()}
                className="rounded-xl bg-amber-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-amber-700 transition shadow-xs cursor-pointer"
              >
                Start Writing Test
              </button>
              <button
                onClick={() => onNavigateToTest?.("speaking") || onClose?.()}
                className="rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-emerald-700 transition shadow-xs cursor-pointer"
              >
                Start Speaking Test
              </button>
              <button
                onClick={() => onNavigateToTest?.("fulltests") || onClose?.()}
                className="rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-bold text-white hover:bg-slate-800 transition shadow-xs cursor-pointer"
              >
                Try a full mock practice test
              </button>
            </div>

            <div className="mt-5 text-xs text-slate-500">
              Have a Vocabino practice report?{" "}
              <button
                onClick={() => onOpenVerificationPortal?.()}
                className="font-bold text-blue-700 underline hover:text-blue-900 cursor-pointer"
              >
                Its reference can be checked within Vocabino
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div role="note" className="rounded-xl border border-blue-200 bg-blue-50 p-4 text-sm leading-relaxed text-blue-950"><strong>Important:</strong> This is a Vocabino-generated practice report based on platform activity. It is not an official IELTS Test Report Form and is not issued, endorsed or verified by IELTS, IDP, the British Council or Cambridge.</div>
      {/* Practice report reference information */}
      <div className="rounded-2xl border-2 border-amber-400 bg-amber-50 p-4 shadow-xs flex items-start gap-3.5">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-200 text-amber-900">
          <AlertTriangle className="h-6 w-6 text-amber-800" />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <span className="text-xs font-black uppercase tracking-wider text-amber-950">
              Practice report reference information
            </span>
          </div>
          <p className="mt-1 text-xs font-black text-amber-950 leading-relaxed">
            PRACTICE RECORD NOTICE:
          </p>
          <p className="mt-0.5 text-xs text-amber-900 leading-relaxed">
            {isAllCompleted
              ? <>Your Vocabino practice report includes a local reference code (<span className="font-mono font-black text-amber-950">{trfNumber}</span>). Keep a copy if you want to retain it. The reference is for a local Vocabino lookup only.</>
              : "A local reference is generated only after practice attempts have been recorded for all four skills. Until then, this page shows a partial learning summary."}
          </p>
        </div>
      </div>

      {/* Partial practice summary notice */}
      {!isAllCompleted && (
        <div className="rounded-2xl border border-blue-200 bg-blue-50/70 p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-2xs">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center gap-1 rounded-full bg-blue-600 px-3 py-0.5 text-[11px] font-black text-white uppercase tracking-wide">
              MODULE PRACTICE SUMMARY
            </span>
            <span className="text-xs font-bold text-blue-950">
              Recorded for: <span className="text-blue-700">{completedSkillNames.join(", ").toUpperCase()}</span> ({completedSkillsCount} of 4 Modules Completed)
            </span>
          </div>
          <span className="text-xs text-slate-600">
            Complete all four modules to view a combined practice summary.
          </span>
        </div>
      )}

      {/* Control Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-red-100 px-3 py-0.5 text-xs font-extrabold tracking-wide text-red-800 uppercase">
              <ShieldCheck className="h-3.5 w-3.5" />
              Vocabino Practice Report
            </span>
            <span className="text-xs text-slate-500 font-medium">
              Independent practice summary • Local browser data
            </span>
          </div>
          <h2 className="mt-1 text-2xl font-extrabold text-slate-900 tracking-tight">
            Vocabino Practice Report
          </h2>
          <p className="text-xs text-slate-500">
            Downloadable Vocabino practice summary based on activity saved in this browser.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={() => setIsEditOpen(!isEditOpen)}
            className="flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 transition hover:bg-slate-50 cursor-pointer"
          >
            <Edit3 className="h-3.5 w-3.5 text-slate-500" />
            {isEditOpen ? "Close Details Editor" : "Edit Candidate & Photo"}
          </button>

          {onOpenVerificationPortal && isAllCompleted && (
            <button
              onClick={() => onOpenVerificationPortal(trfNumber)}
              className="flex items-center gap-1.5 rounded-xl border border-blue-200 bg-blue-50 px-3.5 py-2 text-xs font-extrabold text-blue-700 hover:bg-blue-100 transition cursor-pointer"
            >
              <FileSearch className="h-3.5 w-3.5 text-blue-600" />
              Test Direct Verification
            </button>
          )}

          <button
            onClick={handlePrint}
            className="flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 transition hover:bg-slate-50 cursor-pointer"
          >
            <Printer className="h-3.5 w-3.5 text-slate-500" />
            Print
          </button>

          <button
            onClick={handleDownloadImage}
            disabled={isGeneratingImage}
            className="flex items-center gap-2 rounded-xl bg-blue-700 px-5 py-2.5 text-xs font-extrabold text-white shadow-sm transition hover:bg-blue-800 disabled:opacity-50 cursor-pointer"
          >
            {isGeneratingImage ? (
              <>
                <RefreshCw className="h-4 w-4 animate-spin" />
                Rendering High-Res Image...
              </>
            ) : downloadSuccess ? (
              <>
                <Check className="h-4 w-4 text-white" />
                Downloaded Image (PNG)!
              </>
            ) : (
              <>
                <FileImage className="h-4 w-4" />
                Download Practice Report (PNG)
              </>
            )}
          </button>
        </div>
      </div>

      {/* Interactive Editor Drawer (Collapsible) */}
      <AnimatePresence>
        {isEditOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/90 p-5 shadow-inner"
          >
            <div className="flex flex-wrap items-center justify-between pb-3 border-b border-slate-200 gap-2">
              <div>
                <h3 className="text-sm font-bold text-slate-800">Optional learner details</h3>
                <p className="text-xs text-slate-500">
                  Add a display name or a non-sensitive reference if you wish.
                </p>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
                <ShieldCheck className="h-4 w-4 text-emerald-600" />
                <span>Highest Test Scores Recorded (Non-Editable)</span>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="text-[11px] font-bold text-slate-600 uppercase">Optional learner name
                <input type="text" value={candidateName} onChange={e => setCandidateName(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-900 focus:border-blue-600 focus:outline-none" />
              </label>
              <label className="text-[11px] font-bold text-slate-600 uppercase">Optional learner reference
                <input type="text" value={candidateId} onChange={e => setCandidateId(e.target.value)} placeholder="A reference you choose" className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-900 focus:border-blue-600 focus:outline-none" />
                <span className="mt-1 block text-[10px] font-normal normal-case text-slate-500">Do not enter a passport number, government ID or other sensitive identifier.</span>
              </label>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-200 flex items-center justify-between">
              <span className="text-xs font-mono text-slate-600">
                Practice Record Reference: <strong className="text-blue-900">{trfNumber || "Available after all four skills"}</strong>
              </span>
              <button
                onClick={() => setIsEditOpen(false)}
                className="rounded-lg bg-blue-700 px-4 py-1.5 text-xs font-bold text-white hover:bg-blue-800 cursor-pointer"
              >
                Save Practice Report Details
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Certificate Display Canvas */}
      <div className="overflow-x-auto pb-4">
        <div className="mx-auto w-full max-w-4xl rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm">
        <div
          ref={certificateRef}
          id="vocabino-practice-report"
          className="space-y-6 rounded-xl border-2 border-blue-900 bg-white p-5 sm:p-8 text-slate-900"
        >
          <header className="flex flex-col gap-3 border-b border-slate-200 pb-5 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="text-xs font-black uppercase tracking-widest text-blue-800">Vocabino · Independent IELTS preparation</p>
              <h2 className="mt-2 text-2xl font-black tracking-tight">Practice Progress Report</h2>
              <p className="mt-1 text-sm text-slate-600">A summary of practice activity saved in this browser.</p>
            </div>
            <span className="inline-flex w-fit rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-xs font-bold text-amber-900">PRACTICE ONLY · NOT AN IELTS RESULT</span>
          </header>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl bg-slate-50 p-4">
              <p className="text-xs font-semibold uppercase text-slate-500">Learner name</p>
              <p className="mt-1 text-base font-bold">{candidateName.trim() || "Not provided"}</p>
              <p className="mt-3 text-xs font-semibold uppercase text-slate-500">Learner reference</p>
              <p className="mt-1 break-all font-mono text-sm">{candidateId.trim() || "Not provided"}</p>
            </div>
            <div className="rounded-xl bg-slate-50 p-4">
              <p className="text-xs font-semibold uppercase text-slate-500">Practice date</p>
              <p className="mt-1 text-base font-bold">{testDate}</p>
              <p className="mt-3 text-xs font-semibold uppercase text-slate-500">Vocabino record reference</p>
              <p className="mt-1 break-all font-mono text-sm">{trfNumber || "Available after all four skills"}</p>
            </div>
          </div>

          <section className="space-y-3">
            <div className="flex flex-wrap items-end justify-between gap-2">
              <h3 className="text-lg font-bold">Recorded practice activity</h3>
              <p className="text-xs text-slate-500">{completedSkillsCount} of 4 skills with saved attempts</p>
            </div>
            {activeSkills.length ? (
              <div className="grid gap-3 sm:grid-cols-2">
                {activeSkills.map(skill => (
                  <div key={skill.id} className="rounded-xl border border-slate-200 p-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold">{skill.label}</span>
                      <span className="text-xl font-black text-blue-900">{skill.band === null ? "Not scored" : skill.band.toFixed(1)}</span>
                    </div>
                    <p className="mt-2 text-xs leading-5 text-slate-600">{skill.description}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="rounded-xl border border-dashed border-slate-300 p-5 text-sm text-slate-600">No completed practice attempts are recorded in this browser yet.</p>
            )}
            <div className="rounded-xl bg-blue-50 p-4">
              <p className="text-xs font-semibold uppercase text-blue-800">{isAllCompleted ? "Estimated four-skill practice average" : "Partial module summary"}</p>
              <p className="mt-1 text-3xl font-black text-blue-950">{isAllScored && overallBand !== null && overallBand > 0 ? overallBand.toFixed(1) : "Not available"}</p>
              <p className="mt-1 text-xs text-blue-900">{isAllScored ? "This estimate is calculated from four recorded practice attempts. It is not an official IELTS band score." : "Complete all four skills and run the required evaluations to calculate a combined practice estimate."}</p>
            </div>
          </section>

          <footer className="border-t border-slate-200 pt-4 text-xs leading-6 text-slate-600">
            <strong>Important:</strong> Vocabino is an independent preparation resource. This downloadable practice summary is generated from activity stored in your browser. It is not issued, endorsed, authenticated or verified by IELTS, the British Council, IDP or Cambridge University Press &amp; Assessment. Do not use it as proof of an IELTS result.
          </footer>
        </div>
      </div>

        </div>

      {/* Verification instructions banner */}
      <div className="rounded-2xl border border-blue-200 bg-blue-50/60 p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white shrink-0 shadow-xs">
            <FileCheck className="h-5 w-5" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-slate-900">How Vocabino practice-record lookup works</h4>
            <p className="text-xs text-slate-600 mt-0.5">
              This internal reference can be checked against a Vocabino practice record saved in this browser. It is not an external verification service or an official IELTS credential.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {onOpenVerificationPortal && (
            <button
              onClick={() => onOpenVerificationPortal(trfNumber)}
              className="flex items-center gap-1.5 rounded-xl border border-blue-300 bg-white px-4 py-2.5 text-xs font-bold text-blue-900 hover:bg-blue-50 transition cursor-pointer"
            >
              <Search className="h-4 w-4" />
              Open Verification Portal
            </button>
          )}

          <button
            onClick={handleDownloadImage}
            disabled={isGeneratingImage}
            className="flex items-center gap-1.5 rounded-xl bg-[#002d62] px-4 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-blue-950 transition cursor-pointer"
          >
            <FileImage className="h-4 w-4" />
            Download Practice Report (PNG)
          </button>
        </div>
      </div>
    </div>
  );
};
