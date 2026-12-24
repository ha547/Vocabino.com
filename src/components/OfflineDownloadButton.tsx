import React, { useState } from "react";
import { Download, CheckCircle2, Loader2, WifiOff } from "lucide-react";

export const OfflineDownloadButton: React.FC = () => {
  const [busy, setBusy] = useState(false);
  const [saved, setSaved] = useState(false);
  const [progress, setProgress] = useState({ done: 0, total: 0 });
  const [message, setMessage] = useState("");

  const downloadPack = async () => {
    if (!("serviceWorker" in navigator)) {
      setMessage("Offline downloads are not supported by this browser. Try the latest Chrome, Edge or Safari.");
      return;
    }
    setBusy(true);
    setSaved(false);
    setMessage("Preparing your offline library…");
    try {
      const registration = await navigator.serviceWorker.ready;
      const worker = registration.active;
      if (!worker) throw new Error("Vocabino's offline service is not ready. Refresh and try again.");
      const channel = new MessageChannel();
      channel.port1.onmessage = event => {
        const data = event.data as { type?: string; done?: number; total?: number; message?: string };
        if (data.type === "progress") {
          setProgress({ done: data.done || 0, total: data.total || 0 });
          setMessage(`Saving learning resources… ${data.done || 0} of ${data.total || 0}`);
        } else if (data.type === "complete") {
          setProgress({ done: data.total || 0, total: data.total || 0 });
          setSaved(true);
          setBusy(false);
          setMessage("Your Vocabino study library is ready on this device.");
          channel.port1.close();
        } else if (data.type === "error") {
          setBusy(false);
          setMessage(data.message || "The offline download could not be completed. Please try again.");
          channel.port1.close();
        }
      };
      worker.postMessage({ type: "DOWNLOAD_OFFLINE_PACK" }, [channel.port2]);
    } catch (error) {
      setBusy(false);
      setMessage(error instanceof Error ? error.message : "Unable to prepare offline resources.");
    }
  };

  return (
    <section className="mb-4 flex flex-col gap-2 rounded-2xl border border-blue-200 bg-gradient-to-r from-blue-50 via-white to-indigo-50 p-3 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:px-4">
      <div className="flex items-start gap-3">
        <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-900 text-white">
          <WifiOff className="h-4 w-4" />
        </span>
        <div>
          <p className="text-sm font-extrabold text-slate-900">Study offline on this device</p>
          <p className="text-xs leading-relaxed text-slate-600">Save Reading, Listening scripts, Writing and Speaking practice for use without internet. Download separately on each device. Listening speech uses your device voice; offline playback depends on an offline voice being installed.</p>
          {message && <p className={`mt-1 text-xs font-semibold ${saved ? "text-emerald-700" : "text-blue-800"}`} role="status" aria-live="polite">{message}</p>}
          {busy && progress.total > 0 && <div className="mt-2 h-1.5 w-full max-w-xs overflow-hidden rounded-full bg-blue-100"><div className="h-full rounded-full bg-blue-700 transition-all" style={{ width: `${Math.round((progress.done / progress.total) * 100)}%` }} /></div>}
        </div>
      </div>
      <button type="button" onClick={downloadPack} disabled={busy} className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-900 px-4 py-2.5 text-xs font-extrabold text-white shadow-sm transition hover:bg-blue-800 disabled:cursor-wait disabled:opacity-70">
        {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : saved ? <CheckCircle2 className="h-4 w-4" /> : <Download className="h-4 w-4" />}
        {busy ? "Saving…" : saved ? "Saved for offline" : "Download offline pack"}
      </button>
    </section>
  );
};
