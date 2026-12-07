import type { Metadata } from 'next';
import { PREBUILT_INTERNSHIPS, getDefaultPhasesForInternship } from '@/lib/catalog';
import { getSiteUrl } from '@/lib/seo';
import { InternshipDetailClient } from './InternshipDetailClient';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const internship = PREBUILT_INTERNSHIPS.find((i) => i.slug === slug) || PREBUILT_INTERNSHIPS[0];
  const url = `${getSiteUrl()}/internships/${internship.slug}`;

  return {
    title: `${internship.title} (${internship.duration})`,
    description: internship.description,
    keywords: [internship.title, internship.category, ...internship.skills, 'Hindi', 'English', 'InternNova'],
    alternates: { canonical: url },
    openGraph: {
      title: `${internship.title} — 4-Phase Virtual Internship`,
      description: internship.shortDescription,
      url,
      type: 'website',
    },
  };
}

export default async function InternshipDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const internship = PREBUILT_INTERNSHIPS.find((i) => i.slug === slug) || PREBUILT_INTERNSHIPS[0];
  const phases = getDefaultPhasesForInternship(internship);

  const courseJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: internship.title,
    description: internship.description,
    provider: {
      '@type': 'Organization',
      name: 'InternNova',
      sameAs: getSiteUrl(),
    },
    inLanguage: ['en', 'hi'],
    educationalLevel: internship.difficulty,
    offers: {
      '@type': 'Offer',
      price: String(internship.certificateFeeInr),
      priceCurrency: 'INR',
      category: 'Certificate Fee',
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(courseJsonLd) }}
      />
      <InternshipDetailClient internship={internship} phases={phases} />
    </>
  );
}
