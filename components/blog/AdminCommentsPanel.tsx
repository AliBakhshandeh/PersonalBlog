"use client";

import { useEffect, useState } from "react";
import type { BlogComment } from "@/lib/comments/store";

export function AdminCommentsPanel() {
  const [comments, setComments] = useState<BlogComment[]>([]);
  const [message, setMessage] = useState("");

  async function loadComments() {
    const response = await fetch("/api/admin/comments", { cache: "no-store" });
    const payload = (await response.json()) as { comments?: BlogComment[]; message?: string };

    if (response.ok) {
      setComments(payload.comments ?? []);
      setMessage("");
    } else {
      setMessage(payload.message ?? "خواندن دیدگاه‌ها انجام نشد.");
    }
  }

  async function approve(id: string) {
    const response = await fetch(`/api/admin/comments/${id}/approve`, { method: "POST" });
    const payload = (await response.json()) as { message?: string };

    if (response.ok) {
      setComments((current) => current.filter((comment) => comment.id !== id));
      setMessage("دیدگاه تایید شد.");
    } else {
      setMessage(payload.message ?? "تایید دیدگاه انجام نشد.");
    }
  }

  useEffect(() => {
    void loadComments();
  }, []);

  return (
    <section className="section admin-comments-panel" dir="rtl">
      {message && <p className="form-message">{message}</p>}
      <div className="comments-list">
        {comments.length ? (
          comments.map((comment) => (
            <article key={comment.id} className="comment-item">
              <strong>{comment.authorName}</strong>
              <p>{comment.message}</p>
              <small>{comment.postSlug}</small>
              <button className="primary-action" type="button" onClick={() => approve(comment.id)}>
                تایید دیدگاه
              </button>
            </article>
          ))
        ) : (
          <p className="blog-empty">دیدگاه در انتظار تایید وجود ندارد.</p>
        )}
      </div>
    </section>
  );
}
