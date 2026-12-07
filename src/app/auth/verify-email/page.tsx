import Link from 'next/link';
import { MailCheck } from 'lucide-react';
import { Card } from '@/components/ui/Primitives';
import { Button } from '@/components/ui/Button';

export default function VerifyEmailPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--bg-subtle)] px-4">
      <Card className="w-full max-w-md p-8 text-center space-y-4">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent)]">
          <MailCheck className="h-6 w-6" />
        </div>
        <h1 className="text-xl font-bold">Verify Your Email</h1>
        <p className="text-sm text-[var(--text-muted)]">
          We sent a verification link to your inbox. Once verified, you can enroll in any internship and generate certificates.
        </p>
        <Link href="/portal" className="block pt-2">
          <Button className="w-full">Continue to User Portal</Button>
        </Link>
      </Card>
    </div>
  );
}
