import { Card, Badge } from '@/components/ui/Primitives';

export default function PortalPaymentsPage() {
  const rows = [
    {
      id: 'pay_Q1x9A2k8Lp',
      orderId: 'order_Q1x90mNpQ',
      internship: 'Python Development Internship',
      amount: '₹59',
      date: '05 Dec 2026',
      status: 'paid',
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Payment History</h1>
        <p className="text-sm text-[var(--text-muted)]">PhonePe / UPI transactions for certificate generation.</p>
      </div>

      <Card className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-[var(--border)] bg-[var(--bg-subtle)] text-xs uppercase text-[var(--text-muted)]">
            <tr>
              <th className="px-5 py-3.5">Payment ID</th>
              <th className="px-5 py-3.5">Internship</th>
              <th className="px-5 py-3.5">Amount</th>
              <th className="px-5 py-3.5">Date</th>
              <th className="px-5 py-3.5">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border)]">
            {rows.map((r) => (
              <tr key={r.id}>
                <td className="px-5 py-4 font-mono text-xs">{r.id}</td>
                <td className="px-5 py-4 font-medium">{r.internship}</td>
                <td className="px-5 py-4 tabular-nums font-semibold">{r.amount}</td>
                <td className="px-5 py-4 text-[var(--text-muted)]">{r.date}</td>
                <td className="px-5 py-4">
                  <Badge variant="success">Paid</Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
