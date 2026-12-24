import express from "express";
import {
  evaluateSpeakingWithBrain,
  evaluateWritingWithBrain,
} from "./src/utils/ieltsBrain";


const app = express();
const PORT = Number(process.env.PORT) || 3000;

const GROQ_API_URL = "https://api.groq.com/openai/v1";
const GROQ_MODEL = "llama-3.3-70b-versatile";
const GROQ_WHISPER_MODEL = "whisper-large-v3";

// Per-isolate emergency guard. Cloudflare WAF rate-limit rules should remain the
// primary edge control because Worker isolates do not share this in-memory map.
const apiRateBuckets = new Map<string, { windowStart: number; count: number }>();
app.use("/api", (req, res, next) => {
  if (req.method !== "POST") return next();
  const clientIp = req.get("cf-connecting-ip") || req.ip || "unknown";
  const key = `${clientIp}:${req.path}`;
  const now = Date.now();
  const requestWeight = req.path === "/transcribe-and-evaluate-audio" ? 2 : 1;
  const bucket = apiRateBuckets.get(key);
  if (!bucket || now - bucket.windowStart >= 60_000) {
    apiRateBuckets.set(key, { windowStart: now, count: requestWeight });
  } else if (bucket.count + requestWeight > 60) {
    res.setHeader("Retry-After", "60");
    return res.status(429).json({ error: "Too many requests. Please wait one minute and try again." });
  } else {
    bucket.count += requestWeight;
  }
  if (apiRateBuckets.size > 5000) {
    for (const [bucketKey, value] of apiRateBuckets) {
      if (now - value.windowStart >= 60_000) apiRateBuckets.delete(bucketKey);
    }
    while (apiRateBuckets.size > 5000) {
      const oldestKey = apiRateBuckets.keys().next().value;
      if (oldestKey === undefined) break;
      apiRateBuckets.delete(oldestKey);
    }
  }
  next();
});

app.use(express.json({ limit: "12mb", strict: true }));
app.use(express.urlencoded({ extended: true, limit: "12mb", parameterLimit: 100 }));

function isBoundedString(value: unknown, maxLength: number): value is string {
  return typeof value === "string" && value.length <= maxLength;
}

function validDuration(value: unknown): boolean {
  return typeof value === "number" && Number.isFinite(value) && value >= 0 && value <= 900;
}

function validSpeakingPart(value: unknown): boolean {
  return value === 1 || value === 2 || value === 3;
}

// ---------------------------------------------------------
// GROQ HELPERS
// ---------------------------------------------------------

let groqAccessDenied = false;

function isGroqAvailable(): boolean {
  if (groqAccessDenied) return false;

  const apiKey = process.env.GROQ;

  return !!apiKey && apiKey !== "MY_GROQ_API_KEY";
}

function markGroqDenied() {
  groqAccessDenied = true;
}

async function groqChat(prompt: string): Promise<string | null> {
  if (!isGroqAvailable()) {
    return null;
  }

  const apiKey = process.env.GROQ;

  try {
    const response = await fetch(`${GROQ_API_URL}/chat/completions`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: GROQ_MODEL,
        messages: [
          {
            role: "user",
            content: prompt,
          },
        ],
        temperature: 0.2,
        response_format: {
          type: "json_object",
        },
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();

      console.error("Groq API error:", response.status, errorText);

      if (response.status === 401 || response.status === 403) {
        markGroqDenied();
      }

      return null;
    }

    const data = await response.json();

    return data?.choices?.[0]?.message?.content || null;
  } catch (error) {
    console.error("Groq request failed:", error);
    return null;
  }
}

// ---------------------------------------------------------
// HEALTH CHECK
// ---------------------------------------------------------

app.get("/api/health", (req, res) => {
  const groqReady = isGroqAvailable();

  res.json({
    status: "ok",
    groqConfigured: groqReady,
    groqAccessDenied,
    port: PORT,
  });
});

// ---------------------------------------------------------
// 1. IELTS WRITING ANALYSIS
// ---------------------------------------------------------

