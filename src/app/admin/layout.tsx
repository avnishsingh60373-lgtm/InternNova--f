'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Layers,
  Award,
  CreditCard,
  Users,
  Settings,
  ShieldCheck,
  LogOut,
  Moon,
  Sun,
} from 'lucide-react';
import { useTheme } from '@/components/providers/Providers';
import { cn } from '@/lib/utils';

const ADMIN_LINKS = [
  { label: 'Dashboard', href: '/admin', icon: LayoutDashboard },
  { label: 'Internships (4 Phases)', href: '/admin/internships', icon: Layers },
  { label: 'Certificates', href: '/admin/certificates', icon: Award },
  { label: 'Payments', href: '/admin/payments', icon: CreditCard },
  { label: 'Users', href: '/admin/users', icon: Users },
  { label: 'Settings', href: '/admin/settings', icon: Settings },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();

  if (pathname === '/admin/login') {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen flex bg-[var(--bg-subtle)]">
      <aside className="hidden md:flex w-64 flex-col border-r border-[var(--border)] bg-[var(--surface)]">
        <div className="flex h-16 items-center justify-between px-5 border-b border-[var(--border)]">
          <Link href="/admin" className="flex items-center gap-2 font-bold">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-900 dark:bg-zinc-100 text-white dark:text-zinc-900">
              <ShieldCheck className="h-3.5 w-3.5" />
            </div>
            <span>InternNova</span>
          </Link>
          <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-md bg-slate-100 dark:bg-zinc-800 text-[var(--text)]">
            Admin
          </span>
        </div>

        <nav className="flex-1 p-3 space-y-1">
          {ADMIN_LINKS.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition',
                  active
                    ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                    : 'text-[var(--text-muted)] hover:bg-[var(--surface-muted)] hover:text-[var(--text)]'
                )}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-3 border-t border-[var(--border)] flex items-center justify-between">
          <button
            onClick={toggleTheme}
            className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-[var(--text-muted)] hover:bg-[var(--surface-muted)] cursor-pointer"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            Theme
          </button>
          <Link
            href="/"
            className="flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-medium text-[var(--text-muted)] hover:text-red-500"
          >
            <LogOut className="h-4 w-4" />
            Exit
          </Link>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <main className="flex-1 p-5 sm:p-8 max-w-7xl w-full mx-auto">{children}</main>
      </div>
    </div>
  );
}
