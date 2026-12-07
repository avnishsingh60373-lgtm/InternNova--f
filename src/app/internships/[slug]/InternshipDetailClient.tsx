'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Clock, IndianRupee, CheckCircle2, PlayCircle, FileText, FolderGit2, ArrowRight } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/Button';
import { Card, Badge } from '@/components/ui/Primitives';
import { Internship, PhaseData } from '@/types';

export function InternshipDetailClient({
  internship,
  phases,
}: {
  internship: Internship;
  phases: PhaseData[];
}) {
  const router = useRouter();

  const handleEnroll = () => {
    router.push(`/portal/learn/${internship.slug}`);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 py-12">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="mb-4 flex items-center gap-2 text-xs text-[var(--text-muted)]">
            <Link href="/internships" className="hover:text-[var(--text)]">Internships</Link>
            <span>/</span>
            <span>{internship.title}</span>
          </div>

          <Card className="p-6 sm:p-8 mb-8">
            <div className="flex flex-col lg:flex-row gap-8">
              <div className="flex-1 space-y-4">
                <div className="flex flex-wrap gap-2">
                  <Badge variant="accent">{internship.category}</Badge>
                  <Badge>{internship.difficulty}</Badge>
                  <Badge variant="success">4 Phases</Badge>
                </div>
                <h1 className="text-3xl font-bold tracking-tight">{internship.title}</h1>
                <p className="text-[var(--text-muted)] leading-relaxed">{internship.description}</p>

                <div className="flex flex-wrap gap-6 pt-2 text-sm">
                  <span className="inline-flex items-center gap-2 text-[var(--text-muted)]">
                    <Clock className="h-4 w-4 text-[var(--accent)]" />
                    Duration: <strong className="text-[var(--text)]">{internship.duration}</strong>
                  </span>
                  <span className="inline-flex items-center gap-2 text-[var(--text-muted)]">
                    <IndianRupee className="h-4 w-4 text-[var(--accent)]" />
                    Certificate Fee: <strong className="text-[var(--text)]">₹{internship.certificateFeeInr}</strong>
                  </span>
                </div>

                <div className="flex flex-wrap gap-2 pt-2">
                  {internship.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg bg-[var(--surface-muted)] px-2.5 py-1 text-xs font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="w-full lg:w-72 flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--bg-subtle)] p-5">
                <div className="space-y-3">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    Program Flow
                  </div>
                  <ul className="space-y-2 text-xs text-[var(--text-muted)]">
                    <li className="flex items-center gap-2"><CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" /> Choose Hindi OR English Video</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" /> Download Original PDF Notes</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" /> Submit 4 GitHub Repositories</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" /> Instant ₹{internship.certificateFeeInr} QR Certificate</li>
                  </ul>
                </div>

                <Button onClick={handleEnroll} className="w-full mt-6">
                  Start Internship Free
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </Card>

          <h2 className="text-xl font-bold tracking-tight mb-4">4-Phase Curriculum</h2>
          <div className="space-y-4">
            {phases.map((phase) => (
              <Card key={phase._id} className="p-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                  <h3 className="font-semibold text-base">{phase.title}</h3>
                  <Badge variant={phase.phaseNumber === 4 ? 'accent' : 'default'}>
                    {phase.phaseNumber === 4 ? 'Final Project Phase' : `Phase ${phase.phaseNumber}`}
                  </Badge>
                </div>
                <p className="text-sm text-[var(--text-muted)] mb-4">{phase.summary}</p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-[var(--text-muted)]">
                  <div className="flex items-center gap-2 rounded-xl border border-[var(--border)] px-3 py-2">
                    <PlayCircle className="h-4 w-4 text-[var(--accent)]" />
                    Hindi OR English Video
                  </div>
                  <div className="flex items-center gap-2 rounded-xl border border-[var(--border)] px-3 py-2">
                    <FileText className="h-4 w-4 text-[var(--accent)]" />
                    {phase.noteId.title}
                  </div>
                  <div className="flex items-center gap-2 rounded-xl border border-[var(--border)] px-3 py-2">
                    <FolderGit2 className="h-4 w-4 text-[var(--accent)]" />
                    {phase.projectId.title}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
