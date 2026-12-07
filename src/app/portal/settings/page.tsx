'use client';

import { useTheme } from '@/components/providers/Providers';
import { Card } from '@/components/ui/Primitives';
import { Button } from '@/components/ui/Button';

export default function PortalSettingsPage() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Account Settings</h1>
        <p className="text-sm text-[var(--text-muted)]">Manage appearance and notification preferences.</p>
      </div>

      <Card className="p-6 flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-sm">Appearance Theme</h3>
          <p className="text-xs text-[var(--text-muted)]">
            Currently using {theme === 'dark' ? 'Dark Mode' : 'Light Mode'}.
          </p>
        </div>
        <Button variant="outline" size="sm" onClick={toggleTheme}>
          Switch to {theme === 'dark' ? 'Light' : 'Dark'} Mode
        </Button>
      </Card>
    </div>
  );
}
