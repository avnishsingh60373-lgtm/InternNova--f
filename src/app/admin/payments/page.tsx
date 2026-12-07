'use client';

import { useState } from 'react';
import { Download, CheckCircle2, XCircle } from 'lucide-react';
import { Card, Badge, Input } from '@/components/ui/Primitives';
import { Button } from '@/components/ui/Button';

interface PaymentRow {
  id: string;
  utr: string;
  student: string;
  internship: string;
  amount: number;
  date: string;
  status: 'pending' | 'paid' | 'rejected';
}

const INITIAL_PAYMENTS: PaymentRow[] = [
  { id: 'pay_101', utr: '434219847123', student: 'Aarav Sharma', internship: 'Python Development Internship', amount: 59, date: '05 Dec 2026', status: 'paid' },
  { id: 'pay_102', utr: '434298112045', student: 'Priya Nair', internship: 'MERN Stack Internship', amount: 59, date: '07 Dec 2026', status: 'pending' },
];

export default function AdminPaymentsPage() {
  const [search, setSearch] = useState('');
  const [payments, setPayments] = useState<PaymentRow[]>(INITIAL_PAYMENTS);

  const exportCsv = () => {
    const csv = [
      'Payment ID,UTR,Student,Internship,Amount INR,Date,Status',
      ...payments.map((p) => `${p.id},${p.utr},${p.student},${p.internship},${p.amount},${p.date},${p.status}`),
    ].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'internnova-payments.csv';
    a.click();
  };

  const updateStatus = (id: string, status: PaymentRow['status']) => {
    setPayments(payments.map((p) => (p.id === id ? { ...p, status } : p)));
  };

  const filtered = payments.filter(
    (p) =>
      p.utr.includes(search.trim()) ||
      p.student.toLowerCase().includes(search.toLowerCase()) ||
      p.internship.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Payment Management (PhonePe / UPI)</h1>
          <p className="text-sm text-[var(--text-muted)]">
            Match student UTR numbers with your PhonePe app, mark payments as Paid/Rejected, or export CSV.
          </p>
        </div>
        <Button onClick={exportCsv} variant="outline" size="sm">
          <Download className="h-4 w-4" />
          Export CSV
        </Button>
      </div>

      <Input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search by UTR number, student name, or internship..."
        className="max-w-sm"
      />

      <Card className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-[var(--border)] bg-[var(--bg-subtle)] text-xs uppercase text-[var(--text-muted)]">
            <tr>
              <th className="px-5 py-3.5">UTR / Ref No.</th>
              <th className="px-5 py-3.5">Student</th>
              <th className="px-5 py-3.5">Internship</th>
              <th className="px-5 py-3.5">Amount</th>
              <th className="px-5 py-3.5">Status</th>
              <th className="px-5 py-3.5">Manual Update</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border)]">
            {filtered.map((p) => (
              <tr key={p.id}>
                <td className="px-5 py-3.5 font-mono text-xs">{p.utr}</td>
                <td className="px-5 py-3.5 font-medium">{p.student}</td>
                <td className="px-5 py-3.5 text-[var(--text-muted)]">{p.internship}</td>
                <td className="px-5 py-3.5 font-semibold tabular-nums">₹{p.amount}</td>
                <td className="px-5 py-3.5">
                  <Badge variant={p.status === 'paid' ? 'success' : p.status === 'rejected' ? 'danger' : 'warning'}>
                    {p.status}
                  </Badge>
                </td>
                <td className="px-5 py-3.5 flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    disabled={p.status === 'paid'}
                    onClick={() => updateStatus(p.id, 'paid')}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                    Mark Paid
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    disabled={p.status === 'rejected'}
                    onClick={() => updateStatus(p.id, 'rejected')}
                  >
                    <XCircle className="h-3.5 w-3.5 text-red-500" />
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
