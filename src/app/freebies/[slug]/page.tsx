import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import TopicShowcasePage from '@/components/TopicShowcasePage';
import FastingDaysDirectory from '@/components/FastingDaysDirectory';
import DevotionalDownloadsPage from '@/components/DevotionalDownloadsPage';
import EGreetingsPage from '@/components/EGreetingsPage';
import { FREEBIES_PAGES } from '@/data/submenus';

interface FreebiesSubpageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return Object.keys(FREEBIES_PAGES).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: FreebiesSubpageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = FREEBIES_PAGES[slug];
  if (!page) {
    return { title: 'Freebies | E-Prarthana' };
  }
  if (slug === 'festivals') {
    return {
      title: 'Fasting Days Calendar | E-Prarthana',
      description:
        'Browse 2026 Hindu fasting days, observance dates, and temple pooja details.',
    };
  }
  return {
    title: `${page.title} | E-Prarthana`,
    description: page.subtitle,
  };
}

export default async function FreebiesSubpage({ params }: FreebiesSubpageProps) {
  const { slug } = await params;
  const content = FREEBIES_PAGES[slug];
  if (!content) {
    notFound();
  }
  if (slug === 'festivals') {
    return <FastingDaysDirectory />;
  }
  if (slug === 'downloads') {
    return <DevotionalDownloadsPage />;
  }
  if (slug === 'egreeting') {
    return <EGreetingsPage />;
  }
  return <TopicShowcasePage content={content} />;
}
