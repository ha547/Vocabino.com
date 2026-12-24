import React, { useEffect } from "react";

// Set this to the approved AdSense ad-unit slot ID when one is available.
// The publisher loader is intentionally not requested until this page is opened
// and a real slot ID has been configured.
const AD_CLIENT = "ca-pub-4944353064793220";
const AD_SLOT_ID = "";

export const PromotionsView: React.FC = () => {
  useEffect(() => {
    if (!AD_SLOT_ID) return;

    const existing = document.querySelector<HTMLScriptElement>('script[data-vocabino-promotions="true"]');
    const script = existing || document.createElement("script");
    const renderAd = () => {
      const adsWindow = window as Window & { adsbygoogle?: unknown[] };
      try {
        adsWindow.adsbygoogle = adsWindow.adsbygoogle || [];
        adsWindow.adsbygoogle.push({});
      } catch (error) {
        console.warn("AdSense placement could not be initialised:", error);
      }
    };
    if (!existing) {
      script.async = true;
      script.crossOrigin = "anonymous";
      script.dataset.vocabinoPromotions = "true";
      script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${AD_CLIENT}`;
      script.onload = renderAd;
      document.head.appendChild(script);
    } else {
      renderAd();
    }
    return () => {
      if (script.dataset.vocabinoPromotions === "true") {
        script.remove();
      }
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
        {AD_SLOT_ID ? (
          <div className="mt-4 overflow-hidden rounded-lg border border-slate-200 bg-slate-50 p-3">
            <ins
              className="adsbygoogle"
              style={{ display: "block", minHeight: "100px" }}
              data-ad-client={AD_CLIENT}
              data-ad-slot={AD_SLOT_ID}
              data-ad-format="auto"
              data-full-width-responsive="true"
            />
          </div>
        ) : (
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Advertising is currently disabled because no approved ad-unit slot is configured. When enabled, the ad code will load only on this Promotions page, not inside IELTS practice sessions.
          </p>
        )}
      </div>
    </section>
  );
};
