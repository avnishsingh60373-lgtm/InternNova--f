import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Card } from '@/components/ui/Primitives';

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">About InternNova</h1>
            <p className="mt-3 text-[var(--text-muted)] leading-relaxed">
              InternNova is built for engineering and design students who want structured, self-paced virtual internships without gatekeeping or manual approval bottlenecks.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <Card className="p-6">
              <h2 className="font-semibold mb-2">Bilingual Learning</h2>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                Every phase provides both a curated Hindi YouTube lecture and an English YouTube lecture—watch whichever language you learn best in.
              </p>
            </Card>
            <Card className="p-6">
              <h2 className="font-semibold mb-2">Automated Proof of Work</h2>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                Submit your GitHub repository at the end of each phase to unlock the next phase immediately. Complete all 4 phases to unlock your ₹59 verified certificate.
              </p>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