app.post("/api/analyze-writing", async (req, res) => {
  try {
    if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
      return res.status(400).json({ error: "Request body must be a JSON object." });
    }
    const {
      task = 2,
      question = "Writing Task Prompt",
      answer = "",
      visualDescription,
    } = req.body;

    if ((task !== 1 && task !== 2) ||
        !isBoundedString(question, 4000) ||
        !isBoundedString(answer, 16000) ||
        (visualDescription !== undefined && visualDescription !== null && !isBoundedString(visualDescription, 6000))) {
      return res.status(400).json({ error: "Invalid writing request. Check task, prompt and answer lengths." });
    }

    const cleanAnswer = answer.trim();

    const words = cleanAnswer
      .split(/\s+/)
      .filter(Boolean);

    const wordCount = words.length;

    const minWords = task === 1 ? 150 : 250;

    const wordCountStatus =
      wordCount === 0
        ? "none"
        : wordCount < minWords
          ? "insufficient"
          : wordCount < minWords + 50
            ? "adequate"
            : "good";

    if (wordCount === 0) {
      const zeroResult = evaluateWritingWithBrain({
        task,
        question,
        answer: "",
      });

      return res.json({
        analysis: zeroResult,
        wordCount: 0,
        wordCountStatus: "none",
        isAiPowered: false,
      });
    }

    if (wordCount < 35) {
      const fragmentResult = evaluateWritingWithBrain({
        task,
        question,
        answer: cleanAnswer,
        visualDescription,
      });

      return res.json({
        analysis: fragmentResult,
        wordCount,
        wordCountStatus,
        isAiPowered: false,
      });
    }

    const prompt = `You are an AI IELTS Academic Writing feedback assistant. You are not an IELTS examiner and must not claim examiner credentials, official status or affiliation with an IELTS test provider.

Evaluate this candidate response using publicly available IELTS band descriptors with PRECISE half-band differentiation.

CRITICAL SCORING RULES:

- If the response is blank or unrelated: award Band 0.0.
- If underlength (<70 words): award Band 2.0-3.5.
- For substantive attempts, evaluate with exact half-band precision.
- Allowed bands:
4.0, 4.5, 5.0, 5.5, 6.0, 6.5, 7.0, 7.5, 8.0, 8.5, 9.0.
- NEVER default to 5.5 or 6.5.
- Base scoring directly on Task Achievement / Task Response, Coherence & Cohesion, Lexical Resource, and Grammatical Range & Accuracy.

TASK TYPE:
Academic Writing Task ${task}
(${task === 1
    ? "Report / Visual Summary, minimum 150 words"
    : "Essay / Argumentative, minimum 250 words"})

PROMPT:
${question}

${visualDescription
    ? `VISUAL DATA CONTEXT:
${visualDescription}`
    : ""}

CANDIDATE RESPONSE:
${cleanAnswer}

CANDIDATE WORD COUNT:
${wordCount} words

MINIMUM REQUIRED:
${minWords} words

Return valid JSON with this exact structure:

{
  "estimatedBand": "string",
  "bandCategory": "string",
  "taskScore": {
    "band": "string",
    "feedback": "Detailed criterion-based feedback"
  },
  "coherenceScore": {
    "band": "string",
    "feedback": "Detailed comments on paragraphing, logical progression and linking"
  },
  "lexicalScore": {
    "band": "string",
    "feedback": "Detailed comments on vocabulary range, collocations, precision and spelling"
  },
  "grammarScore": {
    "band": "string",
    "feedback": "Detailed comments on sentence variety, complex structures and error frequency"
  },
  "corrections": [
    {
      "original": "flawed phrase or sentence",
      "corrected": "improved natural academic version",
      "explanation": "why this correction was made"
    }
  ],
  "strengths": [
    "strength 1",
    "strength 2"
  ],
  "nextSteps": [
    "actionable advice 1",
    "actionable advice 2",
    "actionable advice 3",
    "actionable advice 4",
    "actionable advice 5"
  ]
}

Return ONLY raw JSON.`;

    const responseText = await groqChat(prompt);

    if (responseText) {
      try {
        const parsed = JSON.parse(responseText);

        return res.json({
          analysis: parsed,
          wordCount,
          wordCountStatus,
          isAiPowered: true,
        });
      } catch (parseError) {
        console.error("Groq JSON parse error:", parseError);
      }
    }

    const brainResult = evaluateWritingWithBrain({
      task,
      question,
      answer: cleanAnswer,
      visualDescription,
    });

    return res.json({
      analysis: brainResult,
      wordCount,
      wordCountStatus,
      isAiPowered: false,
    });
  } catch (err: any) {
    console.error("Error analyzing writing:", err);

    res.status(500).json({
      error:
        "Failed to analyze writing response.",
    });
  }
});

