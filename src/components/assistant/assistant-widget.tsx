"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { Bot, Send, Sparkles, Trash2, X } from "lucide-react";

import { ConfirmDialog } from "@/components/common/confirm-dialog";
import { API_URL } from "@/lib/api";

type ChatMessage = { role: "user" | "assistant"; content: string };

const suggestions = [
  "Show me wedding catering packages.",
  "Which package is suitable for 100 guests?",
  "What packages are available for birthdays?",
  "Tell me about package prices.",
];

// Backend history limit: 10 items.
const MAX_HISTORY = 10;

export function AssistantWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [confirmClear, setConfirmClear] = useState(false);

  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll: DOM-er sathe sync rakhar jonno ei useEffect-ta genuinely dorkar।
  useEffect(() => {
    if (!isOpen) return;
    const container = scrollRef.current;
    if (!container) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    container.scrollTo({
      top: container.scrollHeight,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }, [messages, isLoading, isOpen]);

  async function sendMessage(rawText: string) {
    const message = rawText.trim();
    if (!message || isLoading) return;

    setError("");
    setInput("");

    // Age-r conversation history pathai (backend contract onujai)।
    const history = messages.slice(-MAX_HISTORY).map((item) => ({
      role: item.role,
      content: item.content,
    }));

    setMessages((current) => [...current, { role: "user", content: message }]);
    setIsLoading(true);

    try {
      const response = await fetch(`${API_URL}/api/v1/assistant/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, history }),
      });

      const body = await response.json().catch(() => null);

      if (!response.ok || !body?.data?.reply) {
        setError(body?.message ?? "Could not get a reply. Please try again.");
        return;
      }

      setMessages((current) => [...current, { role: "assistant", content: body.data.reply }]);
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setIsLoading(false);
    }
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    // Enter = send, Shift+Enter = new line.
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      void sendMessage(input);
    }
  }

  return (
    <div className="fixed right-4 bottom-4 z-50 flex flex-col items-end gap-3 sm:right-6 sm:bottom-6">
      {isOpen && (
        <section
          aria-label="CaterPro Assistant chat"
          className="flex h-[min(70vh,560px)] w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-2xl"
        >
          {/* Header */}
          <header className="flex items-center justify-between gap-2 bg-emerald-900 px-4 py-3 text-white">
            <div className="flex items-center gap-2.5">
              <span className="flex size-8 items-center justify-center rounded-full bg-white/10 text-[#E7C37A]">
                <Sparkles className="size-4" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-semibold">CaterPro Assistant</p>
                <p className="text-[10px] text-emerald-100/70">Catering help · powered by AI</p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setConfirmClear(true)}
                aria-label="Clear chat"
                className="cursor-pointer flex items-center rounded-md p-1.5 text-emerald-100/80 transition hover:bg-white/10 hover:text-white"
              >
               clear chat <Trash2 className="size-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close chat"
                className="cursor-pointer rounded-md p-1.5 text-emerald-100/80 transition hover:bg-white/10 hover:text-white"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </div>
          </header>

          {/* Messages */}
          <div
            ref={scrollRef}
            role="log"
            aria-live="polite"
            className="flex-1 space-y-3 overflow-y-auto bg-[#FCFBF7] p-4"
          >
            {messages.length === 0 && (
              <div>
                <p className="text-sm font-medium text-stone-700">
                  Hi! I&apos;m the CaterPro Assistant 👋
                </p>
                <p className="mt-1 text-xs text-stone-400">
                  Ask me about our catering packages, menus or prices.
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {suggestions.map((suggestion) => (
                    <button
                      key={suggestion}
                      type="button"
                      onClick={() => void sendMessage(suggestion)}
                      className="cursor-pointer rounded-full border border-stone-200 bg-white px-3 py-1.5 text-left text-[11px] text-stone-600 transition hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-900"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map((message, index) => (
              <div
                key={`${message.role}-${index}`}
                className={message.role === "user" ? "flex justify-end" : "flex justify-start"}
              >
                <p
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2 text-sm whitespace-pre-wrap ${
                    message.role === "user"
                      ? "rounded-br-sm bg-emerald-900 text-white"
                      : "rounded-bl-sm border border-stone-200 bg-white text-stone-700"
                  }`}
                >
                  {message.content}
                </p>
              </div>
            ))}

            {isLoading && (
              <div className="flex justify-start">
                <span
                  className="flex items-center gap-1.5 rounded-2xl rounded-bl-sm border border-stone-200 bg-white px-3.5 py-3"
                  aria-label="Assistant is typing"
                >
                  <span className="size-1.5 animate-bounce rounded-full bg-stone-300" />
                  <span className="size-1.5 animate-bounce rounded-full bg-stone-300 [animation-delay:150ms]" />
                  <span className="size-1.5 animate-bounce rounded-full bg-stone-300 [animation-delay:300ms]" />
                </span>
              </div>
            )}

            {error && (
              <p className="rounded-xl bg-red-50 px-3 py-2 text-xs text-red-700" role="alert">
                {error}
              </p>
            )}
          </div>

          {/* Input */}
          <div className="border-t border-stone-200 bg-white p-3">
            <div className="flex items-end gap-2">
              <label htmlFor="assistant-input" className="sr-only">
                Message to CaterPro Assistant
              </label>
              <textarea
                id="assistant-input"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={handleKeyDown}
                rows={1}
                maxLength={1000}
                placeholder="Ask about packages, menus, prices..."
                className="max-h-24 min-h-10 flex-1 resize-none rounded-xl border  border-emerald-700  bg-white px-3 py-2.5 text-sm outline-none transition focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/15"
              />
              <button
                type="button"
                onClick={() => void sendMessage(input)}
                disabled={!input.trim() || isLoading}
                aria-label="Send message"
                className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-emerald-900 text-white transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Send className="size-4" aria-hidden="true" />
              </button>
            </div>
            <p className="mt-1.5 text-[10px] text-stone-400">
              Enter to send · Shift+Enter for a new line
            </p>
          </div>
        </section>
      )}

      {/* Floating toggle button */}
      <button
        type="button"
        onClick={() => setIsOpen((current) => !current)}
        aria-label={isOpen ? "Close CaterPro Assistant" : "Open CaterPro Assistant"}
        aria-expanded={isOpen}
        className="group relative flex size-14 cursor-pointer items-center justify-center rounded-full bg-emerald-900 text-white shadow-xl transition duration-200 hover:bg-emerald-800 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800"
      >
        {/* Subtle attention ring - reduced motion hole thame */}
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full ring-2 ring-emerald-900/25 motion-safe:animate-ping [animation-duration:2.8s]"
        />
        {isOpen ? (
          <X className="size-6" aria-hidden="true" />
        ) : (
          <Bot
            className="size-6 transition-transform duration-200 group-hover:-rotate-6"
            aria-hidden="true"
          />
        )}
      </button>

      <ConfirmDialog
        open={confirmClear}
        onOpenChange={setConfirmClear}
        title="Clear this conversation?"
        description="All messages in this chat will be removed."
        confirmLabel="Clear chat"
        destructive
        onConfirm={async () => {
          setMessages([]);
          setError("");
        }}
      />
    </div>
  );
}
