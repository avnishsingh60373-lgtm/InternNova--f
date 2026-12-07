'use client';

import Link from 'next/link';
import { Card, Badge, Progress } from '@/components/ui/Primitives';
import { Button } from '@/components/ui/Button';
import { PREBUILT_INTERNSHIPS } from '@/lib/catalog';

export default function MyInternshipsPage() {
  const enrolled = PREBUILT_INTERNSHIPS.slice(0, 3);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">My Internships</h1>
        <p className="text-sm text-[var(--text-muted)]">
          Open any enrolled program to watch Hindi or English videos, download notes, and submit GitHub projects.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {enrolled.map((item, idx) => {
          const completed = idx === 0 ? 2 : idx === 1 ? 4 : 0;
          return (
            <Card key={item._id} className="p-5 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <Badge variant={completed === 4 ? 'success' : 'accent'}>{item.category}</Badge>
                <h3 className="font-semibold">{item.title}</h3>
                <p className="text-xs text-[var(--text-muted)]">{item.shortDescription}</p>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between text-xs text-[var(--text-muted)]">
                  <span>Progress</span>
                  <span className="font-medium text-[var(--text)]">{completed}/4 Phases</span>
                </div>
                <Progress value={(completed / 4) * 100} />
                <Link href={`/portal/learn/${item.slug}`} className="block">
                  <Button size="sm" className="w-full">Open Workspace</Button>
                </Link>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
