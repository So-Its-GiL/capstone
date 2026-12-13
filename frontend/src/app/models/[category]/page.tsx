import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { CategoryTabs } from "@/components/models/CategoryTabs";
import { ModelGallery } from "@/components/models/ModelGallery";
import { PageHero } from "@/components/ui/PageHero";
import { CATEGORIES, getCategory, getModelsByCategory } from "@/data/models";

import styles from "./page.module.css";

type Props = { params: Promise<{ category: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const category = getCategory((await params).category);
  return { title: category ? `${category.label} · 3D Models` : "3D Models" };
}

export default async function ModelCategoryPage({ params }: Props) {
  const category = getCategory((await params).category);
  if (!category) notFound();
  const models = getModelsByCategory(category.slug);

  return (
    <>
      <PageHero
        eyebrow="3D & Augmented Reality"
        title={
          <>
            {category.title[0]}
            <span className="accent">{category.title[1]}</span>
          </>
        }
        subtitle="Drag to rotate, pinch or scroll to zoom. On a phone, tap “View in AR” to place the model in your room."
        compact
      />
      <section className={styles.section}>
        <div className="container">
          <div className={styles.tabs}>
            <CategoryTabs active={category.slug} />
          </div>
          <Suspense fallback={null}>
            <ModelGallery models={models} />
          </Suspense>
        </div>
      </section>
    </>
  );
}
