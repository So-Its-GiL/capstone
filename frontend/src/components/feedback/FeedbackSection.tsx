"use client";

import { useCallback, useEffect, useState } from "react";

import { Button } from "@/components/ui/Button";
import { ApiError, feedbackApi, type Comment, type CommentSort, type RatingSummary as Summary } from "@/lib/feedbackApi";

import { CommentItem } from "./CommentItem";
import { FeedbackForm } from "./FeedbackForm";
import styles from "./FeedbackSection.module.css";
import { RatingSummary } from "./RatingSummary";

const PAGE_SIZE = 6;

export function FeedbackSection() {
  const [comments, setComments] = useState<Comment[]>([]);
  const [summary, setSummary] = useState<Summary | null>(null);
  const [sort, setSort] = useState<CommentSort>("newest");
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [freshId, setFreshId] = useState<number | null>(null);

  const load = useCallback(async (nextPage: number, nextSort: CommentSort, append: boolean) => {
    setLoading(true);
    setError("");
    try {
      const [list, sum] = await Promise.all([feedbackApi.list(nextPage, nextSort, PAGE_SIZE), feedbackApi.summary()]);
      setComments((prev) => (append ? [...prev, ...list.items.filter((c) => !prev.some((p) => p.id === c.id))] : list.items));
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

  const onCreated = (c: Comment) => {
    setFreshId(c.id);
    setComments((prev) => [c, ...prev]);
    setSummary((s) => {
      if (!s) return s;
      const total = s.total + 1;
      const distribution = { ...s.distribution, [c.rating]: (s.distribution[String(c.rating)] ?? 0) + 1 };
      return { total, distribution, average: Math.round(((s.average * s.total + c.rating) / total) * 100) / 100 };
    });
  };

  const onLike = async (id: number) => {
    // optimistic update
    setComments((prev) =>
      prev.map((c) => (c.id === id ? { ...c, liked_by_me: !c.liked_by_me, likes: c.likes + (c.liked_by_me ? -1 : 1) } : c)),
    );
    try {
      const res = await feedbackApi.toggleLike(id);
      setComments((prev) => prev.map((c) => (c.id === id ? { ...c, likes: res.likes, liked_by_me: res.liked_by_me } : c)));
    } catch {
      load(1, sort, false);
    }
  };

  return (
    <section className={styles.section}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.formCol}>
          <FeedbackForm onCreated={onCreated} />
        </div>

        <div className={styles.listCol}>
          <RatingSummary summary={summary} />

          <div className={styles.listHead}>
            <h2>Visitor comments</h2>
            <label className={styles.sort}>
              <span className="sr-only">Sort comments</span>
              <select value={sort} onChange={(e) => setSort(e.target.value as CommentSort)}>
                <option value="newest">Newest</option>
                <option value="top">Most helpful</option>
                <option value="highest">Highest rating</option>
                <option value="lowest">Lowest rating</option>
              </select>
            </label>
          </div>

          <p className={styles.note}>
            Static version: naka-save ang comments at likes sa browser na ito lang.
          </p>

          {error && (
            <div className={styles.error} role="alert">
              <p>{error}</p>
              <Button size="sm" variant="dark" onClick={() => load(1, sort, false)}>
                Try again
              </Button>
            </div>
          )}

          {!error && !loading && comments.length === 0 && (
            <p className={styles.empty}>Wala pang comment. Ikaw na ang mauna! ✍️</p>
          )}

          <ul className={styles.list}>
            {comments.map((c) => (
              <CommentItem key={c.id} comment={c} onLike={onLike} fresh={c.id === freshId} />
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
            <Button variant="light" className={styles.more} onClick={() => load(page + 1, sort, true)}>
              Load more comments
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
