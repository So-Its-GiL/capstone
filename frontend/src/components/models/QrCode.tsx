"use client";

import QRCode from "qrcode";
import { useEffect, useState } from "react";

import { DownloadIcon } from "@/components/ui/Icons";

import styles from "./QrCode.module.css";

export function QrCode({ value, fileName }: { value: string; fileName: string }) {
  const [dataUrl, setDataUrl] = useState<string>("");

  useEffect(() => {
    QRCode.toDataURL(value, {
      width: 480,
      margin: 1,
      errorCorrectionLevel: "M",
      color: { dark: "#141418", light: "#ffffff" },
    })
      .then(setDataUrl)
      .catch(() => setDataUrl(""));
  }, [value]);

  return (
    <div className={styles.wrap}>
      <div className={styles.code}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {dataUrl ? (
          <img src={dataUrl} alt={`QR code linking to ${value}`} width={240} height={240} />
        ) : (
          <span className={styles.skeleton} />
        )}
      </div>
      <p className={styles.hint}>Scan gamit ang phone camera para buksan ang model at i-view sa AR.</p>
      <code className={styles.url}>{value}</code>
      {dataUrl && (
        <a className={styles.download} href={dataUrl} download={`${fileName}.png`}>
          <DownloadIcon width={16} height={16} /> Download QR
        </a>
      )}
    </div>
  );
}
