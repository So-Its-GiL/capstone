"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Suspense, useCallback, useEffect, useMemo, useState } from "react";

import { ArIcon, ChevronLeftIcon, ChevronRightIcon, SearchIcon } from "@/components/ui/Icons";
import { Modal } from "@/components/ui/Modal";
import { CATEGORIES, MODELS_PER_PAGE, type ModelCategory, type MuseumModel } from "@/data/models";
import { cn } from "@/lib/cn";

import styles from "./ModelGallery.module.css";
import { ModelCard } from "./ModelCard";
import { ModelViewer } from "./ModelViewer";
import { QrCode } from "./QrCode";

type SortKey = "default" | "az" | "za";

const SORTS: { value: SortKey; label: string }[] = [
  { value: "default", label: "Sort by: Default" },
  { value: "az", label: "Sort by: Name A–Z" },
  { value: "za", label: "Sort by: Name Z–A" },
];

const collator = new Intl.Collator("en", { numeric: true });

function FilterIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden
    >
      <path d="M3 5h18l-7 8.5V19l-4 2v-7.5z" />
    </svg>
  );
}
function SortIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden
    >
      <path d="M7 4v16M3 16l4 4 4-4M17 20V4M13 8l4-4 4 4" />
    </svg>
  );
}

type Props = { models: MuseumModel[]; category: ModelCategory; label: string };

/** Reads ?model=<id>. Kept in its own Suspense boundary so the grid itself is pre-rendered. */
function ModelParam({ onChange }: { onChange: (id: string | null) => void }) {
  const id = useSearchParams().get("model");
  useEffect(() => onChange(id), [id, onChange]);
  return null;
}

export function ModelGallery({ models, category, label }: Props) {
  const router = useRouter();
  const pathname = usePathname();

  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortKey>("default");
  const [page, setPage] = useState(1);
  const [qrModel, setQrModel] = useState<MuseumModel | null>(null);
  const [arSupported, setArSupported] = useState<boolean | null>(null);

  // ?model=<id> opens the info viewer directly (used by QR codes)
  const [openId, setOpenId] = useState<string | null>(null);
  const infoModel = useMemo(() => models.find((m) => m.id === openId) ?? null, [models, openId]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = q ? models.filter((m) => m.name.toLowerCase().includes(q)) : [...models];
    if (sort !== "default") list.sort((a, b) => collator.compare(a.name, b.name) * (sort === "az" ? 1 : -1));
    return list;
  }, [models, query, sort]);

  const pages = Math.max(1, Math.ceil(filtered.length / MODELS_PER_PAGE));
  const current = Math.min(page, pages);
  const visible = filtered.slice((current - 1) * MODELS_PER_PAGE, current * MODELS_PER_PAGE);

  useEffect(() => setPage(1), [query, sort]);

  const openInfo = useCallback(
    (m: MuseumModel) => {
      setArSupported(null);
      router.push(`${pathname}?model=${m.id}`, { scroll: false });
    },
    [router, pathname],
  );
  const closeInfo = useCallback(() => router.push(pathname, { scroll: false }), [router, pathname]);
  const closeQr = useCallback(() => setQrModel(null), []);

  const goTo = (p: number) => {
    setPage(p);
    document.getElementById("model-grid")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const shareUrl = (m: MuseumModel) =>
    `${typeof window !== "undefined" ? window.location.origin : ""}${pathname}?model=${m.id}`;

  return (
    <>
      <Suspense fallback={null}>
        <ModelParam onChange={setOpenId} />
      </Suspense>
      <div className={styles.toolbar}>
        <label className={styles.search}>
          <SearchIcon />
          <span className="sr-only">Search 3D models</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search 3D models…"
            autoComplete="off"
          />
        </label>
        <div className={styles.controls}>
          <label className={styles.select}>
            <FilterIcon />
            <span className="sr-only">Filter by category</span>
            <select value={category} onChange={(e) => router.push(`/models/${e.target.value}`, { scroll: false })}>
              {CATEGORIES.map((c) => (
                <option key={c.slug} value={c.slug}>
                  Filters: {c.label}
                </option>
              ))}
            </select>
          </label>
          <label className={styles.select}>
            <SortIcon />
            <span className="sr-only">Sort models</span>
            <select value={sort} onChange={(e) => setSort(e.target.value as SortKey)}>
              {SORTS.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
          </label>
          <p className={styles.count} aria-live="polite">
            {filtered.length} {label} Found · Page {current} of {pages}
          </p>
        </div>
      </div>

      <h2 className="sr-only">{label} 3D models</h2>
      {visible.length ? (
        <div id="model-grid" className={styles.grid}>
          {visible.map((m) => (
            <ModelCard key={m.id} model={m} onInfo={openInfo} onQr={setQrModel} />
          ))}
        </div>
      ) : (
        <p className={styles.empty}>Walang 3D model na tumugma sa “{query}”.</p>
      )}

      {pages > 1 && (
        <nav className={styles.pager} aria-label="Model pages">
          <button type="button" onClick={() => goTo(current - 1)} disabled={current === 1} aria-label="Previous page">
            <ChevronLeftIcon />
          </button>
          {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
            <button
              key={p}
              type="button"
              className={cn(p === current && styles.pageActive)}
              aria-current={p === current ? "page" : undefined}
              onClick={() => goTo(p)}
            >
              {p}
            </button>
          ))}
          <button type="button" onClick={() => goTo(current + 1)} disabled={current === pages} aria-label="Next page">
            <ChevronRightIcon />
          </button>
        </nav>
      )}

      <Modal open={!!infoModel} onClose={closeInfo} title={infoModel?.name} size="lg">
        {infoModel && (
          <div className={styles.info}>
            <div className={styles.infoStage}>
              <ModelViewer
                src={infoModel.src}
                alt={`${infoModel.name} 3D model`}
                poster={infoModel.poster}
                loading="eager"
                onArSupport={setArSupported}
              />
            </div>
            <div className={styles.infoText}>
              <p>{infoModel.description}</p>
              <div className={styles.arNote}>
                <ArIcon width={20} height={20} />
                {arSupported === false ? (
                  <span>
                    {!window.matchMedia("(pointer: coarse)").matches
                      ? "Sa computer hindi gumagana ang AR. I-scan ang QR code gamit ang Android o iPhone para makita ito sa AR."
                      : /FBAN|FBAV|FB_IAB|Instagram|Messenger|Line\/|TikTok/i.test(navigator.userAgent)
                        ? "Hindi gumagana ang AR sa loob ng Facebook/Messenger browser. I-tap ang ⋮ at piliin ang “Open in Chrome” (o Safari sa iPhone)."
                        : "Hindi supported ang AR sa browser na ito. Buksan sa Chrome (Android) o Safari (iPhone)."}
                  </span>
                ) : (
                  <span>
                    I-tap ang “View in AR” para ilagay ang model sa harap mo. I-drag para i-rotate, pinch para mag-zoom.
                  </span>
                )}
              </div>
              <button type="button" className={styles.qrLink} onClick={() => setQrModel(infoModel)}>
                Show QR code
              </button>
            </div>
          </div>
        )}
      </Modal>

      <Modal open={!!qrModel} onClose={closeQr} title={qrModel ? `${qrModel.name} · QR code` : undefined} size="sm">
        {qrModel && <QrCode value={shareUrl(qrModel)} fileName={`${qrModel.id}-qr`} />}
      </Modal>
    </>
  );
}
