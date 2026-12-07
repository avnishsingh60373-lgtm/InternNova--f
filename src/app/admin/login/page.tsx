'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ShieldCheck } from 'lucide-react';
import { Card, Input } from '@/components/ui/Primitives';
import { Button } from '@/components/ui/Button';

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export default function AdminLoginPage() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<z.infer<typeof schema>>({ resolver: zodResolver(schema) });

  const onSubmit = async () => {
    router.push('/admin');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--bg-subtle)] px-4">
      <Card className="w-full max-w-md p-8">
        <div className="flex items-center gap-2.5 font-bold mb-6">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 dark:bg-zinc-100 text-white dark:text-zinc-900">
            <ShieldCheck className="h-4 w-4" />
          </div>
          <span>InternNova Admin</span>
        </div>

        <h1 className="text-2xl font-bold tracking-tight">Administrator Sign In</h1>
        <p className="text-sm text-[var(--text-muted)] mt-1 mb-6">
          Manage 15+ internships, 4-phase curricula, certificates, payments, and users.
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="text-xs font-medium text-[var(--text-muted)]">Admin Email</label>
            <Input {...register('email')} type="email" defaultValue="admin@internnova.in" className="mt-1" />
          </div>
          <div>
            <label className="text-xs font-medium text-[var(--text-muted)]">Password</label>
            <Input {...register('password')} type="password" defaultValue="Admin@123456" className="mt-1" />
          </div>
          <Button type="submit" disabled={isSubmitting} className="w-full">
            Enter Admin Portal
          </Button>
        </form>

        <div className="mt-6 text-center">
          <Link href="/" className="text-xs text-[var(--text-muted)] hover:text-[var(--text)]">
            ← Back to InternNova Home
          </Link>
        </div>
      </Card>
    </div>
  );
}
