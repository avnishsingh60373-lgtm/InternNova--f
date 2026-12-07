import Link from 'next/link';
import { Terminal } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--bg-subtle)]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="space-y-3">
            <div className="flex items-center gap-2 font-bold">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--accent)] text-white">
                <Terminal className="h-3.5 w-3.5" />
              </div>
              <span>InternNova</span>
            </div>
            <p className="text-sm text-[var(--text-muted)] leading-relaxed">
              Structured 4-phase virtual internships with curated Hindi & English lessons, GitHub projects, and instant QR-verified certificates.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-3">
              Platform
            </h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/internships" className="text-[var(--text-muted)] hover:text-[var(--text)]">All Internships</Link></li>
              <li><Link href="/portal" className="text-[var(--text-muted)] hover:text-[var(--text)]">User Portal</Link></li>
              <li><Link href="/admin/login" className="text-[var(--text-muted)] hover:text-[var(--text)]">Admin Portal</Link></li>
              <li><Link href="/verify/IN-2026-DEMO01" className="text-[var(--text-muted)] hover:text-[var(--text)]">Verify Certificate</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-3">
              Company
            </h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="text-[var(--text-muted)] hover:text-[var(--text)]">About InternNova</Link></li>
              <li><Link href="/contact" className="text-[var(--text-muted)] hover:text-[var(--text)]">Contact Support</Link></li>
              <li><Link href="/auth/register" className="text-[var(--text-muted)] hover:text-[var(--text)]">Create Account</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-3">
              Credential Fee
            </h4>
            <p className="text-sm text-[var(--text-muted)]">
              Learning, notes, and project submissions are 100% free. Pay via PhonePe / UPI QR only when all 4 phases are complete to generate your official PDF certificate.
            </p>
          </div>
        </div>

        <div className="mt-10 border-t border-[var(--border)] pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--text-muted)]">
          <p>© {new Date().getFullYear()} InternNova. All rights reserved.</p>
          <div className="flex gap-5">
            <Link href="/about" className="hover:text-[var(--text)]">Privacy Policy</Link>
            <Link href="/about" className="hover:text-[var(--text)]">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
