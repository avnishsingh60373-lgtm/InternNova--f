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
  name: z.string().min(2, 'Full name is required'),
  email: z.string().email('Enter a valid email'),
  college: z.string().optional(),
  password: z.string().min(8, 'Minimum 8 characters'),
});

type FormValues = z.infer<typeof schema>;

export default function RegisterPage() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormValues) => {
    localStorage.setItem('internnova_user_name', data.name);
    localStorage.setItem('internnova_user_email', data.email);
    router.push('/auth/verify-email');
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

        <h1 className="text-2xl font-bold tracking-tight">Create Student Account</h1>
        <p className="text-sm text-[var(--text-muted)] mt-1 mb-6">
          Start learning for free across 15+ virtual internship programs.
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="text-xs font-medium text-[var(--text-muted)]">Full Name (Printed on Certificate)</label>
            <Input {...register('name')} placeholder="Aarav Sharma" className="mt-1" />
            {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>}
          </div>
          <div>
            <label className="text-xs font-medium text-[var(--text-muted)]">Email</label>
            <Input {...register('email')} type="email" placeholder="aarav@college.edu" className="mt-1" />
            {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>}
          </div>
          <div>
            <label className="text-xs font-medium text-[var(--text-muted)]">College / University (Optional)</label>
            <Input {...register('college')} placeholder="IIT / NIT / State University" className="mt-1" />
          </div>
          <div>
            <label className="text-xs font-medium text-[var(--text-muted)]">Password</label>
            <Input {...register('password')} type="password" placeholder="Min. 8 characters" className="mt-1" />
            {errors.password && <p className="mt-1 text-xs text-red-500">{errors.password.message}</p>}
          </div>

          <Button type="submit" disabled={isSubmitting} className="w-full">
            Create Account
          </Button>
        </form>

        <p className="mt-6 text-center text-xs text-[var(--text-muted)]">
          Already registered?{' '}
          <Link href="/auth/login" className="font-medium text-[var(--accent)] hover:underline">
            Sign in
          </Link>
        </p>
      </Card>
    </div>
  );
}
