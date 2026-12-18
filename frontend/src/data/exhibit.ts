// Mga larawang kasama sa upload. Magdagdag lang ng file sa /public/exhibit
// at ng entry dito (width/height para walang layout shift).
const SIZES: Record<number, [number, number]> = {
  1: [1400, 944], 2: [1400, 1040], 3: [1400, 998], 4: [1400, 970], 5: [1400, 1984],
  6: [1400, 1865], 7: [1042, 1446], 9: [1400, 1588], 10: [1400, 1698], 12: [1400, 1007],
  13: [1400, 1009], 14: [1400, 934], 15: [1400, 1064], 16: [1400, 1848], 17: [1051, 1378],
  22: [1400, 1904], 23: [1400, 1339],
};

export type ExhibitImage = { src: string; thumb: string; alt: string; width: number; height: number };

export const EXHIBIT_IMAGES: ExhibitImage[] = Object.entries(SIZES).map(([n, [width, height]]) => ({
  src: `/exhibit/${n}.webp`,
  thumb: `/exhibit/thumb/${n}.webp`,
  alt: `Museum exhibit photo ${n}`,
  width,
  height,
}));

export const EXHIBIT_STRIP = [17, 7, 12, 14, 22].map((n) => `/exhibit/thumb/${n}.webp`);
