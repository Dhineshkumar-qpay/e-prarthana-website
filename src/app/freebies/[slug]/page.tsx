import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import TopicShowcasePage from '@/components/TopicShowcasePage';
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
  return <TopicShowcasePage content={content} />;
}
