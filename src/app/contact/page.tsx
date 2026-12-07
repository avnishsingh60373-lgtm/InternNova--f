'use client';

import { useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Card, Input } from '@/components/ui/Primitives';
import { Button } from '@/components/ui/Button';

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 py-16">
        <div className="mx-auto max-w-xl px-4 sm:px-6">
          <h1 className="text-3xl font-bold tracking-tight mb-2">Contact Support</h1>
          <p className="text-sm text-[var(--text-muted)] mb-8">
            Questions about certificates, Razorpay payments, or course access? Reach out at support@internnova.in.
          </p>
          <Card className="p-6">
            {sent ? (
              <div className="py-8 text-center space-y-2">
                <p className="font-semibold text-emerald-600">Message received</p>
                <p className="text-sm text-[var(--text-muted)]">Our support team will respond within 24 hours.</p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
                className="space-y-4"
              >
                <div>
                  <label className="text-xs font-medium text-[var(--text-muted)]">Full Name</label>
                  <Input required placeholder="Aarav Sharma" className="mt-1" />
                </div>
                <div>
                  <label className="text-xs font-medium text-[var(--text-muted)]">Email</label>
                  <Input type="email" required placeholder="aarav@example.com" className="mt-1" />
                </div>
                <div>
                  <label className="text-xs font-medium text-[var(--text-muted)]">Message</label>
                  <textarea
                    required
                    rows={4}
                    placeholder="How can we help?"
                    className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                  />
                </div>
                <Button type="submit" className="w-full">Send Message</Button>
              </form>
            )}
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
}
