import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SpecificPurposeTempleList from "@/components/SpecificPurposeTempleList";
import { SPECIFIC_PURPOSE_CATEGORIES } from "@/data/specificPurposes";

interface SpecificPurposePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return SPECIFIC_PURPOSE_CATEGORIES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: SpecificPurposePageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = SPECIFIC_PURPOSE_CATEGORIES.find(
    (item) => item.slug === slug,
  );

  return category
    ? {
        title: `${category.title} | E-Prarthana`,
        description: category.description,
      }
    : { title: "Specific Purpose Pooja | E-Prarthana" };
}

export default async function SpecificPurposePage({
  params,
}: SpecificPurposePageProps) {
  const { slug } = await params;
  const category = SPECIFIC_PURPOSE_CATEGORIES.find(
    (item) => item.slug === slug,
  );

  if (!category) {
    notFound();
  }

  return <SpecificPurposeTempleList category={category} />;
}
