import React from "react";

interface CertificateVerificationPortalProps {
  initialTrfCode?: string;
  onBackToApp?: () => void;
  onViewCertificate?: () => void;
}

export const CertificateVerificationPortal: React.FC<CertificateVerificationPortalProps> = ({
  onBackToApp,
  onViewCertificate,
}) => (
  <section className="mx-auto max-w-3xl space-y-5 py-6">
    <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm leading-6 text-amber-950">
      <strong>Important clarification:</strong> Vocabino does not issue or verify official IELTS Test Report Forms. The platform has no connection to IELTS, IDP, the British Council or Cambridge University Press & Assessment.
    </div>
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <p className="text-xs font-bold uppercase tracking-widest text-blue-700">Vocabino practice records</p>
      <h1 className="mt-1 text-2xl font-black text-slate-900">About practice-record checks</h1>
      <p className="mt-3 text-sm leading-7 text-slate-600">
        Practice attempts are saved in the browser where you complete them. Vocabino does not currently provide a public, server-hosted verification service for third parties. A locally saved record should not be presented as an official score, qualification or identity document.
      </p>
      <p className="mt-3 text-sm leading-7 text-slate-600">
        If you need an official IELTS result, contact the test centre or the organisation that administered your examination.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        {onViewCertificate && (
          <button onClick={onViewCertificate} className="rounded-xl bg-blue-700 px-4 py-2.5 text-sm font-bold text-white hover:bg-blue-800">
            View my practice summary
          </button>
        )}
        {onBackToApp && (
          <button onClick={onBackToApp} className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-bold text-slate-700 hover:bg-slate-50">
            Back to overview
          </button>
        )}
      </div>
    </div>
  </section>
);
