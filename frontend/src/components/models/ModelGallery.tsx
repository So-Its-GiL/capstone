"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";

import { ArIcon, ChevronLeftIcon, ChevronRightIcon, SearchIcon } from "@/components/ui/Icons";
import { Modal } from "@/components/ui/Modal";
import { MODELS_PER_PAGE, type MuseumModel } from "@/data/models";
import { cn } from "@/lib/cn";

import styles from "./ModelGallery.module.css";
import { ModelCard } from "./ModelCard";
import { ModelViewer } from "./ModelViewer";
import { QrCode } from "./QrCode";

export function ModelGallery({ models }: { models: MuseumModel[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();

  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [qrModel, setQrModel] = useState<MuseumModel | null>(null);
  const [arSupported, setArSupported] = useState<boolean | null>(null);

  // ?model=<id> opens the info viewer directly (used by QR codes)
  const openId = params.get("model");
  const infoModel = useMemo(() => models.find((m) => m.id === openId) ?? null, [models, openId]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? models.filter((m) => m.name.toLowerCase().includes(q)) : models;
  }, [models, query]);

  const pages = Math.max(1, Math.ceil(filtered.length / MODELS_PER_PAGE));
  const current = Math.min(page, pages);
  const visible = filtered.slice((current - 1) * MODELS_PER_PAGE, current * MODELS_PER_PAGE);

  useEffect(() => setPage(1), [query]);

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
        <p className={styles.count} aria-live="polite">
          {filtered.length} {filtered.length === 1 ? "model" : "models"} · Page {current} of {pages}
        </p>
      </div>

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
                    Hindi supported ang AR sa device na ito. I-scan ang QR code gamit ang Android (ARCore) o iPhone
                    para makita ito sa AR.
                  </span>
                ) : (
                  <span>I-tap ang “View in AR” para ilagay ang model sa harap mo. I-drag para i-rotate, pinch para mag-zoom.</span>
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
