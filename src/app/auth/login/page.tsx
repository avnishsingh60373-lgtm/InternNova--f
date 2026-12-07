'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Terminal } from 'lucide-react';
import { Card, Input } from '@/components/ui/Primitives';
import { Button } from '@/components/ui/Button';

const schema = z.object({
  email: z.string().email('Enter a valid email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

type FormValues = z.infer<typeof schema>;

export default function LoginPage() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormValues) => {
    localStorage.setItem('internnova_user_email', data.email);
    router.push('/portal');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--bg-subtle)] px-4">
      <Card className="w-full max-w-md p-8">
        <Link href="/" className="flex items-center gap-2 font-bold mb-6">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent)] text-white">
            <Terminal className="h-4 w-4" />
          </div>
          <span>InternNova</span>
        </Link>

        <h1 className="text-2xl font-bold tracking-tight">Student Login</h1>
        <p className="text-sm text-[var(--text-muted)] mt-1 mb-6">
          Access your 4-phase internships, GitHub submissions, and certificates.
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="text-xs font-medium text-[var(--text-muted)]">Email</label>
            <Input {...register('email')} type="email" placeholder="you@college.edu" className="mt-1" />
            {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>}
          </div>

          <div>
            <div className="flex items-center justify-between">
              <label className="text-xs font-medium text-[var(--text-muted)]">Password</label>
              <Link href="/auth/forgot-password" className="text-xs text-[var(--accent)] hover:underline">
                Forgot password?
              </Link>
            </div>
            <Input {...register('password')} type="password" placeholder="••••••••" className="mt-1" />
            {errors.password && <p className="mt-1 text-xs text-red-500">{errors.password.message}</p>}
          </div>

          <Button type="submit" disabled={isSubmitting} className="w-full">
            {isSubmitting ? 'Signing in...' : 'Sign In to User Portal'}
          </Button>
        </form>

        <p className="mt-6 text-center text-xs text-[var(--text-muted)]">
          New to InternNova?{' '}
          <Link href="/auth/register" className="font-medium text-[var(--accent)] hover:underline">
            Create an account
          </Link>
        </p>
      </Card>
    </div>
  );
}