// ---------------------------------------------------------
// 2. IELTS SPEAKING ANALYSIS
// ---------------------------------------------------------

app.post("/api/analyze-speaking", async (req, res) => {
  try {
    if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
      return res.status(400).json({ error: "Request body must be a JSON object." });
    }
    const {
      question = "IELTS Speaking Prompt",
      transcript = "",
      durationSeconds = 0,
      part = 2,
    } = req.body;

    if (!isBoundedString(question, 4000) ||
        !isBoundedString(transcript, 16000) ||
        !validDuration(durationSeconds) ||
        !validSpeakingPart(part)) {
      return res.status(400).json({ error: "Invalid speaking request. Check prompt, transcript, duration and part." });
    }

    const cleanTranscript = transcript.trim();

    const words = cleanTranscript
      .split(/\s+/)
      .filter(Boolean);

    const wordCount = words.length;

    if (wordCount === 0) {
      const zeroResult = evaluateSpeakingWithBrain({
        question,
        transcript: "",
        durationSeconds: 0,
        part,
      });

      return res.json({
        analysis: zeroResult,
        transcript: "",
        isAiPowered: false,
      });
    }

    if (wordCount < 15) {
      const fragmentResult = evaluateSpeakingWithBrain({
        question,
        transcript: cleanTranscript,
        durationSeconds,
        part,
      });

      return res.json({
        analysis: fragmentResult,
        transcript: cleanTranscript,
        isAiPowered: false,
      });
    }

    const prompt = `You are an AI speaking-feedback assistant. You are not an IELTS examiner and must not claim official status.

Evaluate this candidate's Part ${part} speech response transcript according to IELTS assessment criteria.

Use PRECISE half-band differentiation.

CRITICAL SCORING RULES:

- Empty/non-attempt: Band 0.0.
- Very brief response: Band 1.0–3.0.
- Legitimate spoken attempts must receive precise half-bands.
- Allowed bands:
4.0, 4.5, 5.0, 5.5, 6.0, 6.5, 7.0, 7.5, 8.0, 8.5, 9.0.
- NEVER automatically give 5.5.
- High lexical variety, multi-clause syntax, clear discourse markers and strong fluency should be rewarded appropriately.

QUESTION / CUE CARD:
${question}

CANDIDATE TRANSCRIPT:
${cleanTranscript}

WORD COUNT:
${wordCount}

Return valid JSON with this exact structure:

{
  "estimatedBand": "string",
  "bandCategory": "string",
  "fluencyScore": {
    "band": "string",
    "feedback": "Detailed observations on speech flow, continuity and connectors"
  },
  "lexicalScore": {
    "band": "string",
    "feedback": "Observations on vocabulary richness, collocations and idiomatic phrases"
  },
  "grammarScore": {
    "band": "string",
    "feedback": "Observations on clause complexity, tense consistency and structural range"
  },
  "pronunciationScore": {
    "band": "string",
    "feedback": "Observations on phrasing, rhythm and natural sentence stress"
  },
  "corrections": [
    {
      "original": "spoken error or unidiomatic phrase",
      "corrected": "natural native-like version",
      "explanation": "rule or natural phrasing note"
    }
  ],
  "strengths": [
    "strength 1",
    "strength 2"
  ],
  "nextSteps": [
    "actionable practice tip 1",
    "actionable practice tip 2",
    "actionable practice tip 3",
    "actionable practice tip 4",
    "actionable practice tip 5"
  ]
}

Return ONLY raw JSON.`;

    const responseText = await groqChat(prompt);

    if (responseText) {
      try {
        const parsed = JSON.parse(responseText);

        return res.json({
          analysis: parsed,
          transcript: cleanTranscript,
          isAiPowered: true,
        });
      } catch (parseError) {
        console.error("Groq speaking JSON parse error:", parseError);
      }
    }

    const brainResult = evaluateSpeakingWithBrain({
      question,
      transcript: cleanTranscript,
      durationSeconds,
      part,
    });

    return res.json({
      analysis: brainResult,
      transcript: cleanTranscript,
      isAiPowered: false,
    });
  } catch (err: any) {
    console.error("Error analyzing speaking:", err);

    res.status(500).json({
      error:
        "Failed to analyze speaking response.",
    });
  }
});

