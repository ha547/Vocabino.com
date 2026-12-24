import React, { useState } from "react";
import { Download, CheckCircle2, Loader2, WifiOff, Smartphone, Monitor } from "lucide-react";

export const OfflineDownloadButton: React.FC = () => {
  const [busy, setBusy] = useState(false);
  const [saved, setSaved] = useState(false);
  const [progress, setProgress] = useState({ done: 0, total: 0, failed: 0 });
  const [message, setMessage] = useState("");

  const downloadPack = async () => {
    if (!("serviceWorker" in navigator) || !("caches" in window)) {
      setMessage("Offline downloads are not supported in this browser. Please use an up-to-date Chrome, Edge or Safari browser.");
      return;
    }

    setBusy(true);
    setSaved(false);
    setProgress({ done: 0, total: 0, failed: 0 });
    setMessage("Preparing the complete Vocabino study library…");

    try {
      const registration = await navigator.serviceWorker.ready;
      const worker = registration.active;
      if (!worker) throw new Error("Vocabino's offline service is not ready. Refresh the page and try again.");

      const channel = new MessageChannel();
      channel.port1.onmessage = event => {
        const data = event.data as {
          type?: string;
          done?: number;
          total?: number;
          failed?: number;
          message?: string;
        };

        if (data.type === "progress") {
          setProgress({
            done: data.done || 0,
            total: data.total || 0,
            failed: data.failed || 0,
          });
          setMessage(`Saving your study library… ${data.done || 0} of ${data.total || 0}`);
        } else if (data.type === "complete") {
          setProgress({
            done: data.done || data.total || 0,
            total: data.total || 0,
            failed: 0,
          });
          setSaved(true);
          setBusy(false);
          setMessage("All listed Vocabino lessons and app resources are saved on this device. You can now study offline.");
          channel.port1.close();
        } else if (data.type === "error") {
          setProgress(prev => ({
            ...prev,
            done: data.done ?? prev.done,
            total: data.total ?? prev.total,
            failed: data.failed ?? prev.failed,
          }));
          setBusy(false);
          setMessage(data.message || "The offline download was incomplete. Please reconnect and try again.");
          channel.port1.close();
        }
      };

      worker.postMessage({ type: "DOWNLOAD_OFFLINE_PACK" }, [channel.port2]);
    } catch (error) {
      setBusy(false);
      setMessage(error instanceof Error ? error.message : "Unable to prepare offline resources.");
    }
  };

  const percentage = progress.total > 0
    ? Math.round((progress.done / progress.total) * 100)
    : 0;

  return (
    <section className="mb-4 flex flex-col gap-3 rounded-2xl border border-blue-200 bg-gradient-to-r from-blue-50 via-white to-indigo-50 p-3 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:px-4">
      <div className="flex min-w-0 items-start gap-3">
        <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-900 text-white">
          <WifiOff className="h-4 w-4" />
        </span>
        <div className="min-w-0">
          <p className="text-sm font-extrabold text-slate-900">Download Vocabino for offline study</p>
          <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
            Save Reading passages, Listening scripts, Writing tasks, Speaking prompts and the app resources on this device. Works on supported PCs, laptops, tablets and phones. Download once on every device you want to use offline.
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-semibold text-slate-500">
            <span className="inline-flex items-center gap-1"><Monitor className="h-3 w-3" /> PC / Laptop</span>
            <span className="inline-flex items-center gap-1"><Smartphone className="h-3 w-3" /> Phone / Tablet</span>
          </div>
          <p className="mt-2 text-[11px] leading-relaxed text-slate-500">
            Listening audio is currently spoken by your device's text-to-speech voice. Offline playback depends on an offline English voice being installed; separate recorded MP3 tracks are not currently part of the library.
          </p>
          {message && (
            <p className={`mt-2 text-xs font-semibold ${saved ? "text-emerald-700" : "text-blue-800"}`} role="status" aria-live="polite">
              {message}
            </p>
          )}
          {busy && progress.total > 0 && (
            <div className="mt-2 max-w-sm">
              <div className="mb-1 flex justify-between text-[10px] font-bold text-blue-800">
                <span>Offline download</span>
                <span>{percentage}%</span>
              </div>
              <div
                className="h-2 w-full overflow-hidden rounded-full bg-blue-100"
                role="progressbar"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={percentage}
                aria-label="Offline download progress"
              >
                <div className="h-full rounded-full bg-blue-700 transition-all" style={{ width: `${percentage}%` }} />
              </div>
            </div>
          )}
        </div>
      </div>
      <button
        type="button"
        onClick={downloadPack}
        disabled={busy}
        className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-900 px-4 py-3 text-xs font-extrabold text-white shadow-sm transition hover:bg-blue-800 disabled:cursor-wait disabled:opacity-70"
      >
        {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : saved ? <CheckCircle2 className="h-4 w-4" /> : <Download className="h-4 w-4" />}
        {busy ? "Saving library…" : saved ? "Saved on this device" : "Download offline pack"}
      </button>
    </section>
  );
};
