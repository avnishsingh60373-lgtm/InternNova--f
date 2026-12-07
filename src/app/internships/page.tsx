'use client';

import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Input } from '@/components/ui/Primitives';
import { InternshipCard } from '@/components/internships/InternshipCard';
import { PREBUILT_INTERNSHIPS } from '@/lib/catalog';

const CATEGORIES = ['All', 'Web Development', 'Backend & Scripting', 'Data & AI', 'Systems & Core', 'Computer Science', 'Cloud & DevOps', 'Mobile', 'Security', 'Design'];
const DIFFICULTIES = ['All', 'Beginner', 'Intermediate', 'Advanced'];

export default function InternshipsCatalogPage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [difficulty, setDifficulty] = useState('All');

  const filtered = useMemo(() => {
    return PREBUILT_INTERNSHIPS.filter((item) => {
      const matchesCat = category === 'All' || item.category === category;
      const matchesDiff = difficulty === 'All' || item.difficulty === difficulty;
      const q = search.trim().toLowerCase();
      const matchesSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.shortDescription.toLowerCase().includes(q) ||
        item.skills.some((s) => s.toLowerCase().includes(q));
      return matchesCat && matchesDiff && matchesSearch;
    });
  }, [search, category, difficulty]);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold tracking-tight">Internship Catalog</h1>
            <p className="mt-2 text-[var(--text-muted)]">
              Choose from 42+ pre-built 4-phase internship programs. Learn in Hindi or English, ship 4 GitHub projects, and unlock your certificate.
            </p>
          </div>

          <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative w-full lg:max-w-sm">
              <Search className="absolute left-3.5 top-3 h-4 w-4 text-[var(--text-muted)]" />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search MERN, Python, AI, DevOps..."
                className="pl-10"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {DIFFICULTIES.map((d) => (
                <button
                  key={d}
                  onClick={() => setDifficulty(d)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition cursor-pointer ${
                    difficulty === d
                      ? 'bg-[var(--accent)] text-white border-[var(--accent)]'
                      : 'border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text)]'
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-8 flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition cursor-pointer ${
                  category === cat
                    ? 'bg-[var(--text)] text-[var(--bg)] border-[var(--text)]'
                    : 'border-[var(--border)] text-[var(--text-muted)] hover:bg-[var(--surface-muted)]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item) => (
              <InternshipCard key={item._id} internship={item} />
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
