"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/Button";
import {
  ApiError,
  feedbackApi,
  type Comment,
  type CommentSort,
  type RatingSummary as Summary,
} from "@/lib/feedbackApi";

import { CommentItem } from "./CommentItem";
import { FeedbackForm } from "./FeedbackForm";
import styles from "./FeedbackSection.module.css";
import { RatingSummary } from "./RatingSummary";

const PAGE_SIZE = 6;
const SORTS: { value: CommentSort; label: string }[] = [
  { value: "newest", label: "Newest" },
  { value: "highest", label: "Highest Rated" },
  { value: "top", label: "Helpful" },
  { value: "lowest", label: "Lowest" },
];

export function FeedbackSection() {
  const [comments, setComments] = useState<Comment[]>([]);
  const [summary, setSummary] = useState<Summary | null>(null);
  const [sort, setSort] = useState<CommentSort>("newest");
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [freshId, setFreshId] = useState<number | null>(null);
  const [replyTo, setReplyTo] = useState<{ name: string; key: number } | null>(null);
  const formRef = useRef<HTMLDivElement>(null);

  const load = useCallback(async (nextPage: number, nextSort: CommentSort, append: boolean) => {
    setLoading(true);
    setError("");
    try {
      const [list, sum] = await Promise.all([feedbackApi.list(nextPage, nextSort, PAGE_SIZE), feedbackApi.summary()]);
      setComments((prev) =>
        append ? [...prev, ...list.items.filter((c) => !prev.some((p) => p.id === c.id))] : list.items,
      );
      setPages(list.pages);
      setPage(list.page);
      setSummary(sum);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Hindi ma-load ang comments.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load(1, sort, false);
  }, [load, sort]);

  const onCreated = async (c: Comment) => {
    setFreshId(c.id);
    setComments((prev) => [c, ...prev]);
    setSummary(await feedbackApi.summary());
  };

  const onLike = async (id: number) => {
    // optimistic update
    setComments((prev) =>
      prev.map((c) =>
        c.id === id ? { ...c, liked_by_me: !c.liked_by_me, likes: c.likes + (c.liked_by_me ? -1 : 1) } : c,
      ),
    );
    try {
      const res = await feedbackApi.toggleLike(id);
      setComments((prev) =>
        prev.map((c) => (c.id === id ? { ...c, likes: res.likes, liked_by_me: res.liked_by_me } : c)),
      );
    } catch {
      load(1, sort, false);
    }
  };

  const onReply = (name: string) => {
    setReplyTo({ name, key: Date.now() });
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className={styles.section} aria-labelledby="feedback-title">
      <div className="container">
        <header className={styles.head}>
          <p className={styles.eyebrow}>Community &amp; Visitor Voice</p>
          <h1 id="feedback-title" className={styles.title}>
            We&apos;d love to <span>hear from you</span>
          </h1>
          <p className={styles.lead}>
            Your thoughts shape our living history. Share your museum visit experience, browse visitor reviews, and help
            us preserve our heritage.
          </p>
        </header>

        <div className={styles.grid}>
          <div className={styles.formCol} ref={formRef}>
            <FeedbackForm onCreated={onCreated} replyTo={replyTo} />
          </div>

          <div className={styles.listCol}>
            <h2 className={styles.colTitle}>Visitor Reviews &amp; Ratings</h2>
            <RatingSummary summary={summary} />

            <div className={styles.listHead}>
              <div>
                <h2 className={styles.colTitle}>Visitor Comments</h2>
                {summary && <span className={styles.count}>{summary.total} verified reviews</span>}
              </div>
              <div className={styles.sort} role="tablist" aria-label="Sort comments">
                {SORTS.map((o) => (
                  <button
                    key={o.value}
                    type="button"
                    role="tab"
                    aria-selected={sort === o.value}
                    className={sort === o.value ? styles.sortActive : undefined}
                    onClick={() => setSort(o.value)}
                  >
                    {o.label}
                  </button>
                ))}
              </div>
            </div>

            {error && (
              <div className={styles.error} role="alert">
                <p>{error}</p>
                <Button size="sm" variant="light" onClick={() => load(1, sort, false)}>
                  Try again
                </Button>
              </div>
            )}

            {!error && !loading && comments.length === 0 && (
              <div className={styles.empty}>
                <strong>Wala pang review</strong>
                <p>Ikaw na ang mauna mag-share ng experience mo.</p>
              </div>
            )}

            <ul className={styles.list}>
              {comments.map((c) => (
                <CommentItem key={c.id} comment={c} onLike={onLike} onReply={onReply} fresh={c.id === freshId} />
              ))}
            </ul>

            {loading && (
              <ul className={styles.skeletons} aria-hidden>
                {[0, 1, 2].map((i) => (
                  <li key={i} />
                ))}
              </ul>
            )}

            {!loading && page < pages && (
              <Button variant="ghost" className={styles.more} onClick={() => load(page + 1, sort, true)}>
                Load more comments
              </Button>
            )}

            <p className={styles.note}>Static version: naka-save ang comments at likes sa browser na ito lang.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
