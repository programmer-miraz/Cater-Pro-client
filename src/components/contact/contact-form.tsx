"use client";

import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { toast } from "sonner";

import { API_URL } from "@/lib/api";

type FieldErrors = {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
};

const inputClass =
  "h-11 w-full rounded-xl border border-stone-300 bg-white px-3.5 text-sm outline-none transition placeholder:text-stone-400 focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/15";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  function validate(): FieldErrors {
    const next: FieldErrors = {};

    if (!name.trim()) next.name = "Name is required.";
    if (!email.trim()) next.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = "Enter a valid email address.";
    }
    if (!subject.trim()) next.subject = "Subject is required.";
    if (!message.trim()) next.message = "Message is required.";
    else if (message.trim().length < 10) {
      next.message = "Message must be at least 10 characters.";
    }

    return next;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;

    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setIsSubmitting(true);

    try {
      // Backend-o abar validate hoy - frontend validation enough noy।
      const response = await fetch(`${API_URL}/api/v1/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim(),
          message: message.trim(),
        }),
      });

      const body = await response.json().catch(() => null);

      if (!response.ok) {
        toast.error(body?.message ?? "Could not send your message. Please try again.");
        return;
      }

      toast.success("Message sent! We'll get back to you soon.");
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
      setErrors({});
    } catch {
      toast.error("Could not send your message. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-1.5 text-sm font-medium text-stone-700">
          Name *
          <input
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Your full name"
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
            className={inputClass}
          />
          {errors.name && <span className="text-xs font-normal text-red-600">{errors.name}</span>}
        </label>

        <label className="flex flex-col gap-1.5 text-sm font-medium text-stone-700">
          Email *
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.com"
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            className={inputClass}
          />
          {errors.email && <span className="text-xs font-normal text-red-600">{errors.email}</span>}
        </label>
      </div>

      <label className="flex flex-col gap-1.5 text-sm font-medium text-stone-700">
        Subject *
        <input
          type="text"
          value={subject}
          onChange={(event) => setSubject(event.target.value)}
          placeholder="How can we help?"
          aria-invalid={Boolean(errors.subject)}
          className={inputClass}
        />
        {errors.subject && <span className="text-xs font-normal text-red-600">{errors.subject}</span>}
      </label>

      <label className="flex flex-col gap-1.5 text-sm font-medium text-stone-700">
        Message *
        <textarea
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          rows={5}
          maxLength={2000}
          placeholder="Tell us about your event or question..."
          aria-invalid={Boolean(errors.message)}
          className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm outline-none transition placeholder:text-stone-400 focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/15"
        />
        {errors.message && <span className="text-xs font-normal text-red-600">{errors.message}</span>}
      </label>

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-emerald-900 px-6 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        <Send className="size-4" aria-hidden="true" />
        {isSubmitting ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}
