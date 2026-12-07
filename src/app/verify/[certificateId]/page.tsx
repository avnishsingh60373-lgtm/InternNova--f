'use client';

import { useParams } from 'next/navigation';
import { Download, Printer } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/Button';
import { CertificatePreview } from '@/components/certificates/CertificatePreview';

export default function VerifyCertificatePage() {
  const { certificateId } = useParams<{ certificateId: string }>();

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 py-12 bg-[var(--bg-subtle)]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold tracking-tight">Official Certificate Verification</h1>
              <p className="text-xs text-[var(--text-muted)]">
                Publicly verifiable InternNova credential • ID: {certificateId}
              </p>
            </div>
            <div className="flex gap-2.5">
              <Button variant="outline" size="sm" onClick={() => window.print()}>
                <Printer className="h-4 w-4" />
                Print / Save PDF
              </Button>
              <Button size="sm" onClick={() => window.print()}>
                <Download className="h-4 w-4" />
                Download Official PDF
              </Button>
            </div>
          </div>

          <CertificatePreview
            studentName="Aarav Sharma"
            internshipTitle="MERN Stack Internship"
            certificateId={String(certificateId)}
            certificateNumber="CERT-000142"
            issueDate="05 Dec 2026"
            organizationName="InternNova Technologies"
          />
        </div>
      </main>
      <Footer />
    </div>
  );
}
