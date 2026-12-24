import React, { useEffect } from "react";

// Set this to the approved AdSense ad-unit slot ID when one is available.
// The publisher loader is intentionally not requested until this page is opened
// and a real slot ID has been configured.
const AD_CLIENT = "ca-pub-4944353064793220";
const AD_SLOT_ID = "";

export const PromotionsView: React.FC = () => {
  useEffect(() => {
    if (!AD_SLOT_ID) return;

    const script = document.createElement("script");
    script.async = true;
    script.crossOrigin = "anonymous";
    script.dataset.vocabinoPromotions = "true";
    script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${AD_CLIENT}`;
    document.head.appendChild(script);

    return () => {
      script.remove();
    };
  }, []);

  return (
    <section className="mx-auto max-w-5xl space-y-5 py-6">
      <div className="rounded-2xl border border-amber-200 bg-gradient-to-br from-amber-50 to-white p-6 sm:p-8">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-100 text-amber-800 text-xl">✦</span>
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-amber-800">Vocabino Promotions</p>
            <h1 className="text-2xl font-black text-slate-900">Promotions & partner messages</h1>
          </div>
        </div>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-600">
          This is the dedicated area for sponsored placements and partner announcements. Advertising scripts are kept out of Reading, Listening, Writing and Speaking practice sessions.
        </p>
      </div>
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="text-sm font-extrabold text-slate-900">Advertising placement</h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          No ad-unit slot is currently configured. Once an approved ad-slot ID is added here, the advertising library will load only while this Promotions page is open.
        </p>
      </div>
    </section>
  );
};
