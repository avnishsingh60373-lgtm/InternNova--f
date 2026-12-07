'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Award,
  FolderGit2,
  Code2,
  Briefcase,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Languages,
} from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/Button';
import { Card, Badge } from '@/components/ui/Primitives';
import { InternshipCard } from '@/components/internships/InternshipCard';
import { PREBUILT_INTERNSHIPS } from '@/lib/catalog';

const FEATURES = [
  {
    icon: Award,
    title: 'Instant QR Certificate',
    description:
      'Complete all 4 phases, pay ₹59 via PhonePe / UPI QR, and automatically download your QR-verified PDF certificate.',
  },
  {
    icon: Code2,
    title: '4 Real-World Projects',
    description:
      'Every phase ends with a practical build—culminating in a production-grade final capstone project.',
  },
  {
    icon: FolderGit2,
    title: 'GitHub Portfolio Ready',
    description:
      'Submit your public GitHub repository URL per phase. Build verifiable proof-of-work recruiters can inspect.',
  },
  {
    icon: Briefcase,
    title: '42+ Structured Internships',
    description:
      'Pre-built tracks across Web, AI/ML, Cloud, DevOps, Cyber Security, Mobile, Systems, and UI/UX.',
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-[var(--border)] bg-[var(--bg)]">
          <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="mx-auto max-w-3xl text-center"
            >
              <Badge variant="accent" className="mb-5 px-3 py-1">
                <Languages className="h-3.5 w-3.5" />
                Hindi & English Tracks • Automated 4-Phase Internships
              </Badge>

              <h1 className="text-4xl font-bold tracking-tight text-[var(--text)] sm:text-5xl lg:text-6xl leading-[1.1]">
                Launch Your Career with Industry-Oriented Internship Programs
              </h1>

              <p className="mt-6 text-base sm:text-lg text-[var(--text-muted)] leading-relaxed max-w-2xl mx-auto">
                Learn through curated YouTube lectures in Hindi or English, download structured PDF notes, ship 4 GitHub projects, and unlock your verified internship certificate for ₹59.
              </p>

              <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
                <Link href="/portal">
                  <Button size="lg">
                    User Portal
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/admin/login">
                  <Button variant="outline" size="lg">
                    <ShieldCheck className="h-4 w-4" />
                    Admin Portal
                  </Button>
                </Link>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-[var(--text-muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  Zero Manual Approval Wait
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  Choose Hindi OR English Video
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  Online QR Verification
                </span>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Features Section */}
        <section className="border-b border-[var(--border)] bg-[var(--bg-subtle)] py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {FEATURES.map((f) => {
                const Icon = f.icon;
                return (
                  <Card key={f.title} className="p-6">
                    <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-base font-semibold mb-2">{f.title}</h3>
                    <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                      {f.description}
                    </p>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Internships Preview */}
        <section className="py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                  Pre-Built Internship Programs
                </h2>
                <p className="mt-2 text-sm sm:text-base text-[var(--text-muted)]">
                  42+ curated technical tracks with 4 structured phases each.
                </p>
              </div>
              <Link href="/internships">
                <Button variant="outline" size="sm">
                  View All 42+ Programs
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {PREBUILT_INTERNSHIPS.slice(0, 6).map((item) => (
                <InternshipCard key={item._id} internship={item} />
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
