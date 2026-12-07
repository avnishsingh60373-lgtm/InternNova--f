import type { Metadata } from 'next';
import './globals.css';
import { Providers } from '@/components/providers/Providers';
import { getSiteUrl } from '@/lib/seo';

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'InternNova — Industry-Oriented Virtual Internship Platform',
    template: '%s | InternNova',
  },
  description:
    'Enroll in 42+ structured 4-phase virtual internships across MERN, Python, Java, AI/ML, DevOps & UI/UX. Learn in Hindi or English, ship GitHub projects, and earn QR-verified certificates.',
  keywords: [
    'virtual internship India',
    'online internship certificate',
    'MERN stack internship',
    'Python internship',
    'AI ML internship',
    'free coding internship',
    'InternNova',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: siteUrl,
    siteName: 'InternNova',
    title: 'InternNova — Launch Your Career with Industry-Oriented Internships',
    description:
      '42+ structured 4-phase internships with curated Hindi & English lectures, PDF notes, GitHub projects, and QR-verified certificates.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'InternNova — Industry-Oriented Virtual Internships',
    description:
      '42+ structured 4-phase internships in Hindi & English with GitHub projects and verified certificates.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const orgJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    name: 'InternNova',
    url: siteUrl,
    description:
      'Online virtual internship platform with 4-phase project-based programs in Hindi and English.',
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