// ---------------------------------------------------------
// 3. AUDIO TRANSCRIPTION + SPEAKING EVALUATION
// ---------------------------------------------------------

app.post("/api/transcribe-and-evaluate-audio", async (req, res) => {
  try {
    if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
      return res.status(400).json({ error: "Request body must be a JSON object." });
    }
    const {
      audioBase64,
      mimeType = "audio/webm",
      question = "IELTS Speaking Prompt",
      browserTranscript = "",
      durationSeconds = 0,
      part = 2,
    } = req.body;

    if (!isBoundedString(question, 4000) ||
        !isBoundedString(browserTranscript, 16000) ||
        !validDuration(durationSeconds) ||
        !validSpeakingPart(part) ||
        !isBoundedString(mimeType, 100) ||
        (audioBase64 !== undefined && !isBoundedString(audioBase64, 10_500_000))) {
      return res.status(400).json({ error: "Invalid audio evaluation request or payload too large." });
    }
    const allowedAudioTypes = ["audio/webm", "audio/wav", "audio/x-wav", "audio/mpeg", "audio/mp3", "audio/ogg", "audio/mp4", "audio/flac", "audio/aac"];
    if (audioBase64 && !allowedAudioTypes.includes(mimeType.split(";")[0].toLowerCase())) {
      return res.status(415).json({ error: "Unsupported audio format." });
    }

    const cleanBase64Audio = typeof audioBase64 === "string"
      ? audioBase64.replace(/^data:audio\/[a-zA-Z0-9.+_-]+(?:;codecs=[^;,]+)?;base64,/i, "")
      : "";
    if (cleanBase64Audio && (!/^[A-Za-z0-9+/]*={0,2}$/.test(cleanBase64Audio) || cleanBase64Audio.length % 4 === 1)) {
      return res.status(400).json({ error: "Audio data must be valid base64." });
    }
    const padding = cleanBase64Audio.endsWith("==") ? 2 : cleanBase64Audio.endsWith("=") ? 1 : 0;
    const decodedAudioBytes = Math.floor(cleanBase64Audio.length * 3 / 4) - padding;
    if (decodedAudioBytes > 7_500_000) {
      return res.status(413).json({ error: "Audio recording exceeds the 7.5 MB limit." });
    }

    const cleanTranscript = browserTranscript.trim();
    const hasAudio = cleanBase64Audio.length > 0;

    if (!hasAudio && !cleanTranscript) {
      const zeroResult = evaluateSpeakingWithBrain({
        question,
        transcript: "",
        durationSeconds: 0,
        part,
      });

      return res.json({
        success: true,
        transcript: "",
        analysis: zeroResult,
        isAiPowered: false,
        evaluationMode: "no-attempt-detected",
      });
    }

    let candidateTranscript = cleanTranscript;

    if (isGroqAvailable() && hasAudio) {
      try {
        const audioBuffer = Buffer.from(cleanBase64Audio, "base64");

        const baseMimeType = mimeType.split(";")[0].toLowerCase();
        const extension =
          baseMimeType.includes("webm") ? "webm" :
          baseMimeType.includes("wav") ? "wav" :
          baseMimeType.includes("mpeg") || baseMimeType.includes("mp3") ? "mp3" :
          baseMimeType.includes("mp4") || baseMimeType.includes("aac") ? "m4a" :
          baseMimeType.includes("flac") ? "flac" :
          baseMimeType.includes("ogg") ? "ogg" : "webm";

        const audioBlob = new Blob(
          [audioBuffer],
          {
            type: mimeType || "audio/webm",
          }
        );

        const formData = new FormData();

        formData.append(
          "file",
          audioBlob,
          `recording.${extension}`
        );

        formData.append(
          "model",
          GROQ_WHISPER_MODEL
        );

        formData.append(
          "language",
          "en"
        );

        formData.append(
          "response_format",
          "json"
        );

        const transcriptionResponse = await fetch(
          `${GROQ_API_URL}/audio/transcriptions`,
          {
            method: "POST",
            headers: {
              Authorization:
                `Bearer ${process.env.GROQ}`,
            },
            body: formData,
          }
        );

        if (!transcriptionResponse.ok) {
          const errorText =
            await transcriptionResponse.text();

          console.error(
            "Groq transcription error:",
            transcriptionResponse.status,
            errorText
          );

          if (
            transcriptionResponse.status === 401 ||
            transcriptionResponse.status === 403
          ) {
            markGroqDenied();
          }
        } else {
          const transcription =
            await transcriptionResponse.json();

          candidateTranscript =
            (transcription?.text || "").trim();
        }
      } catch (transcriptionError) {
        console.error(
          "Groq audio transcription failed:",
          transcriptionError
        );
      }
    }

    // Never fabricate a transcript when speech recognition fails. Only evaluate
    // words actually captured from the candidate's recording or transcript.

    if (
      candidateTranscript &&
      isGroqAvailable()
    ) {
      const prompt = `You are an AI speaking-feedback assistant. You are not an IELTS examiner and must not claim certification or official status.

Evaluate this candidate's spoken response using publicly available IELTS Speaking assessment criteria.

CRITICAL SCORING RULES:

1. If there is no meaningful speech: Band 0.0.
2. If the candidate spoke only 1–8 words: Band 1.0–2.0.
3. If the candidate spoke 9–25 words: Band 2.5–3.5.
4. For substantive speech, use precise half-band increments:
4.0, 4.5, 5.0, 5.5, 6.0, 6.5, 7.0, 7.5, 8.0, 8.5, 9.0.
5. Do not automatically assign 5.5.
6. Evaluate fluency, lexical resource, grammar and pronunciation-related evidence available from the transcript.

QUESTION:
${question}

CANDIDATE TRANSCRIPT:
${candidateTranscript}

WORD COUNT:
${candidateTranscript
    .split(/\s+/)
    .filter(Boolean)
    .length}

Return valid JSON with this exact structure:

{
  "transcript": "verbatim transcription",
  "estimatedBand": "string",
  "bandCategory": "string",
  "fluencyScore": {
    "band": "string",
    "feedback": "detailed fluency and coherence commentary"
  },
  "lexicalScore": {
    "band": "string",
    "feedback": "detailed vocabulary commentary"
  },
  "grammarScore": {
    "band": "string",
    "feedback": "detailed grammar commentary"
  },
  "pronunciationScore": {
    "band": "string",
    "feedback": "detailed pronunciation-related commentary based on available evidence"
  },
  "corrections": [
    {
      "original": "spoken error",
      "corrected": "natural native version",
      "explanation": "explanation"
    }
  ],
  "strengths": [
    "strength 1",
    "strength 2"
  ],
  "nextSteps": [
    "actionable tip 1",
    "actionable tip 2",
    "actionable tip 3",
    "actionable tip 4"
  ]
}

Return ONLY raw JSON.`;

      const responseText =
        await groqChat(prompt);

      if (responseText) {
        try {
          const parsed =
            JSON.parse(responseText);

          return res.json({
            success: true,
            transcript:
              parsed.transcript ||
              candidateTranscript,
            analysis: parsed,
            isAiPowered: true,
            evaluationMode:
              "groq-whisper-and-ai-analysis",
          });
        } catch (parseError) {
          console.error(
            "Groq audio evaluation JSON parse error:",
            parseError
          );
        }
      }
    }

    const brainAnalysis =
      evaluateSpeakingWithBrain({
        question,
        transcript: candidateTranscript,
        durationSeconds:
          Math.max(durationSeconds, 1),
        part,
      });

    return res.json({
      success: true,
      transcript: candidateTranscript,
      analysis: brainAnalysis,
      isAiPowered: false,
      evaluationMode:
        "automated-practice-feedback",
    });
  } catch (err: any) {
    console.error(
      "Error in transcribe-and-evaluate-audio:",
      err
    );

    res.status(500).json({
      error: "Failed to process audio recording.",
    });
  }
});

