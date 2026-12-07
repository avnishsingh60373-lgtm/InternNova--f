'use client';

import { useEffect, useState } from 'react';
import { QrCode, Upload } from 'lucide-react';
import { Card, Input } from '@/components/ui/Primitives';
import { Button } from '@/components/ui/Button';

export default function AdminSettingsPage() {
  const [saved, setSaved] = useState(false);
  const [upiId, setUpiId] = useState('internnova@ybl');
  const [payeeName, setPayeeName] = useState('InternNova Technologies');
  const [phonePeQrUrl, setPhonePeQrUrl] = useState('');

  useEffect(() => {
    const stored = localStorage.getItem('internnova_upi_config');
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (parsed.upiId) setUpiId(parsed.upiId);
        if (parsed.payeeName) setPayeeName(parsed.payeeName);
        if (parsed.phonePeQrUrl) setPhonePeQrUrl(parsed.phonePeQrUrl);
      } catch {}
    }
  }, []);

  const handleQrFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPhonePeQrUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem(
      'internnova_upi_config',
      JSON.stringify({ upiId, payeeName, phonePeQrUrl })
    );
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const previewQr =
    phonePeQrUrl ||
    `https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(
      `upi://pay?pa=${upiId}&pn=${payeeName}&am=59&cu=INR`
    )}`;

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Platform & PhonePe UPI Settings</h1>
        <p className="text-sm text-[var(--text-muted)]">
          Upload your PhonePe QR code, configure your UPI ID, and manage website branding.
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* PhonePe / UPI QR Configuration */}
        <Card className="p-6 space-y-4">
          <div className="flex items-center gap-2 font-semibold">
            <QrCode className="h-5 w-5 text-[var(--accent)]" />
            <h2>PhonePe / UPI Payment QR</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
            <div className="md:col-span-2 space-y-4">
              <div>
                <label className="text-xs font-medium text-[var(--text-muted)]">
                  PhonePe / UPI ID (e.g., yournumber@ybl)
                </label>
                <Input
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                  placeholder="yourname@ybl"
                  className="mt-1"
                  required
                />
              </div>
              <div>
                <label className="text-xs font-medium text-[var(--text-muted)]">
                  Payee / Business Name
                </label>
                <Input
                  value={payeeName}
                  onChange={(e) => setPayeeName(e.target.value)}
                  placeholder="InternNova Technologies"
                  className="mt-1"
                  required
                />
              </div>
              <div>
                <label className="text-xs font-medium text-[var(--text-muted)]">
                  Upload Your PhonePe QR Image (PNG/JPG) or Paste URL
                </label>
                <div className="mt-1 flex gap-2">
                  <Input
                    value={phonePeQrUrl.startsWith('data:') ? 'Uploaded Custom PhonePe QR Image' : phonePeQrUrl}
                    onChange={(e) => setPhonePeQrUrl(e.target.value)}
                    placeholder="https://res.cloudinary.com/... or upload file →"
                  />
                  <label className="inline-flex h-10 shrink-0 cursor-pointer items-center gap-1.5 rounded-xl border border-[var(--border)] px-3 text-xs font-medium hover:bg-[var(--surface-muted)]">
                    <Upload className="h-3.5 w-3.5" />
                    Upload QR
                    <input type="file" accept="image/*" onChange={handleQrFileUpload} className="hidden" />
                  </label>
                </div>
              </div>
            </div>

            <div className="flex flex-col items-center rounded-2xl border border-[var(--border)] bg-[var(--bg-subtle)] p-4">
              <img
                src={previewQr}
                alt="PhonePe QR Preview"
                className="h-36 w-36 rounded-xl bg-white p-1.5 object-contain border border-[var(--border)]"
              />
              <span className="mt-2 text-[11px] font-medium text-[var(--text-muted)]">
                Live Student QR Preview
              </span>
            </div>
          </div>
        </Card>

        {/* General Website Settings */}
        <Card className="p-6 space-y-4">
          <h2 className="font-semibold">Website Branding & Storage</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-medium text-[var(--text-muted)]">Website Name</label>
              <Input defaultValue="InternNova" className="mt-1" />
            </div>
            <div>
              <label className="text-xs font-medium text-[var(--text-muted)]">Contact Email</label>
              <Input defaultValue="support@internnova.in" className="mt-1" />
            </div>
            <div>
              <label className="text-xs font-medium text-[var(--text-muted)]">Cloudinary Cloud Name</label>
              <Input defaultValue="internnova-prod" className="mt-1" />
            </div>
            <div>
              <label className="text-xs font-medium text-[var(--text-muted)]">Footer Copyright Text</label>
              <Input defaultValue="© 2026 InternNova. All rights reserved." className="mt-1" />
            </div>
          </div>
          <div className="flex items-center gap-3 pt-2">
            <Button type="submit">Save PhonePe & Platform Settings</Button>
            {saved && <span className="text-xs text-emerald-600 font-medium">Settings saved!</span>}
          </div>
        </Card>
      </form>
    </div>
  );
}
