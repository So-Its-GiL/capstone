"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import type { MuseumModel } from "@/data/models";
import { ArIcon, ArrowRightIcon, CubeIcon } from "@/components/ui/Icons";

import styles from "./ModelCard.module.css";
import { ModelViewer, type ModelViewerElement } from "./ModelViewer";

type Props = {
  model: MuseumModel;
  onInfo: (model: MuseumModel) => void;
  onQr: (model: MuseumModel) => void;
};

/*
 * Cards first show a still poster (fast first paint, no layout shift). The live
 * 3D viewer is mounted when the card scrolls into view, one card at a time, so
 * a page of 10 models never decodes everything at once.
 */
let queue: Promise<void> = Promise.resolve();
function enqueue(start: (done: () => void) => void) {
  queue = queue.then(
    () =>
      new Promise<void>((resolve) => {
        const finish = () => resolve();
        const timer = window.setTimeout(finish, 4000); // never block the queue on a slow model
        const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 1));
        idle(() =>
          start(() => {
            window.clearTimeout(timer);
            finish();
          }),
        );
      }),
  );
}

export function ModelCard({ model, onInfo, onQr }: Props) {
  const viewer = useRef<ModelViewerElement | null>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const loadedRef = useRef<(() => void) | null>(null);
  const [live, setLive] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    let cancelled = false;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        enqueue((done) => {
          if (cancelled) return done();
          loadedRef.current = done;
          setLive(true);
        });
      },
      { rootMargin: "200px" },
    );
    io.observe(el);
    return () => {
      cancelled = true;
      io.disconnect();
      loadedRef.current?.();
    };
  }, []);

  const onLoaded = useCallback(() => {
    setReady(true);
    loadedRef.current?.();
    loadedRef.current = null;
  }, []);

  // Phones that support AR open it straight away. Before the 3D viewer is ready, phones get the
  // full viewer (with its own AR button) and computers get the QR code to scan.
  const viewAr = () => {
    const el = viewer.current;
    if (el?.canActivateAR && el.activateAR) el.activateAR();
    else if (window.matchMedia("(pointer: coarse)").matches) onInfo(model);
    else onQr(model);
  };

  return (
    <article className={styles.card}>
      <span className={styles.badge}>
        <CubeIcon width={11} height={11} /> 3D model • AR ready
      </span>
      <div className={styles.stage} ref={stageRef}>
        <span className={styles.pedestal} aria-hidden />
        {model.poster && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            className={styles.poster}
            src={model.poster}
            alt=""
            width={480}
            height={480}
            loading="lazy"
            decoding="async"
            data-hidden={ready || undefined}
          />
        )}
        {live && (
          <ModelViewer
            src={model.src}
            alt={`${model.name} 3D model`}
            poster={model.poster}
            arButton="none"
            viewerRef={viewer}
            className={styles.viewer}
            onArSupport={onLoaded}
          />
        )}
      </div>
      <div className={styles.body}>
        <h3 className={styles.name}>{model.name}</h3>
        <p className={styles.sub}>San Fernando Heritage</p>
        <div className={styles.actions}>
          <button type="button" className={styles.btn} onClick={viewAr} aria-label={`View AR: ${model.name}`}>
            <ArIcon width={14} height={14} /> View AR
          </button>
          <button
            type="button"
            className={`${styles.btn} ${styles.primary}`}
            onClick={() => onInfo(model)}
            aria-label={`Interact: ${model.name}`}
          >
            Interact <ArrowRightIcon width={14} height={14} />
          </button>
        </div>
      </div>
    </article>
  );
}
