'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  BookOpen,
  Award,
  CreditCard,
  User,
  Settings,
  Terminal,
  LogOut,
  Moon,
  Sun,
} from 'lucide-react';
import { useTheme } from '@/components/providers/Providers';
import { cn } from '@/lib/utils';

const LINKS = [
  { label: 'Dashboard', href: '/portal', icon: LayoutDashboard },
  { label: 'My Internships', href: '/portal/internships', icon: BookOpen },
  { label: 'Certificates', href: '/portal/certificates', icon: Award },
  { label: 'Payment History', href: '/portal/payments', icon: CreditCard },
  { label: 'Profile', href: '/portal/profile', icon: User },
  { label: 'Settings', href: '/portal/settings', icon: Settings },
];

export default function PortalLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen flex bg-[var(--bg-subtle)]">
      <aside className="hidden md:flex w-64 flex-col border-r border-[var(--border)] bg-[var(--surface)]">
        <div className="flex h-16 items-center justify-between px-5 border-b border-[var(--border)]">
          <Link href="/" className="flex items-center gap-2 font-bold">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--accent)] text-white">
              <Terminal className="h-3.5 w-3.5" />
            </div>
            <span>InternNova</span>
          </Link>
          <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-md bg-[var(--accent-soft)] text-[var(--accent)]">
            Student
          </span>
        </div>

        <nav className="flex-1 p-3 space-y-1">
          {LINKS.map((item) => {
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
            {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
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
        <header className="md:hidden flex h-14 items-center justify-between border-b border-[var(--border)] bg-[var(--surface)] px-4">
          <Link href="/" className="font-bold text-sm">InternNova Portal</Link>
          <div className="flex gap-3 text-xs">
            <Link href="/portal">Home</Link>
            <Link href="/portal/internships">Internships</Link>
            <Link href="/portal/certificates">Certificates</Link>
          </div>
        </header>
        <main className="flex-1 p-5 sm:p-8 max-w-6xl w-full mx-auto">{children}</main>
      </div>
    </div>
  );
}
