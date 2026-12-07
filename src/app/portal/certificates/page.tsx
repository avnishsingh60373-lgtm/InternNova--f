'use client';

import Link from 'next/link';
import { Download, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { CertificatePreview } from '@/components/certificates/CertificatePreview';

export default function PortalCertificatesPage() {
  const certs = [
    {
      certificateId: 'IN-2026-8F4A2B',
      certificateNumber: 'CERT-000142',
      studentName: 'Aarav Sharma',
      internshipTitle: 'Python Development Internship',
      issueDate: '05 Dec 2026',
      organizationName: 'InternNova Technologies',
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">My Certificates</h1>
        <p className="text-sm text-[var(--text-muted)]">
          Preview your signed credentials, download official PDFs, or share your verification link.
        </p>
      </div>

      <div className="space-y-6">
        {certs.map((c) => (
          <div key={c.certificateId} className="space-y-3">
            <CertificatePreview {...c} />
            <div className="flex justify-end gap-2.5">
              <Button size="sm" variant="outline" onClick={() => window.print()}>
                <Download className="h-4 w-4" />
                Download Official PDF
              </Button>
              <Link href={`/verify/${c.certificateId}`}>
                <Button size="sm">
                  <ExternalLink className="h-4 w-4" />
                  Public Verification Link
                </Button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
