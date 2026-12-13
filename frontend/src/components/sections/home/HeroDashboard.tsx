"use client";

import { useEffect, useState } from "react";

import { CATEGORIES, MODELS } from "@/data/models";
import { EXHIBIT_IMAGES } from "@/data/exhibit";
import { QUIZ } from "@/data/quiz";

import styles from "./HeroDashboard.module.css";

// Tour hours: Tuesday–Sunday, 8:00 AM – 5:00 PM (Philippine time)
function tourStatus(now: Date) {
  const ph = new Date(now.toLocaleString("en-US", { timeZone: "Asia/Manila" }));
  const day = ph.getDay(); // 0 = Sunday, 1 = Monday
  const mins = ph.getHours() * 60 + ph.getMinutes();
  const open = day !== 1 && mins >= 8 * 60 && mins < 17 * 60;
  const time = ph.toLocaleTimeString("en-PH", { hour: "numeric", minute: "2-digit" });
  let next = "";
  if (!open) next = day === 1 || (day === 0 && mins >= 17 * 60) ? "Opens Tuesday, 8:00 AM" : mins < 8 * 60 ? "Opens today, 8:00 AM" : "Opens tomorrow, 8:00 AM";
  return { open, time, next };
}

const TIMELINE = [
  { year: "1754", label: "Town founded" },
  { year: "1892", label: "Station opens" },
  { year: "1904", label: "Provincial capital" },
  { year: "1988", label: "Old station closes" },
];

export function HeroDashboard() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 30_000);
    return () => clearInterval(t);
  }, []);
  const status = now ? tourStatus(now) : null;

  const stats = [
    { value: MODELS.length, label: "3D models", sub: `${CATEGORIES.length} categories` },
    { value: EXHIBIT_IMAGES.length, label: "Exhibit photos", sub: "Gallery" },
    { value: QUIZ.length, label: "Quiz questions", sub: "~3 minutes" },
  ];

  return (
    <aside className={styles.panel} aria-label="Museum at a glance">
      <div className={styles.head}>
        <span>Station at a glance</span>
        <span className={styles.code}>SFN</span>
      </div>

      <div className={styles.status} data-open={status?.open ?? false}>
        <span className={styles.dot} aria-hidden />
        <div>
          <strong>{status ? (status.open ? "Open now · Free tour" : "Closed now") : "Tour hours"}</strong>
          <small>{status ? (status.open ? `Until 5:00 PM · PH time ${status.time}` : status.next) : "Tue–Sun · 8 AM–5 PM"}</small>
        </div>
      </div>

      <div className={styles.stats}>
        {stats.map((s) => (
          <div key={s.label} className={styles.stat}>
            <strong>{s.value}</strong>
            <span>{s.label}</span>
            <small>{s.sub}</small>
          </div>
        ))}
      </div>

      <div className={styles.timeline}>
        <span className={styles.tlTitle}>Timeline</span>
        <ol>
          {TIMELINE.map((t) => (
            <li key={t.year}>
              <b>{t.year}</b>
              <span>{t.label}</span>
            </li>
          ))}
        </ol>
      </div>
    </aside>
  );
}
