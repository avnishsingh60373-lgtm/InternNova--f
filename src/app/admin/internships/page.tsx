'use client';

import { useState } from 'react';
import { Plus, Trash2, Edit3, Check, X } from 'lucide-react';
import { Card, Badge, Input } from '@/components/ui/Primitives';
import { Button } from '@/components/ui/Button';
import { PREBUILT_INTERNSHIPS } from '@/lib/catalog';
import { Internship } from '@/types';

export default function AdminInternshipsPage() {
  const [items, setItems] = useState<Internship[]>(PREBUILT_INTERNSHIPS);
  const [search, setSearch] = useState('');
  const [showCreate, setShowCreate] = useState(false);

  // Create form state
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Web Development');
  const [duration, setDuration] = useState('4 Weeks');
  const [difficulty, setDifficulty] = useState<'Beginner' | 'Intermediate' | 'Advanced'>('Intermediate');
  const [fee, setFee] = useState('59');

  // Inline fee/details editing state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editFee, setEditFee] = useState<string>('59');
  const [editDuration, setEditDuration] = useState<string>('');

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    const feeNum = Math.max(1, Number(fee) || 59);
    setItems([
      {
        _id: `int-${Date.now()}`,
        title,
        slug: title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        category,
        difficulty,
        duration,
        certificateFeeInr: feeNum,
        shortDescription: '4-phase structured internship with Hindi & English curated lectures.',
        description: '4-phase structured internship.',
        thumbnailUrl: '',
        skills: ['Core', 'Projects', 'GitHub'],
        enrolledCount: 0,
      },
      ...items,
    ]);
    setTitle('');
    setFee('59');
    setShowCreate(false);
  };

  const startEdit = (item: Internship) => {
    setEditingId(item._id);
    setEditFee(String(item.certificateFeeInr));
    setEditDuration(item.duration);
  };

  const saveEdit = (id: string) => {
    const parsedFee = Math.max(1, Number(editFee) || 59);
    setItems(
      items.map((x) =>
        x._id === id ? { ...x, certificateFeeInr: parsedFee, duration: editDuration || x.duration } : x
      )
    );
    setEditingId(null);
  };

  const filtered = items.filter(
    (i) =>
      i.title.toLowerCase().includes(search.toLowerCase()) ||
      i.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            Internship Management ({items.length} Programs)
          </h1>
          <p className="text-sm text-[var(--text-muted)]">
            Create new internships, edit certificate fees (₹), or manage 4-phase Hindi & English curricula.
          </p>
        </div>
        <Button onClick={() => setShowCreate(!showCreate)} size="sm">
          <Plus className="h-4 w-4" />
          Create Internship
        </Button>
      </div>

      {showCreate && (
        <Card className="p-6 space-y-4">
          <h2 className="font-semibold">New 4-Phase Internship</h2>
          <form onSubmit={handleCreate} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Internship Title (e.g., Rust Systems)"
              required
            />
            <Input
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              placeholder="Category"
              required
            />
            <Input
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              placeholder="Duration (e.g., 6 Weeks)"
              required
            />
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value as 'Beginner' | 'Intermediate' | 'Advanced')}
              className="h-10 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 text-sm"
            >
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
            <Input
              type="number"
              min={1}
              value={fee}
              onChange={(e) => setFee(e.target.value)}
              placeholder="Certificate Fee (₹)"
              required
            />
            <Input placeholder="Phase 1 Hindi YouTube URL" />
            <Input placeholder="Phase 1 English YouTube URL" />
            <Input placeholder="Phase 1 Notes PDF URL" />
            <Input placeholder="Phase 1 Project Title" />
            <div className="sm:col-span-3 flex justify-end gap-2">
              <Button type="button" variant="outline" size="sm" onClick={() => setShowCreate(false)}>
                Cancel
              </Button>
              <Button type="submit" size="sm">Save Internship & 4 Phases</Button>
            </div>
          </form>
        </Card>
      )}

      <Input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Filter 42+ internships by title or category..."
        className="max-w-sm"
      />

      <Card className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-[var(--border)] bg-[var(--bg-subtle)] text-xs uppercase text-[var(--text-muted)]">
            <tr>
              <th className="px-5 py-3.5">Program</th>
              <th className="px-5 py-3.5">Category</th>
              <th className="px-5 py-3.5">Duration</th>
              <th className="px-5 py-3.5">Difficulty</th>
              <th className="px-5 py-3.5">Certificate Fee (₹)</th>
              <th className="px-5 py-3.5">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border)]">
            {filtered.map((item) => {
              const isEditing = editingId === item._id;
              return (
                <tr key={item._id}>
                  <td className="px-5 py-3.5 font-medium">{item.title}</td>
                  <td className="px-5 py-3.5 text-[var(--text-muted)]">{item.category}</td>
                  <td className="px-5 py-3.5">
                    {isEditing ? (
                      <Input
                        value={editDuration}
                        onChange={(e) => setEditDuration(e.target.value)}
                        className="h-8 w-28 text-xs"
                      />
                    ) : (
                      item.duration
                    )}
                  </td>
                  <td className="px-5 py-3.5"><Badge>{item.difficulty}</Badge></td>
                  <td className="px-5 py-3.5 tabular-nums font-semibold">
                    {isEditing ? (
                      <Input
                        type="number"
                        min={1}
                        value={editFee}
                        onChange={(e) => setEditFee(e.target.value)}
                        className="h-8 w-24 text-xs"
                      />
                    ) : (
                      `₹${item.certificateFeeInr}`
                    )}
                  </td>
                  <td className="px-5 py-3.5 flex gap-1.5">
                    {isEditing ? (
                      <>
                        <Button variant="primary" size="sm" onClick={() => saveEdit(item._id)}>
                          <Check className="h-3.5 w-3.5" />
                        </Button>
                        <Button variant="ghost" size="sm" onClick={() => setEditingId(null)}>
                          <X className="h-3.5 w-3.5" />
                        </Button>
                      </>
                    ) : (
                      <Button variant="outline" size="sm" onClick={() => startEdit(item)}>
                        <Edit3 className="h-3.5 w-3.5" />
                        Edit Fee
                      </Button>
                    )}
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setItems(items.filter((x) => x._id !== item._id))}
                    >
                      <Trash2 className="h-3.5 w-3.5 text-red-500" />
                    </Button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
