"use client";

import { useRef } from "react";

import type { MuseumModel } from "@/data/models";
import { ArIcon, ArrowRightIcon, CubeIcon } from "@/components/ui/Icons";

import styles from "./ModelCard.module.css";
import { ModelViewer, type ModelViewerElement } from "./ModelViewer";

type Props = {
  model: MuseumModel;
  onInfo: (model: MuseumModel) => void;
  onQr: (model: MuseumModel) => void;
};

export function ModelCard({ model, onInfo, onQr }: Props) {
  const viewer = useRef<ModelViewerElement | null>(null);

  // Phones that support AR open it straight away; everything else gets the QR code to scan.
  const viewAr = () => {
    const el = viewer.current;
    if (el?.canActivateAR && el.activateAR) el.activateAR();
    else onQr(model);
  };

  return (
    <article className={styles.card}>
      <span className={styles.badge}>
        <CubeIcon width={11} height={11} /> 3D model • AR ready
      </span>
      <div className={styles.stage}>
        <span className={styles.pedestal} aria-hidden />
        <ModelViewer
          src={model.src}
          alt={`${model.name} 3D model`}
          poster={model.poster}
          arButton="none"
          viewerRef={viewer}
          className={styles.viewer}
        />
      </div>
      <div className={styles.body}>
        <h3 className={styles.name}>{model.name}</h3>
        <p className={styles.sub}>San Fernando Heritage</p>
        <div className={styles.actions}>
          <button type="button" className={styles.btn} onClick={viewAr} aria-label={`View ${model.name} in AR`}>
            <ArIcon width={14} height={14} /> View AR
          </button>
          <button
            type="button"
            className={`${styles.btn} ${styles.primary}`}
            onClick={() => onInfo(model)}
            aria-label={`Interact with ${model.name}`}
          >
            Interact <ArrowRightIcon width={14} height={14} />
          </button>
        </div>
      </div>
    </article>
  );
}
