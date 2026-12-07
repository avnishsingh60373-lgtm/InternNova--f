'use client';

import { ShieldCheck, Award } from 'lucide-react';

interface CertificatePreviewProps {
  studentName: string;
  internshipTitle: string;
  certificateId: string;
  certificateNumber: string;
  issueDate: string;
  organizationName: string;
  signatureUrl?: string;
  logoUrl?: string;
  isRevoked?: boolean;
}

export function CertificatePreview({
  studentName,
  internshipTitle,
  certificateId,
  certificateNumber,
  issueDate,
  organizationName,
  signatureUrl,
  logoUrl,
  isRevoked = false,
}: CertificatePreviewProps) {
  const verifyUrl = `https://internnova.in/verify/${certificateId}`;
  const qrSrc = `https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=${encodeURIComponent(verifyUrl)}`;

  return (
    <div className="relative overflow-hidden rounded-2xl border-2 border-slate-200 dark:border-zinc-700 bg-white text-slate-900 shadow-lg p-6 sm:p-10">
      {/* Top crisp accent bar (Navy / Cobalt / Emerald - no purple) */}
      <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-slate-900 via-blue-600 to-teal-600" />
      <div className="pointer-events-none absolute inset-3 rounded-xl border border-slate-200/80" />

      <div className="relative z-10 flex flex-col justify-between gap-8">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            {logoUrl ? (
              <img src={logoUrl} alt={organizationName} className="h-8 w-auto" />
            ) : (
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 text-white font-bold text-sm">
                IN
              </div>
            )}
            <div>
              <div className="text-base font-bold tracking-tight text-slate-900">
                {organizationName}
              </div>
              <div className="text-[10px] uppercase tracking-widest text-slate-500 font-semibold">
                Virtual Internship Credential
              </div>
            </div>
          </div>

          <div
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${
              isRevoked
                ? 'border-red-200 bg-red-50 text-red-700'
                : 'border-emerald-200 bg-emerald-50 text-emerald-700'
            }`}
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            {isRevoked ? 'Revoked Credential' : 'Verified & Authentic'}
          </div>
        </div>

        {/* Main Body */}
        <div className="space-y-3 py-2">
          <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-blue-600">
            Certificate of Completion
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
            Industry Internship Program
          </h2>
          <p className="text-sm text-slate-500">This credential is proudly awarded to</p>
          <div className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 border-b-2 border-blue-600/20 pb-2 inline-block">
            {studentName}
          </div>
          <p className="text-sm text-slate-600 leading-relaxed max-w-2xl pt-1">
            for successfully completing all 4 structured phases, technical video modules, study assessments, and hands-on GitHub project deliverables in the{' '}
            <strong className="text-slate-900 font-semibold">{internshipTitle}</strong> program.
          </p>
        </div>

        {/* Footer with Metadata, Official Seal, Admin Signature & QR */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 border-t border-slate-200 pt-6">
          <div className="grid grid-cols-3 gap-5 text-xs">
            <div>
              <span className="block text-[10px] uppercase tracking-wider text-slate-400 font-semibold">
                Issue Date
              </span>
              <span className="font-semibold text-slate-800 tabular-nums">{issueDate}</span>
            </div>
            <div>
              <span className="block text-[10px] uppercase tracking-wider text-slate-400 font-semibold">
                Certificate ID
              </span>
              <span className="font-mono font-semibold text-slate-800">{certificateId}</span>
            </div>
            <div>
              <span className="block text-[10px] uppercase tracking-wider text-slate-400 font-semibold">
                Cert Number
              </span>
              <span className="font-mono font-semibold text-slate-800">{certificateNumber}</span>
            </div>
          </div>

          <div className="flex items-end justify-between sm:justify-end gap-6">
            {/* Official Seal */}
            <div className="hidden sm:flex flex-col items-center justify-center h-16 w-16 rounded-full border-2 border-amber-500/50 bg-amber-50/70 text-amber-700">
              <Award className="h-6 w-6" />
              <span className="text-[8px] font-bold uppercase tracking-wider mt-0.5">Official</span>
            </div>

            {/* Admin / Program Director Signature */}
            <div className="text-center min-w-[160px]">
              {signatureUrl ? (
                <img src={signatureUrl} alt="Admin Signature" className="h-10 mx-auto mb-1 object-contain" />
              ) : (
                <svg
                  viewBox="0 0 180 48"
                  className="h-10 w-36 mx-auto mb-1 text-slate-800"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M14 34C22 14 32 10 34 26C35 35 44 18 52 22C58 25 56 33 66 26C76 19 88 15 96 24C102 30 112 18 124 22C136 26 148 20 166 18"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M28 38C64 34 110 33 152 35"
                    stroke="#2563EB"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    opacity="0.6"
                  />
                </svg>
              )}
              <div className="border-t border-slate-300 pt-1 text-[11px] font-semibold text-slate-700">
                Authorized Admin Signatory
              </div>
              <div className="text-[10px] text-slate-500">{organizationName}</div>
            </div>

            {/* QR Verification */}
            <div className="flex flex-col items-center gap-1">
              <img
                src={qrSrc}
                alt="QR Verification"
                className="h-16 w-16 rounded-lg border border-slate-200 p-1 bg-white"
              />
              <span className="text-[9px] font-medium text-slate-500">Scan to Verify</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
