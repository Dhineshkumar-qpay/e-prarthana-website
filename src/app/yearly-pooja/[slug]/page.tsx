import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import YearlyPoojaPackagePage from '@/components/YearlyPoojaPackagePage';
import { YEARLY_POOJA_PACKAGES } from '@/data/yearlyPoojaPackages';

interface YearlyPoojaPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return YEARLY_POOJA_PACKAGES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: YearlyPoojaPageProps): Promise<Metadata> {
  const { slug } = await params;
  const packageData = YEARLY_POOJA_PACKAGES.find((item) => item.slug === slug);

  if (!packageData) {
    return { title: 'Yearly Pooja Packages | E-Prarthana' };
  }

  return {
    title: `${packageData.title} | E-Prarthana`,
    description: packageData.description,
  };
}

export default async function YearlyPoojaPage({
  params,
}: YearlyPoojaPageProps) {
  const { slug } = await params;
  const packageData = YEARLY_POOJA_PACKAGES.find((item) => item.slug === slug);

  if (!packageData) {
    notFound();
  }

  return <YearlyPoojaPackagePage packageData={packageData} />;
}
