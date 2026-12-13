/**
 * Feedback store — STATIC version (walang database).
 *
 * Naka-save ang comments sa localStorage ng browser, kaya yung device lang na
 * nag-post ang makakakita. Same interface ito ng API client, kaya kapag may
 * backend na, palitan lang ang laman ng `feedbackApi` ng fetch calls.
 */

export type Comment = {
  id: number;
  name: string;
  message: string;
  rating: number;
  likes: number;
  created_at: string;
  liked_by_me: boolean;
  tags?: string[];
};

export type CommentPage = { items: Comment[]; page: number; page_size: number; total: number; pages: number };
export type RatingSummary = { total: number; average: number; distribution: Record<string, number>; recommend: number };
export type CommentSort = "newest" | "top" | "highest" | "lowest";
export type NewComment = { name: string; message: string; rating: number; tags?: string[]; website?: string };

export const FEEDBACK_TAGS = [
  "Great 3D Models",
  "Historical Artifacts",
  "AR Experience",
  "Station Tour",
  "Quiz & Trivia",
  "Highly Recommended",
] as const;

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
  ) {
    super(message);
  }
}

const STORE_KEY = "otm-feedback-v1";
const POST_LOG_KEY = "otm-feedback-posts";
const RATE_LIMIT = 5; // posts
const RATE_WINDOW_MS = 10 * 60 * 1000; // per 10 minutes

const BAD_WORDS = [
  "putangina",
  "putang ina",
  "tangina",
  "gago",
  "gaga",
  "bobo",
  "tanga",
  "ulol",
  "tarantado",
  "punyeta",
  "leche",
  "pakyu",
  "fuck",
  "shit",
  "bitch",
  "asshole",
];
const BAD_RE = new RegExp(`\\b(${BAD_WORDS.map((w) => w.replace(/\s/g, "\\s")).join("|")})\\b`, "gi");
const mask = (t: string) => t.replace(BAD_RE, (m) => m[0] + "*".repeat(m.length - 1));

function read<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write(key: string, value: unknown) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    throw new ApiError("Hindi ma-save sa browser (puno o naka-private mode).", 0);
  }
}

/** Sample reviews shown the first time someone opens the page (so it never looks empty). */
const SEED: { name: string; rating: number; likes: number; minutesAgo: number; message: string; tags: string[] }[] = [
  {
    name: "Gilbert Villanueva",
    rating: 4,
    likes: 14,
    minutesAgo: 12,
    tags: ["Great 3D Models", "AR Experience"],
    message:
      "Amazing experience! The 3D models and Augmented Reality features brought San Fernando station history to life in our own living room. Very informative and well-crafted.",
  },
  {
    name: "Maria Clara Santos",
    rating: 5,
    likes: 22,
    minutesAgo: 120,
    tags: ["Highly Recommended", "Quiz & Trivia"],
    message:
      "Napaka-ganda ng curation! Ang daming natutunan tungkol sa lumang istasyon. The interactive quiz at the end was really engaging for my siblings.",
  },
  {
    name: "Paolo Dizon",
    rating: 5,
    likes: 9,
    minutesAgo: 60 * 26,
    tags: ["Station Tour", "Historical Artifacts"],
    message:
      "Free tour guide pa! Very accommodating yung staff and ang linis ng station. Must-visit kapag nasa Pampanga kayo.",
  },
  {
    name: "Andrea Lim",
    rating: 4,
    likes: 6,
    minutesAgo: 60 * 24 * 3,
    tags: ["AR Experience"],
    message:
      "Tried the View in AR on my phone — the jeepney model appeared right on our table. Sana dumami pa yung models sa ibang categories!",
  },
  {
    name: "Ramon Cruz",
    rating: 5,
    likes: 11,
    minutesAgo: 60 * 24 * 6,
    tags: ["Historical Artifacts"],
    message:
      "As a history teacher, this is a great resource for my students. The Bataan Death March story was presented with respect and accuracy.",
  },
  {
    name: "Jessa Manalo",
    rating: 3,
    likes: 2,
    minutesAgo: 60 * 24 * 10,
    tags: ["Great 3D Models"],
    message:
      "Ganda ng website at ng 3D models. Medyo matagal lang mag-load sa mobile data, pero sulit naman pag na-load na.",
  },
];

