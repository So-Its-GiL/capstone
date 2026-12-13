"use client";

import { HeartIcon } from "@/components/ui/Icons";
import type { Comment } from "@/lib/feedbackApi";
import { cn } from "@/lib/cn";

import styles from "./CommentItem.module.css";
import { StarRating } from "./StarRating";

const COLORS = ["#f9004d", "#7c3aed", "#0891b2", "#16a34a", "#ea580c", "#db2777", "#2563eb"];

function timeAgo(iso: string) {
  const diff = (Date.now() - new Date(iso).getTime()) / 1000;
  const units: [number, Intl.RelativeTimeFormatUnit][] = [
    [60, "second"],
    [60, "minute"],
    [24, "hour"],
    [7, "day"],
    [4.35, "week"],
    [12, "month"],
    [Infinity, "year"],
  ];
  let value = diff;
  for (const [step, unit] of units) {
    if (Math.abs(value) < step) {
      return new Intl.RelativeTimeFormat("en", { numeric: "auto" }).format(-Math.round(value), unit);
    }
    value /= step;
  }
  return "";
}

type Props = { comment: Comment; onLike: (id: number) => void; fresh?: boolean };

export function CommentItem({ comment, onLike, fresh }: Props) {
  const color = COLORS[comment.name.length % COLORS.length];
  const initials = comment.name
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join("");

  return (
    <li className={cn(styles.item, fresh && styles.fresh)}>
      <span className={styles.avatar} style={{ background: color }} aria-hidden>
        {initials}
      </span>
      <div className={styles.body}>
        <div className={styles.meta}>
          <strong>{comment.name}</strong>
          <time dateTime={comment.created_at} title={new Date(comment.created_at).toLocaleString()}>
            {timeAgo(comment.created_at)}
          </time>
        </div>
        <StarRating value={comment.rating} readOnly size={15} />
        <p className={styles.message}>{comment.message}</p>
        <button
          type="button"
          className={cn(styles.like, comment.liked_by_me && styles.liked)}
          onClick={() => onLike(comment.id)}
          aria-pressed={comment.liked_by_me}
        >
          <HeartIcon width={16} height={16} filled={comment.liked_by_me} />
          {comment.likes > 0 ? comment.likes : ""} Helpful
        </button>
      </div>
    </li>
  );
}
