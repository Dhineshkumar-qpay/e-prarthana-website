import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import TopicShowcasePage from '@/components/TopicShowcasePage';
import { SHOPPING_PAGES } from '@/data/submenus';

interface ShoppingSubpageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return Object.keys(SHOPPING_PAGES).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ShoppingSubpageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = SHOPPING_PAGES[slug];
  if (!page) {
    return { title: 'Shopping | E-Prarthana' };
  }
  return {
    title: `${page.title} | E-Prarthana`,
    description: page.subtitle,
  };
}

export default async function ShoppingSubpage({ params }: ShoppingSubpageProps) {
  const { slug } = await params;
  const content = SHOPPING_PAGES[slug];
  if (!content) {
    notFound();
  }
  return <TopicShowcasePage content={content} />;
}