function seedComments(): Comment[] {
  const now = Date.now();
  return SEED.map((c, i) => ({
    id: i + 1,
    name: c.name,
    message: c.message,
    rating: c.rating,
    likes: c.likes,
    tags: c.tags,
    created_at: new Date(now - c.minutesAgo * 60_000).toISOString(),
    liked_by_me: false,
  }));
}

function all(): Comment[] {
  if (typeof window === "undefined") return [];
  if (window.localStorage.getItem(STORE_KEY) === null) {
    const seeded = seedComments();
    try {
      window.localStorage.setItem(STORE_KEY, JSON.stringify(seeded));
    } catch {
      /* private mode: just show the samples */
    }
    return seeded;
  }
  return read<Comment[]>(STORE_KEY, []);
}

const SORTERS: Record<CommentSort, (a: Comment, b: Comment) => number> = {
  newest: (a, b) => b.created_at.localeCompare(a.created_at),
  top: (a, b) => b.likes - a.likes || b.created_at.localeCompare(a.created_at),
  highest: (a, b) => b.rating - a.rating || b.created_at.localeCompare(a.created_at),
  lowest: (a, b) => a.rating - b.rating || b.created_at.localeCompare(a.created_at),
};

export const feedbackApi = {
  async list(page = 1, sort: CommentSort = "newest", pageSize = 6): Promise<CommentPage> {
    const items = [...all()].sort(SORTERS[sort]);
    const pages = Math.max(1, Math.ceil(items.length / pageSize));
    const p = Math.min(Math.max(1, page), pages);
    return {
      items: items.slice((p - 1) * pageSize, p * pageSize),
      page: p,
      page_size: pageSize,
      total: items.length,
      pages,
    };
  },

  async summary(): Promise<RatingSummary> {
    const items = all();
    const distribution: Record<string, number> = { "5": 0, "4": 0, "3": 0, "2": 0, "1": 0 };
    for (const c of items) distribution[String(c.rating)] += 1;
    const total = items.length;
    const average = total ? Math.round((items.reduce((s, c) => s + c.rating, 0) / total) * 100) / 100 : 0;
    const recommend = total ? Math.round(((distribution["5"] + distribution["4"]) / total) * 100) : 0;
    return { total, average, distribution, recommend };
  },

  async create(data: NewComment): Promise<Comment> {
    if (data.website) throw new ApiError("Hindi ma-save ang comment.", 400);
    const name = data.name.trim().replace(/\s+/g, " ");
    const message = data.message.trim();
    if (name.length < 2 || name.length > 60) throw new ApiError("Pakicheck ang pangalan (2–60 letters).", 422);
    if (message.length < 3 || message.length > 1000)
      throw new ApiError("Pakicheck ang comment (3–1000 characters).", 422);
    if (!(data.rating >= 1 && data.rating <= 5)) throw new ApiError("Pumili ng rating (1–5 stars).", 422);
    if ((message.match(/(https?:\/\/|www\.)/gi) ?? []).length > 1)
      throw new ApiError("Masyadong maraming link sa comment.", 422);

    const now = Date.now();
    const recent = read<number[]>(POST_LOG_KEY, []).filter((t) => now - t < RATE_WINDOW_MS);
    if (recent.length >= RATE_LIMIT) {
      const wait = Math.ceil((RATE_WINDOW_MS - (now - recent[0])) / 60000);
      throw new ApiError(`Dahan-dahan lang! Subukan ulit after ${wait} minute(s).`, 429);
    }

    const items = all();
    const comment: Comment = {
      id: items.reduce((m, c) => Math.max(m, c.id), 0) + 1,
      name: mask(name),
      message: mask(message),
      rating: Math.round(data.rating),
      likes: 0,
      created_at: new Date().toISOString(),
      liked_by_me: false,
      tags: (data.tags ?? []).filter((t) => (FEEDBACK_TAGS as readonly string[]).includes(t)).slice(0, 4),
    };
    write(STORE_KEY, [comment, ...items]);
    write(POST_LOG_KEY, [...recent, now]);
    return comment;
  },

  async toggleLike(id: number) {
    const items = all();
    const c = items.find((x) => x.id === id);
    if (!c) throw new ApiError("Comment not found.", 404);
    c.liked_by_me = !c.liked_by_me;
    c.likes = Math.max(0, c.likes + (c.liked_by_me ? 1 : -1));
    write(STORE_KEY, items);
    return { id, likes: c.likes, liked_by_me: c.liked_by_me };
  },
};
