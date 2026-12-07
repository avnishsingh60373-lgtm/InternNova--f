'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Card, Input } from '@/components/ui/Primitives';
import { Button } from '@/components/ui/Button';

export default function ForgotPasswordPage() {
  const [sent, setSent] = useState(false);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--bg-subtle)] px-4">
      <Card className="w-full max-w-md p-8">
        <h1 className="text-2xl font-bold tracking-tight">Reset Password</h1>
        <p className="text-sm text-[var(--text-muted)] mt-1 mb-6">
          Enter your registered email to receive a password reset link.
        </p>
        {sent ? (
          <div className="space-y-4">
            <p className="text-sm text-emerald-600 font-medium">
              Reset link dispatched! Check your inbox.
            </p>
            <Link href="/auth/login" className="block">
              <Button variant="outline" className="w-full">Back to Login</Button>
            </Link>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
            className="space-y-4"
          >
            <Input type="email" required placeholder="you@college.edu" />
            <Button type="submit" className="w-full">Send Reset Link</Button>
          </form>
        )}
      </Card>
    </div>
  );
}
