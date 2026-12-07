'use client';

import { useState } from 'react';
import { Card, Badge, Input } from '@/components/ui/Primitives';
import { Button } from '@/components/ui/Button';

export default function AdminCertificatesPage() {
  const [search, setSearch] = useState('');
  const [certs, setCerts] = useState([
    { id: 'IN-2026-8F4A2B', student: 'Aarav Sharma', track: 'Python Development Internship', revoked: false },
    { id: 'IN-2026-3C9E11', student: 'Priya Nair', track: 'MERN Stack Internship', revoked: false },
  ]);

  const filtered = certs.filter(
    (c) =>
      c.id.toLowerCase().includes(search.toLowerCase()) ||
      c.student.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Certificate Management</h1>
        <p className="text-sm text-[var(--text-muted)]">
          Configure template branding, organization name, signature, or revoke issued certificates.
        </p>
      </div>

      <Card className="p-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="text-xs font-medium text-[var(--text-muted)]">Organization Name</label>
          <Input defaultValue="InternNova Technologies" className="mt-1" />
        </div>
        <div>
          <label className="text-xs font-medium text-[var(--text-muted)]">Logo URL (Cloudinary)</label>
          <Input placeholder="https://res.cloudinary.com/..." className="mt-1" />
        </div>
        <div>
          <label className="text-xs font-medium text-[var(--text-muted)]">Signature URL (Cloudinary)</label>
          <Input placeholder="https://res.cloudinary.com/..." className="mt-1" />
        </div>
      </Card>

      <div className="flex justify-between items-center gap-4">
        <Input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by Certificate ID or Student Name..."
          className="max-w-sm"
        />
      </div>

      <Card className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-[var(--border)] bg-[var(--bg-subtle)] text-xs uppercase text-[var(--text-muted)]">
            <tr>
              <th className="px-5 py-3.5">Certificate ID</th>
              <th className="px-5 py-3.5">Student</th>
              <th className="px-5 py-3.5">Internship</th>
              <th className="px-5 py-3.5">Status</th>
              <th className="px-5 py-3.5">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border)]">
            {filtered.map((c) => (
              <tr key={c.id}>
                <td className="px-5 py-3.5 font-mono text-xs">{c.id}</td>
                <td className="px-5 py-3.5 font-medium">{c.student}</td>
                <td className="px-5 py-3.5 text-[var(--text-muted)]">{c.track}</td>
                <td className="px-5 py-3.5">
                  <Badge variant={c.revoked ? 'danger' : 'success'}>
                    {c.revoked ? 'Revoked' : 'Active'}
                  </Badge>
                </td>
                <td className="px-5 py-3.5">
                  <Button
                    size="sm"
                    variant="outline"
                    disabled={c.revoked}
                    onClick={() =>
                      setCerts(certs.map((x) => (x.id === c.id ? { ...x, revoked: true } : x)))
                    }
                  >
                    Revoke
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
