import React, { useEffect, useState } from "react";
import { ReadingTest, ListeningTest, WritingTest, SpeakingTest } from "../types/ielts";
import { CheckCircle2, Loader2, BookOpen, Headphones, PenTool, Mic, AlertCircle } from "lucide-react";

interface Props {
  reading: ReadingTest;
  listening: ListeningTest;
  writing: WritingTest;
  speaking: SpeakingTest;
}

type ModelAnswers = {
  writingTask1: string;
  writingTask2: string;
  speakingPart1: string;
  speakingPart2: string;
  speakingPart3: string;
};

const readDraft = (key: string) => {
  try { return localStorage.getItem(key) || ""; } catch { return ""; }
};

export const AnswerReview: React.FC<Props> = ({ reading, listening, writing, speaking }) => {
  const [models, setModels] = useState<ModelAnswers | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    const generate = async () => {
      try {
        const response = await fetch("/api/generate-model-answers", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            writingTask1: writing.task1,
            writingTask1Type: writing.task1_type,
            writingVisual: writing.visual,
            writingTask2: writing.task2,
            speakingPart1: speaking.part1,
            speakingPart2: speaking.part2,
            speakingPart3: speaking.part3,
          }),
        });
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || "Model answers could not be generated.");
        if (!cancelled) setModels(data.modelAnswers);
      } catch (err: any) {
        if (!cancelled) setError(err?.message || "Model answers are temporarily unavailable.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    generate();
    return () => { cancelled = true; };
  }, [reading.id, listening.id, writing.id, speaking.id]);

  const answerText = (answer: string | number, options?: string[]) =>
    typeof answer === "number" && options ? options[answer] ?? String(answer) : String(answer);

  return (
    <div className="space-y-6 pb-10">
      <section className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
        <div className="flex items-center gap-3">
          <CheckCircle2 className="h-7 w-7 text-emerald-700" />
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wide text-emerald-800">All four skills completed</p>
            <h2 className="text-2xl font-black text-slate-900">Complete answer review</h2>
          </div>
        </div>
        <p className="mt-2 text-sm text-slate-700">Review every objective answer and compare your Writing and Speaking work with high-band model responses. Model responses are learning examples, not official or uniquely perfect answers.</p>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h3 className="mb-4 flex items-center gap-2 text-lg font-extrabold text-slate-900"><Headphones className="h-5 w-5 text-cyan-700" /> Listening — complete answer key</h3>
        {listening.parts.map((part, pIdx) => (
          <div key={part.part} className="mb-5 last:mb-0">
            <h4 className="mb-2 text-sm font-bold text-slate-800">Part {part.part}</h4>
            <ol className="space-y-2">
              {part.questions.map((q, qIdx) => (
                <li key={qIdx} className="rounded-lg bg-slate-50 p-3 text-sm">
                  <p className="font-medium text-slate-700">{pIdx * 10 + qIdx + 1}. {q.q}</p>
                  <p className="mt-1 font-bold text-cyan-800">Answer: {answerText(q.answer, q.options)}</p>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h3 className="mb-4 flex items-center gap-2 text-lg font-extrabold text-slate-900"><BookOpen className="h-5 w-5 text-blue-700" /> Reading — complete answer key</h3>
        {[
          { label: "Passage 1", start: 0, end: 14 },
          { label: "Passage 2", start: 14, end: 28 },
          { label: "Passage 3", start: 28, end: reading.questions.length },
        ].map((passage) => (
          <div key={passage.label} className="mb-5 last:mb-0">
            <h4 className="mb-3 rounded-lg bg-blue-50 px-3 py-2 text-sm font-extrabold text-blue-900">
              {passage.label} — answer key (Questions {passage.start + 1}–{Math.min(passage.end, reading.questions.length)})
            </h4>
            <ol className="space-y-2">
              {reading.questions.slice(passage.start, passage.end).map((q, localIdx) => {
                const idx = passage.start + localIdx;
                return (
                  <li key={idx} className="rounded-lg bg-slate-50 p-3 text-sm">
                    <p className="font-medium text-slate-700">{idx + 1}. {q.q}</p>
                    <p className="mt-1 font-bold text-blue-800">Answer: {answerText(q.answer, q.options)}</p>
                  </li>
                );
              })}
            </ol>
          </div>
        ))}
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h3 className="mb-4 flex items-center gap-2 text-lg font-extrabold text-slate-900"><PenTool className="h-5 w-5 text-violet-700" /> Writing — high-band model responses</h3>
        <div className="mb-4 rounded-xl bg-slate-50 p-4">
          <h4 className="font-bold text-slate-800">Task 1 prompt</h4>
          <p className="mt-1 whitespace-pre-wrap text-sm text-slate-700">{writing.task1}</p>
          <p className="mt-3 text-xs font-semibold text-slate-500">Your response</p>
          <p className="whitespace-pre-wrap text-sm text-slate-700">{readDraft(`ielts_writing_draft_t1_${writing.id}`) || "No saved response."}</p>
          <h4 className="mt-4 font-bold text-violet-800">Model response</h4>
          <p className="mt-2 whitespace-pre-wrap text-sm leading-7 text-slate-800">{models?.writingTask1 || (loading ? "Generating a model response…" : "Model response unavailable.")}</p>
        </div>
        <div className="rounded-xl bg-slate-50 p-4">
          <h4 className="font-bold text-slate-800">Task 2 prompt</h4>
          <p className="mt-1 whitespace-pre-wrap text-sm text-slate-700">{writing.task2}</p>
          <p className="mt-3 text-xs font-semibold text-slate-500">Your response</p>
          <p className="whitespace-pre-wrap text-sm text-slate-700">{readDraft(`ielts_writing_draft_t2_${writing.id}`) || "No saved response."}</p>
          <h4 className="mt-4 font-bold text-violet-800">Model response</h4>
          <p className="mt-2 whitespace-pre-wrap text-sm leading-7 text-slate-800">{models?.writingTask2 || (loading ? "Generating a model response…" : "Model response unavailable.")}</p>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h3 className="mb-4 flex items-center gap-2 text-lg font-extrabold text-slate-900"><Mic className="h-5 w-5 text-emerald-700" /> Speaking — model answers for all three parts</h3>
        {loading && <p className="mb-3 flex items-center gap-2 text-sm text-slate-500"><Loader2 className="h-4 w-4 animate-spin" /> Preparing high-band model responses…</p>}
        {error && <p className="mb-3 flex items-center gap-2 rounded-lg bg-amber-50 p-3 text-sm text-amber-800"><AlertCircle className="h-4 w-4" /> {error}</p>}
        <div className="space-y-4">
          <div className="rounded-xl bg-slate-50 p-4">
            <h4 className="font-bold text-slate-800">Part 1 — Interview</h4>
            {speaking.part1.map((q, i) => <p key={i} className="mt-2 text-sm text-slate-700"><span className="font-semibold">{q}</span><br />{models?.speakingPart1?.split("\n\n")[i] || (loading ? "Preparing answer…" : "Model answer unavailable.")}</p>)}
          </div>
          <div className="rounded-xl bg-slate-50 p-4">
            <h4 className="font-bold text-slate-800">Part 2 — Cue card</h4>
            <p className="mt-2 whitespace-pre-wrap text-sm text-slate-700">{speaking.part2}</p>
            <p className="mt-3 whitespace-pre-wrap text-sm leading-7 text-slate-800">{models?.speakingPart2 || (loading ? "Preparing answer…" : "Model answer unavailable.")}</p>
          </div>
          <div className="rounded-xl bg-slate-50 p-4">
            <h4 className="font-bold text-slate-800">Part 3 — Discussion</h4>
            {speaking.part3.map((q, i) => <p key={i} className="mt-2 text-sm text-slate-700"><span className="font-semibold">{q}</span><br />{models?.speakingPart3?.split("\n\n")[i] || (loading ? "Preparing answer…" : "Model answer unavailable.")}</p>)}
          </div>
        </div>
      </section>
    </div>
  );
};
