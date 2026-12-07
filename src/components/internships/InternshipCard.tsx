import Link from 'next/link';
import {
  Clock,
  ArrowRight,
  IndianRupee,
  Code2,
  Cpu,
  Database,
  Cloud,
  Shield,
  Smartphone,
  Layout,
  Terminal,
} from 'lucide-react';
import { Internship } from '@/types';
import { Card, Badge } from '@/components/ui/Primitives';
import { Button } from '@/components/ui/Button';

function getCategoryTheme(category: string) {
  switch (category) {
    case 'Web Development':
      return {
        bg: 'from-slate-900 via-slate-800 to-blue-950',
        accent: 'text-blue-300',
        ring: 'border-blue-400/20',
        Icon: Code2,
      };
    case 'Data & AI':
      return {
        bg: 'from-zinc-900 via-slate-900 to-teal-950',
        accent: 'text-teal-300',
        ring: 'border-teal-400/20',
        Icon: Cpu,
      };
    case 'Cloud & DevOps':
      return {
        bg: 'from-slate-900 via-sky-950 to-slate-900',
        accent: 'text-sky-300',
        ring: 'border-sky-400/20',
        Icon: Cloud,
      };
    case 'Security':
      return {
        bg: 'from-zinc-950 via-stone-900 to-emerald-950',
        accent: 'text-emerald-300',
        ring: 'border-emerald-400/20',
        Icon: Shield,
      };
    case 'Mobile':
      return {
        bg: 'from-slate-900 via-zinc-900 to-cyan-950',
        accent: 'text-cyan-300',
        ring: 'border-cyan-400/20',
        Icon: Smartphone,
      };
    case 'Design':
      return {
        bg: 'from-stone-900 via-zinc-900 to-amber-950',
        accent: 'text-amber-300',
        ring: 'border-amber-400/20',
        Icon: Layout,
      };
    case 'Computer Science':
      return {
        bg: 'from-slate-950 via-slate-900 to-emerald-950',
        accent: 'text-emerald-300',
        ring: 'border-emerald-400/20',
        Icon: Database,
      };
    default:
      return {
        bg: 'from-zinc-900 via-slate-900 to-slate-800',
        accent: 'text-slate-200',
        ring: 'border-slate-400/20',
        Icon: Terminal,
      };
  }
}

export function InternshipCard({ internship }: { internship: Internship }) {
  const difficultyVariant =
    internship.difficulty === 'Beginner'
      ? 'success'
      : internship.difficulty === 'Intermediate'
      ? 'accent'
      : 'warning';

  const theme = getCategoryTheme(internship.category);
  const CategoryIcon = theme.Icon;

  return (
    <Card className="group flex flex-col overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 dark:hover:border-zinc-700 hover:shadow-md">
      <div
        className={`relative aspect-[16/9] w-full overflow-hidden bg-gradient-to-br ${theme.bg} border-b border-[var(--border)] p-5 flex flex-col justify-between`}
      >
        {/* Subtle technical dot-grid */}
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'radial-gradient(#cbd5e1 1px, transparent 1px)',
            backgroundSize: '16px 16px',
          }}
        />

        <div className="relative z-10 flex items-center justify-between">
          <Badge variant={difficultyVariant}>{internship.difficulty}</Badge>
          <span className="rounded-full bg-white/10 backdrop-blur-xs px-2.5 py-0.5 text-[11px] font-medium text-white border border-white/15">
            4 Phases
          </span>
        </div>

        <div className="relative z-10 flex items-end justify-between gap-3">
          <div>
            <div className={`text-[11px] font-semibold uppercase tracking-wider ${theme.accent}`}>
              {internship.category}
            </div>
            <div className="text-lg font-bold tracking-tight text-white leading-snug line-clamp-1">
              {internship.title.replace(' Internship', '')}
            </div>
          </div>
          <div
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 border ${theme.ring} ${theme.accent} transition-transform duration-200 group-hover:scale-105`}
          >
            <CategoryIcon className="h-5 w-5" />
          </div>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-base font-semibold tracking-tight text-[var(--text)] mb-1.5">
          {internship.title}
        </h3>
        <p className="text-sm text-[var(--text-muted)] line-clamp-2 mb-4 flex-1">
          {internship.shortDescription}
        </p>

        <div className="flex flex-wrap gap-1.5 mb-4">
          {internship.skills.slice(0, 3).map((s) => (
            <span
              key={s}
              className="rounded-md bg-[var(--surface-muted)] px-2 py-0.5 text-[11px] font-medium text-[var(--text-muted)]"
            >
              {s}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between border-t border-[var(--border)] pt-3.5 text-xs text-[var(--text-muted)] mb-4">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5" />
            {internship.duration}
          </span>
          <span className="inline-flex items-center gap-1 font-medium text-[var(--text)]">
            <IndianRupee className="h-3.5 w-3.5" />
            {internship.certificateFeeInr} Certificate Fee
          </span>
        </div>

        <Link href={`/internships/${internship.slug}`} className="block">
          <Button className="w-full" size="sm">
            Enroll Now
            <ArrowRight className="h-3.5 w-3.5" />
          </Button>
        </Link>
      </div>
    </Card>
  );
}
