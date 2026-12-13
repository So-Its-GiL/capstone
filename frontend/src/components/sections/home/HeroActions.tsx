"use client";

import { useState } from "react";

import { Button } from "@/components/ui/Button";
import { ArrowRightIcon, PlayIcon } from "@/components/ui/Icons";
import { Modal } from "@/components/ui/Modal";
import { SAN_FERNANDO_SUMMARY } from "@/data/history";
import { SITE } from "@/data/site";

import styles from "./HeroSection.module.css";

export function HeroActions() {
  const [open, setOpen] = useState<"story" | "video" | null>(null);
  const close = () => setOpen(null);

  return (
    <>
      <div className={styles.actions}>
        <Button size="lg" onClick={() => setOpen("story")}>
          Read more <ArrowRightIcon />
        </Button>
        <Button size="lg" variant="ghost" onClick={() => setOpen("video")}>
          <span className={styles.playDot}>
            <PlayIcon width={14} height={14} />
          </span>
          Watch video
        </Button>
      </div>

      <Modal open={open === "story"} onClose={close} title="The story of San Fernando">
        <p className={styles.story}>{SAN_FERNANDO_SUMMARY}</p>
        <Button href="/history" variant="dark" size="sm">
          Read the full history <ArrowRightIcon width={16} />
        </Button>
      </Modal>

      <Modal open={open === "video"} onClose={close} title="San Fernando Train Station" size="lg" tone="dark">
        <div className={styles.videoFrame}>
          <iframe
            src={`${SITE.videoEmbedUrl}?autoplay=1&rel=0`}
            title="San Fernando Train Station video"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </Modal>
    </>
  );
}
