'use client';

import Link from 'next/link';
import { BookOpen, CheckCircle2, Award, ArrowRight } from 'lucide-react';
import { Card, Badge, Progress } from '@/components/ui/Primitives';
import { Button } from '@/components/ui/Button';
import { PREBUILT_INTERNSHIPS } from '@/lib/catalog';

export default function PortalDashboardPage() {
  const activeInternships = [
    { ...PREBUILT_INTERNSHIPS[0], completedPhases: 2, totalPhases: 4 },
    { ...PREBUILT_INTERNSHIPS[2], completedPhases: 4, totalPhases: 4 },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Student Dashboard</h1>
          <p className="text-sm text-[var(--text-muted)]">
            Track your 4-phase internship progress, GitHub submissions, and certificates.
          </p>
        </div>
        <Link href="/internships">
          <Button size="sm">
            Browse All 15 Internships
            <ArrowRight className="h-4 w-4" />
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card className="p-5 flex items-center gap-4">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
            <BookOpen className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs text-[var(--text-muted)]">Active Internships</p>
            <p className="text-2xl font-bold tabular-nums">2</p>
          </div>
        </Card>
        <Card className="p-5 flex items-center gap-4">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600">
            <CheckCircle2 className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs text-[var(--text-muted)]">Phases Completed</p>
            <p className="text-2xl font-bold tabular-nums">6 / 8</p>
          </div>
        </Card>
        <Card className="p-5 flex items-center gap-4">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 dark:bg-amber-950/40 text-amber-600">
            <Award className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs text-[var(--text-muted)]">Certificates Unlocked</p>
            <p className="text-2xl font-bold tabular-nums">1</p>
          </div>
        </Card>
      </div>

      <div className="space-y-4">
        <h2 className="text-lg font-semibold">Current Progress</h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {activeInternships.map((item) => {
            const pct = (item.completedPhases / item.totalPhases) * 100;
            return (
              <Card key={item._id} className="p-5 space-y-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <Badge variant={pct === 100 ? 'success' : 'accent'}>
                      {pct === 100 ? 'Ready for Certificate (₹59)' : `Phase ${item.completedPhases + 1} Active`}
                    </Badge>
                    <h3 className="font-semibold text-base mt-2">{item.title}</h3>
                  </div>
                  <span className="text-sm font-semibold tabular-nums">{pct}%</span>
                </div>
                <Progress value={pct} />
                <div className="flex items-center justify-between pt-1">
                  <span className="text-xs text-[var(--text-muted)]">
                    {item.completedPhases} of 4 phases submitted
                  </span>
                  <Link href={`/portal/learn/${item.slug}`}>
                    <Button size="sm" variant={pct === 100 ? 'primary' : 'outline'}>
                      {pct === 100 ? 'Unlock Certificate' : 'Continue Learning'}
                    </Button>
                  </Link>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
