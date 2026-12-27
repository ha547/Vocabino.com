import React, { useState, useEffect } from "react";
import { FullIeltsTest, IeltsDatabase } from "../types/ielts";
import { ProgressState } from "../utils/storage";
import { stopAllActiveMedia } from "../utils/audioControl";
import { ReadingRunner } from "./ReadingRunner";
import { ListeningRunner } from "./ListeningRunner";
import { WritingRunner } from "./WritingRunner";
import { SpeakingRunner } from "./SpeakingRunner";
import { CertificateTRF } from "./CertificateTRF";
import { AnswerReview } from "./AnswerReview";
import { 
  ArrowLeft, 
  CheckCircle2, 
  Headphones, 
  BookOpen, 
  PenTool, 
  Mic, 
  Award, 
  ShieldCheck, 
  Sparkles,
  ArrowRight,
  ChevronRight
} from "lucide-react";

interface FullTestRunnerProps {
  test: FullIeltsTest;
  database: IeltsDatabase;
  progress: ProgressState;
  onBack: () => void;
  onComplete: () => void;
  onOpenCertificate?: () => void;
  onOpenVerificationPortal?: (trfCode?: string) => void;
}

type StepType = "listening" | "reading" | "writing" | "speaking" | "answer-review" | "certification";

export const FullTestRunner: React.FC<FullTestRunnerProps> = ({
  test,
  database,
  progress,
  onBack,
  onComplete,
  onOpenCertificate,
  onOpenVerificationPortal,
}) => {
  const [currentStep, setCurrentStep] = useState<StepType>("listening");

  // Candidate Details for final certification
  const [candidateName, setCandidateName] = useState("");
  const [candidateId, setCandidateId] = useState("");
  const [isCertificateReady, setIsCertificateReady] = useState(false);


  // Retrieve underlying tests from database
  const listeningTest = database.listening.find(t => t.id === test.listeningId);
  const readingTest = database.reading.find(t => t.id === test.readingId);
  const writingTest = database.writing.find(t => t.id === test.writingId);
  const speakingTest = database.speaking.find(t => t.id === test.speakingId);

  // Check which sections are done
  const isListeningDone = !!(progress.attempts[`listening-${test.listeningId}`] || progress.attempts[`listening_${test.listeningId}`]);
  const isReadingDone = !!(progress.attempts[`reading-${test.readingId}`] || progress.attempts[`reading_${test.readingId}`]);
  const isWritingDone = !!(progress.attempts[`writing-${test.writingId}`] || progress.attempts[`writing_${test.writingId}`]);
  const isSpeakingDone = !!(progress.attempts[`speaking-${test.speakingId}`] || progress.attempts[`speaking_${test.speakingId}`]);

  const handleStepTransition = (targetStep: StepType) => {
    stopAllActiveMedia();
    setCurrentStep(targetStep);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBack = () => {
    stopAllActiveMedia();
    onBack();
  };

  useEffect(() => {
    return () => {
      stopAllActiveMedia();
    };
  }, []);

  const steps = [
    { id: "listening" as StepType, label: "1. Listening", icon: Headphones, done: isListeningDone },
    { id: "reading" as StepType, label: "2. Reading", icon: BookOpen, done: isReadingDone },
    { id: "writing" as StepType, label: "3. Writing", icon: PenTool, done: isWritingDone },
    { id: "speaking" as StepType, label: "4. Speaking", icon: Mic, done: isSpeakingDone },
    { id: "answer-review" as StepType, label: "5. Answer Review", icon: CheckCircle2, done: false },
    { id: "certification" as StepType, label: "6. Practice Report", icon: Award, done: isCertificateReady },
  ];

  if (!listeningTest || !readingTest || !writingTest || !speakingTest) {
    return (
      <div className="mx-auto max-w-2xl rounded-2xl border border-amber-200 bg-amber-50 p-6 text-slate-800">
        <h2 className="text-lg font-bold">This full mock test is unavailable</h2>
        <p className="mt-2 text-sm">A matching skill test could not be found. No other test has been substituted. Return to the full mock list and choose an available test.</p>
        <button onClick={handleBack} className="mt-4 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white">Back to full tests</button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Top Breadcrumb & Step Navigation Bar */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-3 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <button
              onClick={handleBack}
              className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100 transition cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              All Full Tests
            </button>
            <div>
              <span className="text-[10px] font-bold text-red-600 uppercase tracking-wide">
                Four-Skill Practice Simulation
              </span>
              <h2 className="text-base font-extrabold text-slate-900 leading-tight">
                {test.title} • {test.subTitle}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
            <span>Practice sequence:</span>
            <span className="font-bold text-slate-700">Listening → Reading → Writing → Speaking → Review → Report</span>
          </div>
        </div>

        {/* Stepper Buttons */}
        <div className="vb-full-stepper mt-3 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
          {steps.map(step => {
            const Icon = step.icon;
            const isActive = currentStep === step.id;
            return (
              <button
                key={step.id}
                aria-current={isActive ? "step" : undefined}
                onClick={() => handleStepTransition(step.id)}
                disabled={step.id === "answer-review" && !(isListeningDone && isReadingDone && isWritingDone && isSpeakingDone)}
                className={`flex items-center justify-center gap-2 rounded-xl py-2 px-3 text-xs font-bold transition cursor-pointer disabled:cursor-not-allowed disabled:opacity-40 ${
                  isActive
                    ? "bg-[#002d62] text-white shadow-xs"
                    : step.done
                    ? "bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100"
                    : "bg-slate-50 text-slate-600 border border-slate-200 hover:bg-slate-100"
                }`}
              >
                {step.done ? (
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                ) : (
                  <Icon className="h-3.5 w-3.5 shrink-0" />
                )}
                <span className="truncate">{step.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Runner Area */}
      <div>
        {currentStep === "listening" && (
          <ListeningRunner
            test={listeningTest}
            isFullMock
            onBack={handleBack}
            onComplete={() => {
              stopAllActiveMedia();
              onComplete();
              handleStepTransition("reading");
            }}
          />
        )}

        {currentStep === "reading" && (
          <ReadingRunner
            test={readingTest}
            isFullMock
            onBack={() => handleStepTransition("listening")}
            onComplete={() => {
              stopAllActiveMedia();
              onComplete();
              handleStepTransition("writing");
            }}
          />
        )}

        {currentStep === "writing" && (
          <WritingRunner
            test={writingTest}
            onBack={() => handleStepTransition("reading")}
            onComplete={() => {
              stopAllActiveMedia();
              onComplete();
              handleStepTransition("speaking");
            }}
          />
        )}

        {currentStep === "speaking" && (
          <SpeakingRunner
            test={speakingTest}
            onBack={() => handleStepTransition("writing")}
            onComplete={() => {
              stopAllActiveMedia();
              onComplete();
              handleStepTransition("answer-review");
            }}
            onOpenCertificate={() => {
              stopAllActiveMedia();
              if (onOpenCertificate) {
                onOpenCertificate();
              } else {
                handleStepTransition("certification");
              }
            }}
          />
        )}

        {currentStep === "answer-review" && (
          <div className="space-y-4">
            <AnswerReview
              reading={readingTest}
              listening={listeningTest}
              writing={writingTest}
              speaking={speakingTest}
            />
            <div className="flex flex-wrap justify-end gap-3">
              <button
                onClick={() => handleStepTransition("certification")}
                className="rounded-xl bg-[#002d62] px-5 py-3 text-sm font-bold text-white hover:bg-blue-900"
              >
                Continue with certificate <ChevronRight className="ml-1 inline h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {/* Step 6: Vocabino Practice Report */}
        {currentStep === "certification" && (
          <div className="flex flex-col gap-6">
            {!isCertificateReady ? (
              <div className="mx-auto w-full max-w-2xl rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
                <div className="mb-5 flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-blue-900"><Award className="h-6 w-6" /></div>
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-wide text-blue-800">Practice completed</span>
                    <h2 className="text-xl font-black text-slate-900">Personalise your practice report</h2>
                  </div>
                </div>
                <p className="mb-5 text-sm leading-6 text-slate-600">A name and a non-sensitive learner reference are optional. Do not enter passport numbers, government IDs or other sensitive information. The report is a Vocabino learning record, not an official IELTS result.</p>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="text-xs font-bold text-slate-700">Optional learner name
                    <input type="text" value={candidateName} onChange={e => setCandidateName(e.target.value)} placeholder="Your display name" className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm font-medium text-slate-900 focus:border-blue-600 focus:outline-none" />
                  </label>
                  <label className="text-xs font-bold text-slate-700">Optional learner reference
                    <input type="text" value={candidateId} onChange={e => setCandidateId(e.target.value)} placeholder="A reference you choose" className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm font-medium text-slate-900 focus:border-blue-600 focus:outline-none" />
                  </label>
                </div>
                <div className="mt-6 flex flex-col gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs leading-5 text-slate-500">A local reference is available only after all four skill attempts are recorded.</p>
                  <button onClick={() => setIsCertificateReady(true)} className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-900 px-6 py-3 text-sm font-bold text-white hover:bg-blue-800">
                    <Sparkles className="h-4 w-4" /> View practice report
                  </button>
                </div>
              </div>
            ) : (
              <CertificateTRF
                progress={progress}
                onOpenVerificationPortal={onOpenVerificationPortal}
                initialCandidateDetails={{
                  candidateName,
                  candidateId,
                }}
              />
            )}
          </div>
        )}
      </div>
    </div>
  );
};
