'use client';

import { useState } from 'react';
import { Card, Input } from '@/components/ui/Primitives';
import { Button } from '@/components/ui/Button';

export default function PortalProfilePage() {
  const [saved, setSaved] = useState(false);

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Student Profile</h1>
        <p className="text-sm text-[var(--text-muted)]">
          Your name here appears on all newly generated InternNova certificates.
        </p>
      </div>

      <Card className="p-6">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSaved(true);
          }}
          className="space-y-4"
        >
          <div>
            <label className="text-xs font-medium text-[var(--text-muted)]">Full Name</label>
            <Input defaultValue="Aarav Sharma" className="mt-1" />
          </div>
          <div>
            <label className="text-xs font-medium text-[var(--text-muted)]">Email</label>
            <Input defaultValue="aarav@college.edu" disabled className="mt-1 opacity-70" />
          </div>
          <div>
            <label className="text-xs font-medium text-[var(--text-muted)]">GitHub Username</label>
            <Input defaultValue="aarav-dev" className="mt-1" />
          </div>
          <div>
            <label className="text-xs font-medium text-[var(--text-muted)]">College / University</label>
            <Input defaultValue="National Institute of Technology" className="mt-1" />
          </div>
          <div className="flex items-center gap-3 pt-2">
            <Button type="submit">Save Profile</Button>
            {saved && <span className="text-xs text-emerald-600 font-medium">Profile saved.</span>}
          </div>
        </form>
      </Card>
    </div>
  );
}
