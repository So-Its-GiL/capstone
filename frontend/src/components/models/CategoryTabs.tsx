import Link from "next/link";

import { CATEGORIES, type ModelCategory } from "@/data/models";
import { cn } from "@/lib/cn";

import styles from "./CategoryTabs.module.css";

export function CategoryTabs({ active }: { active: ModelCategory }) {
  return (
    <nav className={styles.tabs} aria-label="Model categories">
      {CATEGORIES.map((c) => (
        <Link
          key={c.slug}
          href={`/models/${c.slug}`}
          className={cn(styles.tab, c.slug === active && styles.active)}
          aria-current={c.slug === active ? "page" : undefined}
          scroll={false}
        >
          {c.label}
        </Link>
      ))}
    </nav>
  );
}
