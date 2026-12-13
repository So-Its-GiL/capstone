"use client";

import { ReplyIcon, ThumbUpIcon } from "@/components/ui/Icons";
import type { Comment } from "@/lib/feedbackApi";
import { cn } from "@/lib/cn";

import styles from "./CommentItem.module.css";
import { StarRating } from "./StarRating";

const COLORS = ["#9b1627", "#8a5a2b", "#a77a3a", "#5c3b2e", "#7d1120", "#3b3833"];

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

type Props = { comment: Comment; onLike: (id: number) => void; onReply: (name: string) => void; fresh?: boolean };

export function CommentItem({ comment, onLike, onReply, fresh }: Props) {
  const color = COLORS[comment.name.length % COLORS.length];
  const initials = comment.name
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join("");

  return (
    <li className={cn(styles.item, fresh && styles.fresh)}>
      <div className={styles.top}>
        <span className={styles.avatar} style={{ color, borderColor: `${color}33` }} aria-hidden>
          {initials}
        </span>
        <div className={styles.meta}>
          <strong>{comment.name}</strong>
          <span>
            Verified visitor ·{" "}
            <time dateTime={comment.created_at} title={new Date(comment.created_at).toLocaleString()}>
              {timeAgo(comment.created_at)}
            </time>
          </span>
        </div>
        <span className={styles.stars}>
          <StarRating value={comment.rating} readOnly size={15} />
        </span>
      </div>
      <p className={styles.message}>{comment.message}</p>
      {!!comment.tags?.length && (
        <ul className={styles.tags}>
          {comment.tags.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      )}
      <div className={styles.actions}>
        <button
          type="button"
          className={cn(styles.action, comment.liked_by_me && styles.liked)}
          onClick={() => onLike(comment.id)}
          aria-pressed={comment.liked_by_me}
        >
          <ThumbUpIcon width={14} height={14} filled={comment.liked_by_me} />
          Helpful ({comment.likes})
        </button>
        <button type="button" className={styles.action} onClick={() => onReply(comment.name)}>
          <ReplyIcon width={14} height={14} /> Reply
        </button>
      </div>
    </li>
  );
}
