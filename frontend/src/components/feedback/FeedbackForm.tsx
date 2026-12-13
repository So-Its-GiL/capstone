"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/Button";
import { CheckIcon } from "@/components/ui/Icons";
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
      <Image src="/images/guide.webp" alt="" width={700} height={926} className={styles.guide} sizes="160px" aria-hidden />
      <form className={styles.card} onSubmit={submit} noValidate>
        <div className={styles.head}>
          <h2>Share your thoughts with us</h2>
          <p>Kumusta ang visit o experience mo? Basahin namin lahat ng feedback.</p>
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
          <span>Rating</span>
          <StarRating value={rating} onChange={setRating} />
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
