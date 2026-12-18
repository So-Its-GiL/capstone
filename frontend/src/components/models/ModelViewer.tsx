"use client";

import { useEffect, useRef, useState, type RefObject } from "react";

import { ArIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/cn";

import styles from "./ModelViewer.module.css";

type Props = {
  src: string;
  alt: string;
  poster?: string;
  className?: string;
  /** Shows the "View in AR" button (only on devices that support AR). */
  ar?: boolean;
  autoRotate?: boolean;
  cameraControls?: boolean;
  loading?: "lazy" | "eager";
  /** "pill" = big centred button (modal), "compact" = small corner chip (cards) */
  arButton?: "pill" | "compact" | "none";
  onArSupport?: (supported: boolean) => void;
  /** Called once the model has loaded. */
  onReady?: () => void;
  /** Gives the parent access to the element, e.g. to call activateAR() from its own button. */
  viewerRef?: RefObject<ModelViewerElement | null>;
};

export type ModelViewerElement = HTMLElement & {
  canActivateAR?: boolean;
  activateAR?: () => Promise<void>;
};

let modelViewerImport: Promise<unknown> | null = null;
function loadModelViewer() {
  // Loaded once, only in the browser (it is a Web Component).
  if (!modelViewerImport) {
    // Models are Draco-compressed; serve the decoder from this site instead of Google's CDN.
    (window as unknown as { ModelViewerElement?: object }).ModelViewerElement = { dracoDecoderLocation: "/draco/" };
    modelViewerImport = import("@google/model-viewer");
  }
  return modelViewerImport;
}

export function ModelViewer({
  src,
  alt,
  poster,
  className,
  ar = true,
  autoRotate = true,
  cameraControls = true,
  loading = "lazy",
  arButton = "pill",
  onArSupport,
  onReady,
  viewerRef,
}: Props) {
  const ownRef = useRef<ModelViewerElement>(null);
  const ref = viewerRef ?? ownRef;
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => {
    loadModelViewer().catch(() => setStatus("error"));
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onProgress = (e: Event) => setProgress((e as CustomEvent<{ totalProgress: number }>).detail.totalProgress);
    // model-viewer picks its AR mode asynchronously (the WebXR check can finish after "load"),
    // so check a few times and only report "unsupported" when it is still false at the end.
    const timers: number[] = [];
    const reportAr = () => {
      if (el.canActivateAR) return onArSupport?.(true);
      timers.push(window.setTimeout(() => el.canActivateAR && onArSupport?.(true), 600));
      timers.push(window.setTimeout(() => onArSupport?.(Boolean(el.canActivateAR)), 1800));
    };
    const onLoad = () => {
      setStatus("ready");
      onReady?.();
      reportAr();
    };
    const onError = () => setStatus("error");
    el.addEventListener("progress", onProgress);
    el.addEventListener("load", onLoad);
    el.addEventListener("error", onError);
    return () => {
      el.removeEventListener("progress", onProgress);
      el.removeEventListener("load", onLoad);
      el.removeEventListener("error", onError);
      timers.forEach(clearTimeout);
    };
  }, [onArSupport, onReady]);

  return (
    <div className={cn(styles.wrap, className)} data-status={status}>
      <model-viewer
        ref={ref}
        className={styles.viewer}
        src={src}
        alt={alt}
        poster={poster}
        loading={loading}
        reveal="auto"
        {...(ar
          ? {
              ar: true,
              "ar-modes": "webxr scene-viewer quick-look",
              "ar-scale": "auto",
              "ar-placement": "floor",
            }
          : {})}
        {...(cameraControls ? { "camera-controls": "", "touch-action": "pan-y" } : {})}
        {...(autoRotate
          ? {
              "auto-rotate": "",
              "auto-rotate-delay": 0,
              "rotation-per-second": "24deg",
            }
          : {})}
        interaction-prompt="none"
        shadow-intensity="1"
        shadow-softness="0.8"
        exposure="1.05"
      >
        {ar && arButton === "none" && <span slot="ar-button" hidden />}
        {ar && arButton !== "none" && (
          <button
            slot="ar-button"
            type="button"
            className={arButton === "pill" ? styles.arButton : styles.arChip}
            aria-label={`View ${alt} in AR`}
          >
            <ArIcon width={arButton === "pill" ? 18 : 15} height={arButton === "pill" ? 18 : 15} />
            {arButton === "pill" ? "View in AR" : "AR"}
          </button>
        )}
        <div slot="progress-bar" className={styles.progress} aria-hidden>
          <span style={{ transform: `scaleX(${progress})` }} />
        </div>
      </model-viewer>
      {status === "error" && <p className={styles.error}>Hindi ma-load ang 3D model.</p>}
    </div>
  );
}
