'use client';

import {
  Users,
  Layers,
  Award,
  IndianRupee,
  TrendingUp,
  CreditCard,
  Activity,
} from 'lucide-react';
import { Card, Badge } from '@/components/ui/Primitives';

const KPI_CARDS = [
  { label: 'Total Registered Users', value: '12,480', icon: Users },
  { label: 'Total Internships', value: '42', icon: Layers },
  { label: 'Certificates Issued', value: '4,892', icon: Award },
  { label: 'Total Revenue', value: '₹2,88,628', icon: IndianRupee },
  { label: "Today's Revenue", value: '₹4,130', icon: TrendingUp },
  { label: 'Monthly Revenue', value: '₹64,900', icon: IndianRupee },
  { label: 'Total Payments', value: '4,892', icon: CreditCard },
  { label: 'Active Users (7d)', value: '1,940', icon: Activity },
];

const REVENUE_SERIES = [
  { day: 'Mon', amount: 3127 },
  { day: 'Tue', amount: 4484 },
  { day: 'Wed', amount: 3894 },
  { day: 'Thu', amount: 5310 },
  { day: 'Fri', amount: 6195 },
  { day: 'Sat', amount: 7080 },
  { day: 'Sun', amount: 4130 },
];

export default function AdminDashboardPage() {
  const maxRev = Math.max(...REVENUE_SERIES.map((d) => d.amount));

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Admin Overview</h1>
        <p className="text-sm text-[var(--text-muted)]">
          Platform telemetry across enrollments, ₹59 Razorpay certificate payments, and automated issuances.
        </p>
      </div>

      {/* 8 Display Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {KPI_CARDS.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <Card key={kpi.label} className="p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-medium text-[var(--text-muted)]">{kpi.label}</span>
                <Icon className="h-4 w-4 text-[var(--accent)]" />
              </div>
              <div className="text-2xl font-bold tabular-nums">{kpi.value}</div>
            </Card>
          );
        })}
      </div>

      {/* Analytics Chart */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-base font-semibold">7-Day Certificate Revenue (INR)</h2>
            <p className="text-xs text-[var(--text-muted)]">₹59 per automated Razorpay certificate</p>
          </div>
          <Badge variant="accent">Live Telemetry</Badge>
        </div>

        <div className="grid grid-cols-7 gap-3 items-end h-44 pt-4">
          {REVENUE_SERIES.map((bar) => (
            <div key={bar.day} className="flex flex-col items-center gap-2 h-full justify-end">
              <span className="text-[11px] font-medium tabular-nums text-[var(--text-muted)]">
                ₹{bar.amount}
              </span>
              <div
                className="w-full max-w-12 rounded-t-lg bg-[var(--accent)]/85 hover:bg-[var(--accent)] transition-all"
                style={{ height: `${Math.round((bar.amount / maxRev) * 100)}%` }}
              />
              <span className="text-xs font-medium text-[var(--text-muted)]">{bar.day}</span>
            </div>
          ))}
        </div>
      </Card>

      {/* Recent Tables */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="p-5 space-y-3">
          <h3 className="font-semibold text-sm">Recent Registrations</h3>
          <div className="divide-y divide-[var(--border)] text-xs">
            {[
              { name: 'Aarav Sharma', email: 'aarav@nit.ac.in' },
              { name: 'Priya Nair', email: 'priya@vit.ac.in' },
              { name: 'Rohan Verma', email: 'rohan@dtu.ac.in' },
            ].map((u) => (
              <div key={u.email} className="py-2.5 flex justify-between">
                <span className="font-medium">{u.name}</span>
                <span className="text-[var(--text-muted)]">{u.email}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-5 space-y-3">
          <h3 className="font-semibold text-sm">Recent Payments (₹59)</h3>
          <div className="divide-y divide-[var(--border)] text-xs">
            {[
              { user: 'Priya Nair', track: 'MERN Stack', amt: '₹59' },
              { user: 'Karan Mehta', track: 'Python Dev', amt: '₹59' },
              { user: 'Sneha Gupta', track: 'Data Science', amt: '₹59' },
            ].map((p, i) => (
              <div key={i} className="py-2.5 flex justify-between">
                <span>{p.user} • {p.track}</span>
                <span className="font-semibold text-emerald-600">{p.amt}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-5 space-y-3">
          <h3 className="font-semibold text-sm">Recent Certificates</h3>
          <div className="divide-y divide-[var(--border)] text-xs">
            {[
              { id: 'IN-2026-8F4A2B', track: 'Python Dev' },
              { id: 'IN-2026-3C9E11', track: 'MERN Stack' },
              { id: 'IN-2026-7A1D04', track: 'SQL & DB' },
            ].map((c) => (
              <div key={c.id} className="py-2.5 flex justify-between">
                <span className="font-mono">{c.id}</span>
                <span className="text-[var(--text-muted)]">{c.track}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
