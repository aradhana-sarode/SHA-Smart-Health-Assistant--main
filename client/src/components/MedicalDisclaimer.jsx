import React from "react";

export default function MedicalDisclaimer({ compact = false }) {
  if (compact) {
    return (
      <div className="bg-amber-50/90 border border-amber-300/80 text-amber-900 text-xs px-3.5 py-2 rounded-xl flex items-center gap-2.5 shadow-2xs">
        <span className="text-base">⚠️</span>
        <span className="leading-snug">
          <strong className="font-semibold text-amber-950">Medical Notice:</strong> SakhiCare is an AI awareness assistant, not a doctor. Consult a healthcare professional for clinical advice.
        </span>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-r from-amber-50/90 via-orange-50/60 to-amber-50/90 border border-amber-300/70 rounded-2xl p-4 my-3.5 shadow-xs">
      <div className="flex items-start gap-3">
        <span className="text-2xl mt-0.5">🛡️</span>
        <div className="space-y-1">
          <h4 className="text-xs font-bold text-amber-950 uppercase tracking-wider flex items-center gap-2">
            <span>Medical & Privacy Disclaimer</span>
            <span className="bg-amber-200/80 text-amber-900 text-[10px] font-semibold px-2 py-0.5 rounded-full lowercase">
              mandatory notice
            </span>
          </h4>
          <p className="text-xs text-amber-900/90 leading-relaxed">
            SakhiCare guidance is for <strong>educational and awareness purposes only</strong>. It does not provide clinical diagnoses or prescriptions. In emergencies (severe pain, sudden bleeding, high fever, breathing distress), please immediately visit the nearest <strong>Primary Health Centre (PHC)</strong> or hospital. Your personal health records are protected with <strong>AES-256 zero-knowledge encryption</strong>.
          </p>
        </div>
      </div>
    </div>
  );
}
