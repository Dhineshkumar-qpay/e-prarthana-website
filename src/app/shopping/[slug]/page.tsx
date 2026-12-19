import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import TopicShowcasePage from '@/components/TopicShowcasePage';
import SolarLampsPage from '@/components/SolarLampsPage';
import HowToOrderPage from '@/components/HowToOrderPage';
import SiteMapServicesPage from '@/components/SiteMapServicesPage';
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
  if (slug === 'solar-lamps') {
    return <SolarLampsPage />;
  }
  if (slug === 'how-to-order-poojas') {
    return <HowToOrderPage />;
  }
  if (slug === 'site-map-services') {
    return <SiteMapServicesPage />;
  }
  return <TopicShowcasePage content={content} />;
}
