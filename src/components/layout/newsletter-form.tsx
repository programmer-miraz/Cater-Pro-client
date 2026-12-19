"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import { toast } from "sonner";

// Newsletter UI only - backend subscription system ekhono nei।
export function NewsletterForm() {
  const [email, setEmail] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email.trim()) return;
    toast.info("Newsletter subscription will be available soon.");
    setEmail("");
  }

  return (
    <form onSubmit={handleSubmit} className="flex w-full max-w-sm flex-col gap-2 sm:flex-row">
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <input
        id="newsletter-email"
        type="email"
        required
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder="you@example.com"
        className="h-10 flex-1 rounded-full border border-white/20 bg-white/10 py-3 sm:py-0 px-4 text-sm text-white placeholder:text-emerald-100/40 outline-none transition focus:border-[#E7C37A]/60 focus:ring-2 focus:ring-[#E7C37A]/20"
      />
      <button
        type="submit"
        className="inline-flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#E7C37A] px-5 text-xs font-semibold text-emerald-950 transition hover:bg-[#d9b468]"
      >
        Subscribe
        <ArrowRight className="size-3.5" aria-hidden="true" />
      </button>
    </form>
  );
}
