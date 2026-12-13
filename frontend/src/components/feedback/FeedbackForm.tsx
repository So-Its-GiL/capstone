"use client";

import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/Button";
import { CheckIcon, StarIcon } from "@/components/ui/Icons";
import { ApiError, feedbackApi, type Comment } from "@/lib/feedbackApi";

import styles from "./FeedbackForm.module.css";
import { StarRating } from "./StarRating";

const MAX = 1000;

export function FeedbackForm({ onCreated }: { onCreated: (c: Comment) => void }) {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [rating, setRating] = useState(0);
  const [website, setWebsite] = useState(""); // honeypot
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");

  async function submit(e: FormEvent) {
    e.preventDefault();
    setError("");
    if (name.trim().length < 2) return setError("Pakilagay ang pangalan mo (at least 2 letters).");
    if (!rating) return setError("Pumili ng rating (1–5 stars).");
    if (message.trim().length < 3) return setError("Pakisulat ang comment mo.");

    setStatus("sending");
    try {
      const created = await feedbackApi.create({ name, message, rating, website });
      onCreated(created);
      setStatus("sent");
      setMessage("");
      setRating(0);
      setTimeout(() => setStatus("idle"), 3500);
    } catch (err) {
      setStatus("idle");
      setError(err instanceof ApiError ? err.message : "May error. Subukan ulit.");
    }
  }

  return (
    <div className={styles.wrap}>
      <form className={styles.card} onSubmit={submit} noValidate>
        <div className={styles.head}>
          <span className={styles.badge} aria-hidden>
            <StarIcon width={20} height={20} filled />
          </span>
          <div>
            <h2>Write a review</h2>
            <p>Kumusta ang visit o experience mo? Basahin namin lahat ng feedback.</p>
          </div>
        </div>

        <label className={styles.field}>
          <span>Name</span>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={60}
            placeholder="Juan Dela Cruz"
            autoComplete="name"
            required
          />
        </label>

        <div className={styles.field}>
          <span>Your rating</span>
          <div className={styles.ratingBox}>
            <StarRating value={rating} onChange={setRating} size={30} />
          </div>
        </div>

        <label className={styles.field}>
          <span>Comment</span>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value.slice(0, MAX))}
            rows={5}
            placeholder="Leave your comment here…"
            required
          />
          <small className={styles.counter}>
            {message.length}/{MAX}
          </small>
        </label>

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
          {status === "sending" ? "Sending…" : status === "sent" ? (<><CheckIcon /> Salamat sa feedback!</>) : "Send feedback"}
        </Button>
      </form>
    </div>
  );
}
