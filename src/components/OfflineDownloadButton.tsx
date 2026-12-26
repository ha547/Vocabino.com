import React, { useCallback, useEffect, useState } from "react";
import { Download, CheckCircle2, Loader2, WifiOff, Smartphone, Monitor, RefreshCw } from "lucide-react";

type OfflineStatus = "checking" | "not-downloaded" | "update-available" | "up-to-date" | "incomplete" | "error";

export const OfflineDownloadButton: React.FC = () => {
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState<OfflineStatus>("checking");
  const [progress, setProgress] = useState({ done: 0, total: 0, failed: 0 });
  const [message, setMessage] = useState("");

  const askWorker = useCallback(async (type: "CHECK_OFFLINE_STATUS" | "DOWNLOAD_OFFLINE_PACK") => {
    if (!("serviceWorker" in navigator) || !("caches" in window)) {
      throw new Error("Offline downloads are not supported in this browser. Please use an up-to-date Chrome, Edge or Safari browser.");
    }

    const registration = await navigator.serviceWorker.ready;
    await registration.update().catch(() => undefined);
    const worker = registration.active;
    if (!worker) throw new Error("Vocabino's offline service is not ready. Refresh the page and try again.");

    return new Promise<any>((resolve, reject) => {
      const channel = new MessageChannel();
      const startTimeout = () => window.setTimeout(() => {
        channel.port1.close();
        reject(new Error("Vocabino did not respond. Please refresh the page and try again."));
      }, 120000);
      let timeout = startTimeout();

      channel.port1.onmessage = event => {
        const data = event.data as {
          type?: string;
          status?: OfflineStatus;
          done?: number;
          total?: number;
          failed?: number;
          message?: string;
        };

        if (data.type === "progress") {
          // Downloads may legitimately last several minutes. Fail only after inactivity.
          window.clearTimeout(timeout);
          timeout = startTimeout();
          setProgress({ done: data.done || 0, total: data.total || 0, failed: data.failed || 0 });
          setMessage(`Saving your offline library… ${data.done || 0} of ${data.total || 0}`);
          return;
        }

        if (data.type === "offline-status") {
          window.clearTimeout(timeout);
          channel.port1.close();
          resolve(data);
        } else if (data.type === "complete" || data.type === "already-current") {
          window.clearTimeout(timeout);
          channel.port1.close();
          resolve(data);
        } else if (data.type === "error") {
          window.clearTimeout(timeout);
          channel.port1.close();
          reject(new Error(data.message || "Offline operation failed."));
        }
      };

      worker.postMessage({ type }, [channel.port2]);
    });
  }, []);

  const checkStatus = useCallback(async () => {
    try {
      const result = await askWorker("CHECK_OFFLINE_STATUS");
      setStatus(result.status || "not-downloaded");
      if (result.status === "up-to-date") {
        setMessage("Your offline library is already up to date on this device.");
      } else if (result.status === "update-available") {
        setMessage("A newer Vocabino offline library is available.");
      } else if (result.status === "incomplete") {
        setMessage("Some offline files are missing. Download again to repair this device's library.");
      } else {
        setMessage("");
      }
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Unable to check offline status.");
    }
  }, [askWorker]);

  useEffect(() => {
    void checkStatus();
    const onControllerChange = () => void checkStatus();
    navigator.serviceWorker?.addEventListener("controllerchange", onControllerChange);
    return () => navigator.serviceWorker?.removeEventListener("controllerchange", onControllerChange);
  }, [checkStatus]);

  const downloadPack = async () => {
    if (busy || status === "up-to-date" || status === "checking") return;
    setBusy(true);
    setProgress({ done: 0, total: 0, failed: 0 });
    setMessage(status === "update-available" ? "Preparing the latest Vocabino offline update…" : "Preparing your Vocabino offline library…");

    try {
      const result = await askWorker("DOWNLOAD_OFFLINE_PACK");
      setStatus("up-to-date");
      setProgress({
        done: result.done || result.total || 0,
        total: result.total || 0,
        failed: 0,
      });
      setMessage("Your Vocabino offline library is saved and up to date on this device.");
    } catch (error) {
      setStatus("incomplete");
      setMessage(error instanceof Error ? error.message : "The offline download was incomplete. Please reconnect and try again.");
    } finally {
      setBusy(false);
    }
  };

  const percentage = progress.total > 0 ? Math.round((progress.done / progress.total) * 100) : 0;
  const canDownload = status === "not-downloaded" || status === "update-available" || status === "incomplete" || status === "error";

  return (
    <section className="mb-4 flex flex-col gap-3 rounded-2xl border border-blue-200 bg-gradient-to-r from-blue-50 via-white to-indigo-50 p-3 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:px-4">
      <div className="flex min-w-0 items-start gap-3">
        <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-900 text-white">
          <WifiOff className="h-4 w-4" />
        </span>
        <div className="min-w-0">
          <p className="text-sm font-extrabold text-slate-900">Vocabino offline study library</p>
          <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
            Save Reading, Listening, Writing and Speaking practice and supported media on this device. Available on supported PCs, laptops, tablets and phones. Download separately on each device.
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-semibold text-slate-500">
            <span className="inline-flex items-center gap-1"><Monitor className="h-3 w-3" /> PC / Laptop</span>
            <span className="inline-flex items-center gap-1"><Smartphone className="h-3 w-3" /> Phone / Tablet</span>
          </div>
          <p className="mt-2 text-[11px] leading-relaxed text-slate-500">
            Listening currently uses your device's text-to-speech voice. Offline speech requires an offline English voice installed on that device; separate recorded MP3 tracks are not yet included.
          </p>
          {message && (
            <p className={`mt-2 text-xs font-semibold ${status === "up-to-date" ? "text-emerald-700" : status === "error" || status === "incomplete" ? "text-amber-800" : "text-blue-800"}`} role="status" aria-live="polite">
              {message}
            </p>
          )}
          {busy && progress.total > 0 && (
            <div className="mt-2 max-w-sm">
              <div className="mb-1 flex justify-between text-[10px] font-bold text-blue-800">
                <span>Offline download</span><span>{percentage}%</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-blue-100" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={percentage} aria-label="Offline download progress">
                <div className="h-full rounded-full bg-blue-700 transition-all" style={{ width: `${percentage}%` }} />
              </div>
            </div>
          )}
        </div>
      </div>
      <button
        type="button"
        onClick={downloadPack}
        disabled={busy || status === "checking" || !canDownload}
        className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-900 px-4 py-3 text-xs font-extrabold text-white shadow-sm transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {busy || status === "checking" ? <Loader2 className="h-4 w-4 animate-spin" /> :
          status === "up-to-date" ? <CheckCircle2 className="h-4 w-4" /> :
          status === "update-available" ? <RefreshCw className="h-4 w-4" /> : <Download className="h-4 w-4" />}
        {busy ? "Saving library…" :
          status === "checking" ? "Checking…" :
          status === "up-to-date" ? "Offline library up to date" :
          status === "update-available" ? "Update offline library" :
          status === "incomplete" ? "Repair offline library" : "Download offline library"}
      </button>
    </section>
  );
};
