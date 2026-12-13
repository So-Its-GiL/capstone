"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";

import { Button } from "@/components/ui/Button";
import { ArrowRightIcon, CheckIcon, PenIcon, UserIcon } from "@/components/ui/Icons";
import { ApiError, FEEDBACK_TAGS, feedbackApi, type Comment } from "@/lib/feedbackApi";
import { cn } from "@/lib/cn";

import styles from "./FeedbackForm.module.css";
import { StarRating } from "./StarRating";

const MAX = 1000;
const FORM_TAGS = FEEDBACK_TAGS.slice(0, 4);

type Props = { onCreated: (c: Comment) => void; replyTo?: { name: string; key: number } | null };

export function FeedbackForm({ onCreated, replyTo }: Props) {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [rating, setRating] = useState(0);
  const [tags, setTags] = useState<string[]>([]);
  const [website, setWebsite] = useState(""); // honeypot
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");
  const textRef = useRef<HTMLTextAreaElement>(null);

  // "Reply" on a comment starts the message with @Name
  useEffect(() => {
    if (!replyTo) return;
    const mention = `@${replyTo.name} `;
    setMessage((m) => (m.startsWith(mention) ? m : mention + m.replace(/^@\S+(\s\S+)?\s/, "")));
    setTimeout(() => textRef.current?.focus({ preventScroll: true }), 400);
  }, [replyTo]);

  const toggleTag = (t: string) => setTags((cur) => (cur.includes(t) ? cur.filter((x) => x !== t) : [...cur, t]));

  async function submit(e: FormEvent) {
    e.preventDefault();
    setError("");
    if (name.trim().length < 2) return setError("Pakilagay ang pangalan mo (at least 2 letters).");
    if (!rating) return setError("Pumili ng rating (1–5 stars).");
    if (message.trim().length < 3) return setError("Pakisulat ang comment mo.");

    setStatus("sending");
    try {
      const created = await feedbackApi.create({ name, message, rating, tags, website });
      onCreated(created);
      setStatus("sent");
      setMessage("");
      setRating(0);
      setTags([]);
      setTimeout(() => setStatus("idle"), 3500);
    } catch (err) {
      setStatus("idle");
      setError(err instanceof ApiError ? err.message : "May error. Subukan ulit.");
    }
  }

  return (
    <form className={styles.card} onSubmit={submit} noValidate>
      <div className={styles.head}>
        <span className={styles.badge} aria-hidden>
          <PenIcon width={20} height={20} />
        </span>
        <div>
          <h2>Write a Review</h2>
          <p>Kumusta ang visit o experience mo? Basahin namin lahat ng feedback.</p>
        </div>
      </div>

      <label className={styles.field}>
        <span>Full Name</span>
        <span className={styles.inputIcon}>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={60}
            placeholder="Juan Dela Cruz"
            autoComplete="name"
            required
          />
          <UserIcon width={16} height={16} aria-hidden />
        </span>
      </label>

      <div className={styles.field}>
        <span>Your Rating</span>
        <StarRating value={rating} onChange={setRating} size={30} />
      </div>

      <label className={styles.field}>
        <span>Your Feedback / Comment</span>
        <textarea
          ref={textRef}
          value={message}
          onChange={(e) => setMessage(e.target.value.slice(0, MAX))}
          rows={4}
          placeholder="Share your thoughts about the exhibits, 3D models, or station visit…"
          required
        />
        <small className={styles.counter}>
          {message.length} / {MAX}
        </small>
      </label>

      <div className={styles.tags} role="group" aria-label="What did you enjoy?">
        {FORM_TAGS.map((t) => (
          <button
            key={t}
            type="button"
            className={cn(styles.tag, tags.includes(t) && styles.tagOn)}
            aria-pressed={tags.includes(t)}
            onClick={() => toggleTag(t)}
          >
            {tags.includes(t) && <CheckIcon width={12} height={12} />}
            {t}
          </button>
        ))}
      </div>

      {/* Honeypot: hidden from people, bots fill it in */}
      <label className={styles.hp} aria-hidden>
        Website
        <input tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
      </label>

      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}

      <Button type="submit" size="lg" disabled={status === "sending"} className={styles.submit}>
        {status === "sending" ? (
          "Sending…"
        ) : status === "sent" ? (
          <>
            <CheckIcon /> Salamat sa feedback!
          </>
        ) : (
          <>
            Submit Feedback <ArrowRightIcon />
          </>
        )}
      </Button>
    </form>
  );
}
