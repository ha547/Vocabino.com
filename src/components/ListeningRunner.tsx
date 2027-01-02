import React, { useState, useEffect, useRef } from "react";
import { ListeningTest } from "../types/ielts";
import { getListeningBand, isAnswerCorrect } from "../utils/ieltsScoring";
import { saveAttempt, getAttempt } from "../utils/storage";
import { stopAllActiveMedia } from "../utils/audioControl";
import { Clock, CheckCircle, ArrowLeft, ArrowRight, RotateCcw, Volume2, VolumeX, Play, Pause, FileText, CheckCircle2, XCircle, Flag, Sparkles, ChevronLeft, ChevronRight, Headphones } from "lucide-react";
import { ListeningAudioPlayer } from "./ListeningAudioPlayer";

interface ListeningRunnerProps {
  test: ListeningTest;
  onBack: () => void;
  onComplete: () => void;
  isFullMock?: boolean;
}

export const ListeningRunner: React.FC<ListeningRunnerProps> = ({ test, onBack, onComplete, isFullMock = false }) => {
  const [activePart, setActivePart] = useState<number>(0);
  const [submittedSections, setSubmittedSections] = useState<Record<number, boolean>>({});
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>(() => {
    try {
      const savedDraft = localStorage.getItem(`ielts_listening_draft_${test.id}`);
      if (savedDraft) return JSON.parse(savedDraft);
    } catch {}
    return {};
  });
  const userAnswersRef = useRef(userAnswers);
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const [secondsRemaining, setSecondsRemaining] = useState<number>(30 * 60);
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(true);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [playbackRate, setPlaybackRate] = useState<number>(1.0);
  const pendingQuestionRef = useRef<number | null>(null);

  // Stop audio on unmount or tab switch
  useEffect(() => {
    return () => {
      stopAllActiveMedia();
    };
  }, []);

  // When activePart changes, immediately stop any audio playing
  useEffect(() => {
    stopAllActiveMedia();
  }, [activePart]);

  // Wait until the selected part has rendered before scrolling to its question.
  useEffect(() => {
    if (pendingQuestionRef.current === null) return;
    const questionIndex = pendingQuestionRef.current;
    pendingQuestionRef.current = null;
    document.getElementById(`lq-${questionIndex}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [activePart]);

  // Timer effect
  useEffect(() => {
    if (!isTimerRunning || isSubmitted) return;
    const interval = setInterval(() => {
      setSecondsRemaining(prev => {
        if (prev <= 1) {
          clearInterval(interval);
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [isTimerRunning, isSubmitted]);

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  };

  const handleAnswerChange = (qKey: string, val: string) => {
    if (isSubmitted) return;
    setUserAnswers(prev => {
      const next = { ...prev, [qKey]: val };
      userAnswersRef.current = next;
      try {
        localStorage.setItem(`ielts_listening_draft_${test.id}`, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const toggleFlag = (qKey: string) => {
    setFlagged(prev => ({ ...prev, [qKey]: !prev[qKey] }));
  };

  const calculateScore = () => {
    let score = 0;
    test.parts.forEach((p, pIdx) => {
      p.questions.forEach((q, qIdx) => {
        const key = `p${pIdx}-q${qIdx}`;
        const userVal = userAnswersRef.current[key];
        if (isAnswerCorrect(userVal, q.answer)) {
          score++;
        }
      });
    });
    return score;
  };

  const handleSectionSubmitAndNext = (partIndex: number) => {
    // 1. Immediately kill all audio & speech synthesis
    stopAllActiveMedia();

    // 2. Mark this section as submitted
    const updatedSubmitted = { ...submittedSections, [partIndex]: true };
    setSubmittedSections(updatedSubmitted);

    // 3. Calculate score & band so far and persist intermediate progress
    const currentScore = calculateScore();
    const currentBand = getListeningBand(currentScore);
    saveAttempt({
      section: "listening",
      testId: test.id,
      completedAt: new Date().toISOString(),
      reportStatus: "in-progress",
      score: currentScore,
      band: currentBand,
    });

    // 4. Advance or finish
    if (partIndex < test.parts.length - 1) {
      setActivePart(partIndex + 1);
      window.scrollTo({ top: 180, behavior: "smooth" });
    } else {
      handleSubmit();
    }
  };

  const handleSubmit = () => {
    stopAllActiveMedia();
    setIsSubmitted(true);
    setIsTimerRunning(false);
    setSubmittedSections({ 0: true, 1: true, 2: true, 3: true });

    const score = calculateScore();
    const band = getListeningBand(score);

    saveAttempt({
      section: "listening",
      testId: test.id,
      completedAt: new Date().toISOString(),
      score,
      band,
      reportStatus: "submitted",
      answers: userAnswers,
    });
    if (isFullMock) onComplete();
  };

  const score = isSubmitted ? calculateScore() : 0;
  const band = isSubmitted ? getListeningBand(score) : "0.0";
  const answeredCount = Object.keys(userAnswers).filter(k => (userAnswers[k] ?? "").trim() !== "").length;
  const totalQuestionCount = test.parts.reduce((total, part) => total + part.questions.length, 0);
  const unansweredCount = Math.max(0, totalQuestionCount - answeredCount);
  const incorrectCount = Math.max(0, totalQuestionCount - score - unansweredCount);

  const submittedPartStarts = test.parts.map((part, index) =>
    test.parts.slice(0, index).reduce((total, item) => total + item.questions.length, 0)
  );
  const currentPart = isSubmitted
    ? { ...test.parts[0], part: 0, questions: test.parts.flatMap(part => part.questions) }
    : test.parts[activePart];

  return (
    <div data-skill="listening" className="vb-runner flex flex-col gap-5 pb-20">
      {/* Top Bar */}
      <div className="vb-runner-toolbar flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              if ("speechSynthesis" in window) window.speechSynthesis.cancel();
              onBack();
            }}
            className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50 transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Tests
          </button>
          <div>
            <h2 className="text-base font-bold text-slate-900 leading-snug">{test.title}</h2>
            <span className="text-xs text-slate-500">IELTS Listening • 4 Parts • 40 Questions</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Countdown Clock */}
          <div
            className={`flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm font-black tabular-nums shadow-2xs ${
              secondsRemaining < 300
                ? "bg-red-50 text-red-700 border border-red-200 animate-pulse"
                : "bg-cyan-50 text-cyan-800 border border-cyan-200"
            }`}
          >
            <Clock className="h-4 w-4" />
            <span>{formatTime(secondsRemaining)}</span>
          </div>

          {!isSubmitted ? (
            <button
              onClick={handleSubmit}
              className="rounded-lg bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700 shadow-xs transition-colors"
            >
              Submit Listening ({answeredCount}/40)
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <span className="rounded-lg bg-emerald-100 px-3 py-1.5 text-xs font-extrabold text-emerald-800">
                Score: {score}/40 (Band {band})
              </span>
              <button
                onClick={() => {
                  setIsSubmitted(false);
                  setUserAnswers({});
                  userAnswersRef.current = {};
                  localStorage.removeItem(`ielts_listening_draft_${test.id}`);
                  setSecondsRemaining(30 * 60);
                  setIsTimerRunning(true);
                }}
                className="flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
              >
                <RotateCcw className="h-3 w-3" />
                Retake
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Live answer progress */}
      {!isSubmitted && (
        <section aria-label="Listening test progress" className="rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-xs">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
              <span>Listening progress</span>
              <span className="rounded-full bg-cyan-50 px-2 py-0.5 text-cyan-900">{answeredCount}/40 answered</span>
            </div>
            <div className="flex items-center gap-3 text-[11px] font-semibold text-slate-500">
              <span>{40 - answeredCount} remaining</span>
              <span className="inline-flex items-center gap-1 text-amber-700"><Flag className="h-3 w-3" /> {Object.values(flagged).filter(Boolean).length} flagged</span>
            </div>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-slate-100" role="progressbar" aria-valuemin={0} aria-valuemax={40} aria-valuenow={answeredCount} aria-label={`${answeredCount} of 40 questions answered`}>
            <div className="h-full rounded-full bg-gradient-to-r from-cyan-600 to-blue-500 transition-all duration-300" style={{ width: `${(answeredCount / 40) * 100}%` }} />
          </div>
        </section>
      )}

      {/* Submitted Result Banner */}
      {isSubmitted && (
        <div className="rounded-xl border border-emerald-200 bg-gradient-to-r from-emerald-50 to-teal-50 p-5 shadow-xs">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-emerald-800">
                <CheckCircle className="h-4 w-4 text-emerald-600" />
                Listening Test Evaluated
              </span>
              <h3 className="mt-1 text-2xl font-black text-slate-900">
                Practice Result: <span className="text-emerald-700">{score} / 40</span> • Estimated Band <span className="text-cyan-800">{band}</span>
              </h3>
              <p className="mt-1 text-xs text-slate-600">
                This is an estimated practice score, not an official IELTS result. Correct: {score} · Incorrect: {incorrectCount} · Unanswered: {unansweredCount}. Transcripts are available for review.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 shrink-0">
              <button onClick={() => document.getElementById("listening-answer-sheet")?.scrollIntoView({ behavior: "smooth", block: "start" })} className="rounded-lg bg-blue-900 px-4 py-2 text-xs font-bold text-white hover:bg-blue-800">See your answers</button>
              <button onClick={onComplete} className="rounded-lg bg-slate-900 px-4 py-2 text-xs font-bold text-white hover:bg-slate-800">View test report</button>
            </div>
          </div>
        </div>
      )}

      <p className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs leading-relaxed text-amber-900">
        Practice audio uses your browser’s text-to-speech voices. Voice, accent and pronunciation may vary; these are not official IELTS recordings.
      </p>
      {/* Browser-generated listening practice audio */}
      <ListeningAudioPlayer
        key={`audio-part-${activePart}`}
        script={currentPart.script}
        partNumber={activePart + 1}
        partTitle={
          activePart === 0 ? "Part 1: Social & Everyday Dialogue" :
          activePart === 1 ? "Part 2: Public Information Monologue" :
          activePart === 2 ? "Part 3: Academic Tutorial Discussion" :
          "Part 4: University Academic Lecture"
        }
        playbackRate={playbackRate}
        onRateChange={setPlaybackRate}
        onScrollToQuestions={() => {
          const el = document.getElementById(`part-questions-${activePart}`);
          if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
        }}
      />

      {/* Parts Navigation Tabs & Quick Back/Forward Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
        <div className="flex flex-wrap items-center gap-2">
          {test.parts.map((p, idx) => {
            const isCurrent = activePart === idx;
            const isDone = !!submittedSections[idx];
            const partAnswered = p.questions.filter((_, qIdx) => (userAnswers[`p${idx}-q${qIdx}`] ?? "").trim() !== "").length;

            return (
              <button
                key={idx}
                onClick={() => {
                  stopAllActiveMedia();
                  setActivePart(idx);
                }}
                className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition-all cursor-pointer ${
                  isCurrent
                    ? "bg-cyan-700 text-white shadow-xs ring-2 ring-cyan-400/40"
                    : isDone
                    ? "bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100"
                    : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50"
                }`}
              >
                {isDone ? (
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                ) : null}
                <span>Part {p.part} (Q{(idx * 10) + 1}–{(idx * 10) + 10})</span>
                <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-mono ${
                  isCurrent ? "bg-cyan-800 text-cyan-100" : "bg-slate-100 text-slate-500"
                }`}>
                  {partAnswered}/10
                </span>
              </button>
            );
          })}
        </div>

        {/* Easy Part Navigation Switchers (Back & Forward) */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              if (activePart > 0) {
                stopAllActiveMedia();
                setActivePart(prev => prev - 1);
              }
            }}
            disabled={activePart <= 0}
            className="flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer shadow-2xs"
            title="Move back to previous listening section"
          >
            <ChevronLeft className="h-4 w-4" />
            <span>Prev Part</span>
          </button>
          <button
            onClick={() => {
              if (activePart < test.parts.length - 1) {
                stopAllActiveMedia();
                setActivePart(prev => prev + 1);
              }
            }}
            disabled={activePart >= test.parts.length - 1}
            className="flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer shadow-2xs"
            title="Move forward to next listening section"
          >
            <span>Next Part</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Part Questions */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs space-y-6">
        <div className="border-b border-slate-100 pb-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-slate-900">
              Questions {(activePart * 10) + 1} to {(activePart * 10) + 10}
              <span className="ml-2 font-medium text-xs text-cyan-800">
                {activePart === 0 && "• Section 1: Notes & Form Completion"}
                {activePart === 1 && "• Section 2: Public Monologue Multiple Choice & Completion"}
                {activePart === 2 && "• Section 3: Academic Tutorial Discussion"}
                {activePart === 3 && "• Section 4: Academic Lecture Notes"}
              </span>
            </h3>
            <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700">
              Chronological Order: Q{(activePart * 10) + 1} → Q{(activePart * 10) + 10}
            </span>
          </div>
          <p className="mt-1 text-xs text-slate-500">
            {activePart === 0 && "Listen to the dialogue and complete the notes below. Write NO MORE THAN TWO WORDS AND/OR A NUMBER for each answer."}
            {activePart === 1 && "Listen to the orientation talk. For multiple choice questions, choose the correct letter. For completion questions, write NO MORE THAN TWO WORDS AND/OR A NUMBER."}
            {activePart === 2 && "Listen to the student-tutor discussion. Answer questions in the order they are discussed. Write NO MORE THAN TWO WORDS AND/OR A NUMBER."}
            {activePart === 3 && "Listen to the academic lecture. Complete the lecture notes below with NO MORE THAN TWO WORDS AND/OR A NUMBER."}
          </p>
        </div>

        <div id="listening-answer-sheet" className="scroll-mt-6 space-y-6">
          {currentPart.questions.map((q, qIdx) => {
            const sourcePartIndex = isSubmitted
              ? Math.max(0, submittedPartStarts.findIndex((start, index) =>
                  qIdx >= start && qIdx < start + test.parts[index].questions.length
                ))
              : activePart;
            const sourceQuestionIndex = isSubmitted ? qIdx - submittedPartStarts[sourcePartIndex] : qIdx;
            const globalIndex = isSubmitted ? qIdx : activePart * 10 + qIdx;
            const qKey = `p${sourcePartIndex}-q${sourceQuestionIndex}`;
            const userVal = userAnswers[qKey];
            const isCorrect = isAnswerCorrect(userVal, q.answer);
            const isFlag = !!flagged[qKey];

            return (
              <React.Fragment key={qIdx}>
              {isSubmitted && submittedPartStarts[sourcePartIndex] === qIdx && (
                <div className="rounded-lg border border-cyan-200 bg-cyan-50 px-4 py-3 text-sm font-extrabold text-cyan-900">
                  Listening Part {test.parts[sourcePartIndex].part} — Answer Key
                </div>
              )}

              <div
                key={qIdx}
                id={`lq-${globalIndex}`}
                className={`rounded-xl border p-4 transition-all ${
                  isSubmitted
                    ? isCorrect
                      ? "border-emerald-200 bg-emerald-50/30"
                      : "border-red-200 bg-red-50/30"
                    : isFlag
                    ? "border-amber-300 bg-amber-50/20"
                    : "border-slate-200 bg-white"
                }`}
              >
                <div className="flex items-start justify-between gap-2 mb-2.5">
                  <span className="inline-flex items-center gap-1 font-bold text-slate-900 text-sm">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-cyan-100 text-xs text-cyan-800">
                      {globalIndex + 1}
                    </span>
                    {q.q}
                  </span>
                  {!isSubmitted && (
                    <button
                      onClick={() => toggleFlag(qKey)}
                      className={`p-1 rounded ${
                        isFlag ? "text-amber-600" : "text-slate-300 hover:text-slate-600"
                      }`}
                    >
                      <Flag className="h-4 w-4" />
                    </button>
                  )}
                </div>

                {/* Input components */}
                {q.type === "mcq" && q.options && (
                  <div className="space-y-2 pt-1">
                    {q.options.map((opt, oIdx) => (
                      <label
                        key={oIdx}
                        className={`flex items-center gap-3 rounded-lg border p-2.5 text-xs font-medium cursor-pointer transition-colors ${
                          Number(userVal) === oIdx
                            ? "border-cyan-600 bg-cyan-50 text-cyan-950"
                            : "border-slate-200 hover:bg-slate-50 text-slate-700"
                        }`}
                      >
                        <input
                          type="radio"
                          name={qKey}
                          value={oIdx}
                          disabled={isSubmitted}
                          checked={Number(userVal) === oIdx}
                          onChange={() => handleAnswerChange(qKey, String(oIdx))}
                          className="h-4 w-4 text-cyan-600"
                        />
                        <span>{opt}</span>
                      </label>
                    ))}
                  </div>
                )}

                {q.type === "tfng" && (
                  <div className="grid grid-cols-3 gap-2 pt-1">
                    {["TRUE", "FALSE", "NOT GIVEN"].map(val => (
                      <button
                        key={val}
                        type="button"
                        disabled={isSubmitted}
                        onClick={() => handleAnswerChange(qKey, val)}
                        className={`rounded-lg border py-2 text-xs font-bold transition-all ${
                          userVal === val
                            ? "border-cyan-700 bg-cyan-700 text-white shadow-2xs"
                            : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                        }`}
                      >
                        {val}
                      </button>
                    ))}
                  </div>
                )}

                {(q.type === "completion" || q.type === "short") && (
                  <div className="pt-1">
                    <input
                      type="text"
                      disabled={isSubmitted}
                      placeholder="Type your answer here..."
                      value={userVal ?? ""}
                      onChange={e => handleAnswerChange(qKey, e.target.value)}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:border-cyan-600 focus:outline-hidden"
                    />
                  </div>
                )}

                {/* Submitted review item */}
                {isSubmitted && (
                  <div className="mt-3 flex items-center justify-between border-t border-slate-200/60 pt-2 text-xs">
                    <div>
                      {isCorrect ? (
                        <span className="flex items-center gap-1 font-bold text-emerald-700">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          Correct
                        </span>
                      ) : (
                        <span className="flex items-center gap-1 font-bold text-red-700">
                          <XCircle className="h-3.5 w-3.5" />
                          Incorrect (You wrote: {userVal || "Blank"})
                        </span>
                      )}
                    </div>
                    <span className="font-semibold text-slate-700">
                      Answer:{" "}
                      <span className="font-bold text-cyan-800">
                        {typeof q.answer === "number" && q.options
                          ? `${q.options[q.answer]}`
                          : String(q.answer)}
                      </span>
                    </span>
                  </div>
                )}
                {isSubmitted && q.explanation && (
                  <p className="mt-2 rounded-lg bg-cyan-50 p-2.5 text-xs leading-relaxed text-slate-700">
                    <strong>Explanation: </strong>{q.explanation}
                  </p>
                )}
              </div>
              </React.Fragment>
            );
          })}
        </div>

        {/* Section Navigation & Submission Action Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-200 pt-5 mt-4">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-600">
              Section {activePart + 1} of 4 • {currentPart.questions.filter((_, qIdx) => (userAnswers[`p${activePart}-q${qIdx}`] ?? "").trim() !== "").length}/10 answered
            </span>
            {submittedSections[activePart] && (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                <CheckCircle2 className="h-3 w-3" /> Section Submitted
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {activePart > 0 && (
              <button
                type="button"
                onClick={() => {
                  stopAllActiveMedia();
                  setActivePart(prev => prev - 1);
                  window.scrollTo({ top: 180, behavior: "smooth" });
                }}
                className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50 transition cursor-pointer shadow-2xs"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Previous Part {activePart}</span>
              </button>
            )}

            {activePart < test.parts.length - 1 && (
              <button
                type="button"
                onClick={() => {
                  stopAllActiveMedia();
                  setActivePart(prev => prev + 1);
                  window.scrollTo({ top: 180, behavior: "smooth" });
                }}
                className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50 transition cursor-pointer shadow-2xs"
              >
                <span>Next Part {activePart + 2}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            )}

            {activePart < test.parts.length - 1 ? (
              <button
                type="button"
                onClick={() => handleSectionSubmitAndNext(activePart)}
                className="flex items-center gap-2 rounded-xl bg-cyan-700 px-4 py-2.5 text-xs font-bold text-white hover:bg-cyan-800 shadow-sm transition cursor-pointer"
              >
                <span>Submit & Advance</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmit}
                className="flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-xs font-extrabold text-white hover:bg-emerald-700 shadow-md transition cursor-pointer"
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>Submit & Finish Test</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Global Navigator Matrix 1 - 40 */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
        <span className="mb-2 block text-[11px] font-bold uppercase tracking-wider text-slate-400">
          Listening Question Navigator (1–40)
        </span>
        <div className="vb-question-grid grid grid-cols-10 sm:grid-cols-20 gap-1.5">
          {Array.from({ length: 40 }).map((_, i) => {
            const pIdx = Math.floor(i / 10);
            const qIdx = i % 10;
            const key = `p${pIdx}-q${qIdx}`;
            const hasAnswer = (userAnswers[key] ?? "").trim() !== "";
            const isFlag = !!flagged[key];

            let btnStyle = "border-slate-200 bg-white text-slate-600 hover:bg-slate-100";
            if (isSubmitted) {
              const q = test.parts[pIdx].questions[qIdx];
              const correct = isAnswerCorrect(userAnswers[key], q.answer);
              btnStyle = correct
                ? "border-emerald-500 bg-emerald-500 text-white"
                : "border-red-400 bg-red-400 text-white";
            } else if (isFlag) {
              btnStyle = "border-amber-400 bg-amber-100 text-amber-900";
            } else if (hasAnswer) {
              btnStyle = "border-cyan-700 bg-cyan-700 text-white";
            }

            return (
              <button
                key={i}
                onClick={() => {
                  if (pIdx === activePart) {
                    document.getElementById(`lq-${i}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
                  } else {
                    pendingQuestionRef.current = i;
                    setActivePart(pIdx);
                  }
                }}
                aria-label={`Go to question ${i + 1}${hasAnswer ? ", answered" : ", unanswered"}${isFlag ? ", flagged for review" : ""}`}
                className={`min-h-9 rounded text-xs font-bold border transition-all ${btnStyle} ${
                  activePart === pIdx ? "ring-2 ring-cyan-300 ring-offset-1" : ""
                }`}
              >
                {i + 1}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

