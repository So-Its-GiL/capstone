/**
 * 3D model catalog.
 *
 * Para magdagdag ng bagong model:
 *   1. Ilagay ang .glb file sa /public/models/
 *   2. Magdagdag ng entry sa MODELS sa ibaba (category + src).
 * Ang listahan ay automatic na mahahati per category at per page.
 */

export type ModelCategory = "artifacts" | "diorama" | "paintings" | "picture" | "reference";

export type MuseumModel = {
  id: string;
  name: string;
  category: ModelCategory;
  src: string; // GLB (ginagamit sa web, Android Scene Viewer at iOS Quick Look)
  poster?: string;
  description: string;
};

export const CATEGORIES: { slug: ModelCategory; label: string; title: [string, string] }[] = [
  { slug: "artifacts", label: "Artifacts", title: ["Arti", "facts"] },
  { slug: "diorama", label: "Diorama", title: ["Dio", "rama"] },
  { slug: "paintings", label: "Paintings", title: ["Paint", "ings"] },
  { slug: "picture", label: "Picture", title: ["Pic", "ture"] },
  { slug: "reference", label: "Reference", title: ["Refe", "rence"] },
];

export const MODELS_PER_PAGE = 10; // 2 rows x 5 columns sa desktop

const JEEPNEY = {
  name: "Jeepney",
  src: "/models/jeepney.glb",
  poster: "/images/jeepney-poster.webp",
  description:
    "Ang jeepney ang pinakakilalang pampublikong sasakyan sa Pilipinas, galing sa mga military jeep na iniwan pagkatapos ng World War II.",
};

// Placeholder: ang jeepney lang ang .glb na kasama sa upload, kaya inulit ito
// (10 per category, kagaya ng lumang site). Palitan ng totoong models.
export const MODELS: MuseumModel[] = CATEGORIES.flatMap(({ slug }) =>
  Array.from({ length: 10 }, (_, i) => ({
    id: `${slug}-${i + 1}`,
    category: slug,
    ...JEEPNEY,
    name: `${JEEPNEY.name} ${i + 1}`,
  })),
);

export function getCategory(slug: string) {
  return CATEGORIES.find((c) => c.slug === slug);
}

export function getModelsByCategory(slug: ModelCategory) {
  return MODELS.filter((m) => m.category === slug);
}
