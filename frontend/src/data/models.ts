/**
 * 3D model catalog.
 *
 * Para magdagdag ng bagong model:
 *   1. Ilagay ang .glb file sa /public/models/v2/ (bagong folder para hindi ma-cache ang luma)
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
  { slug: "diorama", label: "Diorama", title: ["Dio", "rama"] },
  { slug: "artifacts", label: "Artifacts", title: ["Arti", "facts"] },
  { slug: "paintings", label: "Paintings", title: ["Paint", "ings"] },
  { slug: "picture", label: "Picture", title: ["Pic", "ture"] },
  { slug: "reference", label: "Reference", title: ["Refe", "rence"] },
];

export const MODELS_PER_PAGE = 10; // 2 rows x 5 columns sa desktop

const JEEPNEY = {
  name: "Jeepney",
  src: "/models/v2/jeepney.glb",
  poster: "/images/jeepney-poster.webp",
  description:
    "Ang jeepney ang pinakakilalang pampublikong sasakyan sa Pilipinas, galing sa mga military jeep na iniwan pagkatapos ng World War II.",
};

/** Helper for the real museum scans (GLB in /public/models, poster in /public/images/models). */
const scan = (file: string, category: ModelCategory, name: string, description: string): MuseumModel => ({
  id: `${category}-${file}`,
  category,
  name,
  src: `/models/v2/${file}.glb`,
  poster: `/images/models/${file}.webp`,
  description,
});

const DIORAMAS: MuseumModel[] = [
  scan(
    "diorama1",
    "diorama",
    "Diorama 1",
    "Mga bilanggong sundalo na nagpapahinga sa gitna ng Death March — bahagi ng diorama ng museo.",
  ),
  scan(
    "diorama2",
    "diorama",
    "Diorama 2",
    "Grupo ng mga nakaupong sundalo, nagpapakita ng hirap na dinanas nila papuntang San Fernando.",
  ),
  scan(
    "diorama3",
    "diorama",
    "Diorama 3",
    "Tatlong sundalo na nagtutulungan maglakad — ang mga sugatan ay binubuhat ng kanilang kasama.",
  ),
  scan(
    "diorama4",
    "diorama",
    "Diorama 4",
    "Isang sundalong may hawak na baril, nakabantay sa mga bilanggo habang naglalakad.",
  ),
  scan("diorama5", "diorama", "Diorama 5", "Nakatayong pigura mula sa diorama ng Bataan Death March sa istasyon."),
  scan("diorama6", "diorama", "Diorama 6", "Nakaupong pigura na nagpapahinga — isa sa mga eksena ng diorama sa museo."),
];

const PICTURES: MuseumModel[] = [
  scan("pics1", "picture", "Picture 1", "Lumang larawan ng platform ng San Fernando Train Station."),
  scan(
    "pics2",
    "picture",
    "Picture 2",
    "Mga American prisoners of war na binubuhat ang mga sugatan at may sakit noong Bataan Death March, Abril 1942.",
  ),
  scan(
    "pics3",
    "picture",
    "Picture 3",
    "Mapa ng ruta ng Death March mula Bataan hanggang San Fernando at Capas, Tarlac.",
  ),
  scan(
    "pics4",
    "picture",
    "Picture 4",
    "Isang tren na tumatawid sa tulay ng Manila–Dagupan railway noong unang panahon.",
  ),
  scan(
    "pics5",
    "picture",
    "Picture 5",
    "Si General Masaharu Homma, na sinisisi sa mga kalupitan ng Death March; nilitis at binitay noong Abril 3, 1946.",
  ),
  scan("pics6", "picture", "Picture 6", "Liberation ng San Fernando, Pampanga mula sa mga Hapon noong 1945."),
  scan("pics7", "picture", "Picture 7", "Mga gusaling nasira noong digmaan, kasama ang mga sundalong dumadaan."),
  scan(
    "pics8",
    "picture",
    "Picture 8",
    "Kalye ng San Fernando noong panahon ng digmaan, kasama ang mga tao at lumang gusali.",
  ),
  scan("pics10", "picture", "Picture 9", "Mga guho ng isang lumang gusali pagkatapos ng digmaan."),
];

const ARTIFACTS: MuseumModel[] = [
  scan(
    "knife",
    "artifacts",
    "Knife",
    "Lumang patalim na nakadisplay sa museo — isa sa mga artifact mula sa panahon ng digmaan.",
  ),
  // Placeholder hanggang may iba pang artifact scans
  ...Array.from({ length: 9 }, (_, i) => ({
    id: `artifacts-${i + 1}`,
    category: "artifacts" as const,
    ...JEEPNEY,
    name: `${JEEPNEY.name} ${i + 1}`,
  })),
];

// Paintings at Reference: placeholder pa (jeepney) hanggang may sariling models.
const PLACEHOLDERS: MuseumModel[] = (["paintings", "reference"] as const).flatMap((slug) =>
  Array.from({ length: 10 }, (_, i) => ({
    id: `${slug}-${i + 1}`,
    category: slug,
    ...JEEPNEY,
    name: `${JEEPNEY.name} ${i + 1}`,
  })),
);

export const MODELS: MuseumModel[] = [...ARTIFACTS, ...DIORAMAS, ...PLACEHOLDERS, ...PICTURES];

export function getCategory(slug: string) {
  return CATEGORIES.find((c) => c.slug === slug);
}

export function getModelsByCategory(slug: ModelCategory) {
  return MODELS.filter((m) => m.category === slug);
}
