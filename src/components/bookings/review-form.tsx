"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Star } from "lucide-react";
import { toast } from "sonner";

import { apiFetch } from "@/lib/api";

// Shudhu completed + paid booking-e dekhay।
export function ReviewForm({ bookingId }: { bookingId: string }) {
  const router = useRouter();
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;

    if (rating < 1) {
      setError("Please select a star rating.");
      return;
    }
    if (comment.trim().length < 3) {
      setError("Comment must be at least 3 characters.");
      return;
    }

    setError("");
    setIsSubmitting(true);

    try {
      await apiFetch("/reviews", {
        method: "POST",
        body: { bookingId, rating, comment: comment.trim() },
      });
      toast.success("Thank you for your review!");
      router.refresh();
    } catch (caught) {
      const message = caught instanceof Error ? caught.message : "Could not submit your review.";
      setError(message);
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
      <h3 className="text-sm font-semibold text-stone-900">Rate this catering service</h3>
      <p className="mt-0.5 text-xs text-stone-400">
        Your event is completed and paid - share how it went।
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-3 space-y-3">
        <div className="flex items-center gap-1" role="radiogroup" aria-label="Star rating">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              onClick={() => setRating(star)}
              aria-label={`${star} star${star > 1 ? "s" : ""}`}
              aria-pressed={rating === star}
              className="cursor-pointer p-0.5 transition hover:scale-110"
            >
              <Star
                className={`size-6 ${
                  star <= rating ? "fill-[#E7C37A] text-[#B8893E]" : "text-stone-300"
                }`}
                aria-hidden="true"
              />
            </button>
          ))}
          {rating > 0 && <span className="ml-1 text-xs text-stone-400">{rating}/5</span>}
        </div>

        <label className="flex flex-col gap-1.5 text-sm font-medium text-stone-700">
          <span className="sr-only">Your review</span>
          <textarea
            value={comment}
            onChange={(event) => setComment(event.target.value)}
            rows={3}
            maxLength={500}
            placeholder="How was the food and service?"
            className="rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm font-normal outline-none transition focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/15"
          />
        </label>

        {error && (
          <p className="text-xs text-red-600" role="alert">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex h-9 cursor-pointer items-center justify-center rounded-full bg-emerald-900 px-5 text-xs font-semibold text-white transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? "Submitting..." : "Submit Review"}
        </button>
      </form>
    </section>
  );
}
