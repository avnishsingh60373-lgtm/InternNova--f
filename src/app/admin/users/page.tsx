'use client';

import { useState } from 'react';
import { Card, Badge, Input } from '@/components/ui/Primitives';
import { Button } from '@/components/ui/Button';

export default function AdminUsersPage() {
  const [search, setSearch] = useState('');
  const [users, setUsers] = useState([
    { id: '1', name: 'Aarav Sharma', email: 'aarav@nit.ac.in', progress: '4/4 Phases', banned: false },
    { id: '2', name: 'Priya Nair', email: 'priya@vit.ac.in', progress: '2/4 Phases', banned: false },
  ]);

  const filtered = users.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">User Management</h1>
        <p className="text-sm text-[var(--text-muted)]">Search students, inspect phase progress, ban, or delete accounts.</p>
      </div>

      <Input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search users by name or email..."
        className="max-w-sm"
      />

      <Card className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-[var(--border)] bg-[var(--bg-subtle)] text-xs uppercase text-[var(--text-muted)]">
            <tr>
              <th className="px-5 py-3.5">Student</th>
              <th className="px-5 py-3.5">Email</th>
              <th className="px-5 py-3.5">Progress</th>
              <th className="px-5 py-3.5">Status</th>
              <th className="px-5 py-3.5">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border)]">
            {filtered.map((u) => (
              <tr key={u.id}>
                <td className="px-5 py-3.5 font-medium">{u.name}</td>
                <td className="px-5 py-3.5 text-[var(--text-muted)]">{u.email}</td>
                <td className="px-5 py-3.5">{u.progress}</td>
                <td className="px-5 py-3.5">
                  <Badge variant={u.banned ? 'danger' : 'success'}>
                    {u.banned ? 'Banned' : 'Active'}
                  </Badge>
                </td>
                <td className="px-5 py-3.5 flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() =>
                      setUsers(users.map((x) => (x.id === u.id ? { ...x, banned: !x.banned } : x)))
                    }
                  >
                    {u.banned ? 'Unban' : 'Ban'}
                  </Button>
                  <Button
                    size="sm"
                    variant="danger"
                    onClick={() => setUsers(users.filter((x) => x.id !== u.id))}
                  >
                    Delete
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