// ---------------------------------------------------------
// FOUR-SKILL MODEL ANSWERS (post-submission learning review)
// ---------------------------------------------------------
app.post("/api/generate-model-answers", async (req, res) => {
  try {
    const body = req.body;
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return res.status(400).json({ error: "A valid model-answer request is required." });
    }
    const { writingTask1, writingTask1Type, writingVisual, writingTask2, speakingPart1, speakingPart2, speakingPart3 } = body;
    const validPrompt = (value: unknown, max = 4000) => typeof value === "string" && value.trim().length > 0 && value.length <= max;
    if (!validPrompt(writingTask1) || !validPrompt(writingTask2) ||
        !validPrompt(speakingPart2) || !Array.isArray(speakingPart1) ||
        !Array.isArray(speakingPart3) || speakingPart1.length > 12 || speakingPart3.length > 12 ||
        !speakingPart1.every((q: unknown) => validPrompt(q, 1000)) ||
        !speakingPart3.every((q: unknown) => validPrompt(q, 1000))) {
      return res.status(400).json({ error: "One or more test prompts are invalid." });
    }
    if (!isGroqAvailable()) {
      return res.status(503).json({ error: "Model answers are temporarily unavailable. Please try again later." });
    }
    const prompt = `Create high-quality IELTS Academic model responses for the exact prompts below. These are illustrative high-band learning examples, not official answers and not the only acceptable responses.
Writing Task 1: write at least 150 words, accurately describe only the supplied visual information, include a clear overview, and do not invent data. Task type: ${String(writingTask1Type || "Academic Task 1")}. Visual data: ${JSON.stringify(writingVisual ?? null)}. Prompt: ${writingTask1}
Writing Task 2: write at least 250 words, directly address every part of the question, develop a clear position, and use natural academic language. Prompt: ${writingTask2}
Speaking Part 1: provide one natural, personal-sounding but non-fabricated sample answer for EACH question, about 2–4 sentences each. Questions: ${JSON.stringify(speakingPart1)}
Speaking Part 2: write a coherent spoken-style response suitable for approximately 1–2 minutes, covering all cue-card bullets. Cue card: ${speakingPart2}
Speaking Part 3: provide one developed spoken response for EACH question, about 4–6 sentences each, with reasons and examples. Questions: ${JSON.stringify(speakingPart3)}
Return only valid JSON with exactly these string properties: writingTask1, writingTask2, speakingPart1, speakingPart2, speakingPart3. Separate each Part 1 and Part 3 answer with exactly one blank line. Do not omit any prompt.`;
    const raw = await groqChat(prompt);
    if (!raw) return res.status(502).json({ error: "The model-answer service did not return a response. Please retry." });
    let modelAnswers: any;
    try { modelAnswers = JSON.parse(raw); } catch {
      return res.status(502).json({ error: "The model-answer service returned an unreadable response. Please retry." });
    }
    const required = ["writingTask1", "writingTask2", "speakingPart1", "speakingPart2", "speakingPart3"];
    if (!required.every(key => typeof modelAnswers[key] === "string" && modelAnswers[key].trim())) {
      return res.status(502).json({ error: "The model-answer response was incomplete. Please retry." });
    }
    return res.json({ modelAnswers, isAiGenerated: true, isOfficial: false });
  } catch (error) {
    console.error("Model answer generation failed:", error);
    return res.status(500).json({ error: "Could not generate model answers." });
  }
});

// Return safe client errors for malformed or oversized request bodies.
app.use((err: any, _req: any, res: any, _next: any) => {
  if (err?.type === "entity.too.large") {
    return res.status(413).json({ error: "Request payload is too large." });
  }
  if (err instanceof SyntaxError && "body" in err) {
    return res.status(400).json({ error: "Request body must contain valid JSON." });
  }
  console.error("Unhandled API middleware error:", err);
  return res.status(500).json({ error: "An unexpected server error occurred." });
});

// ---------------------------------------------------------

export { app };
