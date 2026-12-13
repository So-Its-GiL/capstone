import type { MuseumModel } from "@/data/models";
import { InfoIcon, QrIcon } from "@/components/ui/Icons";

import styles from "./ModelCard.module.css";
import { ModelViewer } from "./ModelViewer";

type Props = {
  model: MuseumModel;
  onInfo: (model: MuseumModel) => void;
  onQr: (model: MuseumModel) => void;
};

export function ModelCard({ model, onInfo, onQr }: Props) {
  return (
    <article className={styles.card}>
      <div className={styles.stage}>
        <ModelViewer src={model.src} alt={`${model.name} 3D model`} poster={model.poster} arButton="compact" />
      </div>
      <div className={styles.body}>
        <h3 className={styles.name}>{model.name}</h3>
        <div className={styles.actions}>
          <button type="button" className={styles.btn} onClick={() => onQr(model)} aria-label={`QR code for ${model.name}`}>
            <QrIcon width={16} height={16} /> QR
          </button>
          <button type="button" className={`${styles.btn} ${styles.primary}`} onClick={() => onInfo(model)}>
            <InfoIcon width={16} height={16} /> Info
          </button>
        </div>
      </div>
    </article>
  );
}
