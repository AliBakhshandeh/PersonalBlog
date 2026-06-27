"use client";

import { useState } from "react";

type CommentFormProps = {
  postSlug: string;
};

export function CommentForm({ postSlug }: CommentFormProps) {
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setMessage("");

    const formData = new FormData(event.currentTarget);
    const response = await fetch("/api/comments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        postSlug,
        authorName: formData.get("authorName"),
        message: formData.get("message"),
      }),
    });
    const payload = (await response.json()) as { message?: string };
    setIsSubmitting(false);

    if (response.ok) {
      event.currentTarget.reset();
    }

    setMessage(payload.message ?? "ارسال دیدگاه انجام نشد.");
  }

  return (
    <form className="comment-form" onSubmit={handleSubmit}>
      <label>
        نام
        <input name="authorName" type="text" required />
      </label>
      <label>
        دیدگاه
        <textarea name="message" rows={4} required />
      </label>
      {message && <p className="form-message">{message}</p>}
      <button className="primary-action" type="submit" disabled={isSubmitting}>
        {isSubmitting ? "در حال ثبت..." : "ثبت دیدگاه"}
      </button>
    </form>
  );
}
