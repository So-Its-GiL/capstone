import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { CategoryTabs } from "@/components/models/CategoryTabs";
import { ModelGallery } from "@/components/models/ModelGallery";
import { PageHero } from "@/components/ui/PageHero";
import { pageMeta } from "@/lib/seo";
import { CATEGORIES, getCategory, getModelsByCategory } from "@/data/models";

import styles from "./page.module.css";

type Props = { params: Promise<{ category: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const category = getCategory((await params).category);
  if (!category) return { title: "3D Models" };
  return pageMeta(
    `${category.label} · 3D Models`,
    `View ${category.label.toLowerCase()} from the San Fernando Train Station museum in 3D and Augmented Reality — rotate, zoom, and place them in your room.`,
    `/models/${category.slug}/`,
  );
}

export default async function ModelCategoryPage({ params }: Props) {
  const category = getCategory((await params).category);
  if (!category) notFound();
  const models = getModelsByCategory(category.slug);

  return (
    <>
      <PageHero
        eyebrow="3D & Augmented Reality Experience"
        title={category.label}
        subtitle="Drag to rotate, pinch or scroll to zoom. On a phone, tap “View in AR” to place the model in your room."
        compact
        divider="line"
      />
      <section className={styles.section}>
        <div className="container">
          <div className={styles.tabs}>
            <CategoryTabs active={category.slug} />
          </div>
          <ModelGallery models={models} category={category.slug} label={category.label} />
        </div>
      </section>
    </>
  );
}
