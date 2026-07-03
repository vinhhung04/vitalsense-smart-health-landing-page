"use client";

import { useState } from "react";
import { chatbotMessages } from "@/lib/constants";

type ChatMessage = {
  role: string;
  text: string;
};

const quickReplies = [
  "Show weekly report",
  "What does recovery mean?",
  "How does the band track stress?"
] as const;

export function ChatbotWidget() {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>(() => [...chatbotMessages]);

  const sendMessage = (messageText?: string) => {
    const nextMessage = (messageText ?? draft).trim();
    if (!nextMessage) {
      return;
    }

    setMessages((current) => [...current, { role: "You", text: nextMessage }]);
    setDraft("");
  };

  return (
    <div className="fixed bottom-4 right-4 z-50 sm:bottom-6 sm:right-6">
      <div
        className={`mb-3 w-[min(24rem,calc(100vw-1.5rem))] origin-bottom-right overflow-hidden rounded-[30px] border border-border/65 bg-[linear-gradient(180deg,rgba(255,255,255,0.96),rgba(255,255,255,0.84))] shadow-[0_24px_90px_rgba(7,17,31,0.16)] backdrop-blur-2xl transition-all duration-300 dark:bg-[linear-gradient(180deg,rgba(15,23,42,0.98),rgba(15,23,42,0.88))] ${
          open ? "pointer-events-auto scale-100 opacity-100 translate-y-0" : "pointer-events-none scale-95 opacity-0 translate-y-3"
        }`}
        aria-hidden={!open}
      >
        <div className="bg-[linear-gradient(135deg,rgba(37,99,235,0.96),rgba(34,211,238,0.92))] px-4 py-4 text-white">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-sm font-semibold">VitalSense assistant</p>
              <p className="mt-1 text-xs text-white/80">Product preview support</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-full border border-white/20 bg-white/12 text-white backdrop-blur-md transition hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
              aria-label="Close chatbot"
            >
              <CloseIcon />
            </button>
          </div>
          <div className="mt-4 flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-300 shadow-[0_0_0_6px_rgba(52,211,153,0.18)]" />
            <p className="text-xs font-medium text-white/85">Online and ready to help</p>
          </div>
        </div>

        <div className="max-h-[32rem] space-y-3 overflow-y-auto px-4 py-4">
          {messages.map((message, index) => (
            <div
              key={`${message.role}-${index}`}
              className={`max-w-[86%] rounded-[22px] px-4 py-3 text-sm leading-6 ${
                message.role === "You"
                  ? "ml-auto bg-gradient-to-r from-accent to-cyan-400 text-white shadow-[0_14px_40px_rgba(37,99,235,0.24)]"
                  : "border border-border/55 bg-background text-foreground shadow-soft dark:bg-white/6"
              }`}
            >
              <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.24em] opacity-70">
                {message.role}
              </p>
              <p>{message.text}</p>
            </div>
          ))}
        </div>

        <div className="border-t border-border/65 p-4">
          <div className="mb-3 flex flex-wrap gap-2">
            {quickReplies.map((reply) => (
              <button
                key={reply}
                type="button"
                onClick={() => sendMessage(reply)}
                className="rounded-full border border-border/60 bg-background px-3 py-2 text-xs font-medium text-muted transition hover:border-accent/30 hover:text-foreground dark:bg-white/5"
              >
                {reply}
              </button>
            ))}
          </div>

          <label className="grid gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-muted">
            <span>Ask a question</span>
            <div className="flex gap-2">
              <input
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                className="min-h-11 flex-1 rounded-full border border-border/60 bg-background px-4 text-sm text-foreground outline-none transition placeholder:text-muted focus:border-accent focus:ring-2 focus:ring-accent/15 dark:bg-white/5"
                placeholder="See the weekly report?"
              />
              <button
                type="button"
                onClick={() => sendMessage()}
                className="inline-flex min-h-11 items-center justify-center rounded-full bg-gradient-to-r from-accent to-cyan-400 px-4 text-sm font-semibold text-white shadow-glow transition hover:-translate-y-0.5"
              >
                Send
              </button>
            </div>
          </label>
        </div>
      </div>

      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="group inline-flex min-h-14 items-center gap-3 rounded-full border border-border/65 bg-[linear-gradient(180deg,rgba(255,255,255,0.96),rgba(255,255,255,0.82))] px-4 py-3 text-sm font-semibold text-foreground shadow-[0_20px_60px_rgba(7,17,31,0.14)] backdrop-blur-2xl transition hover:-translate-y-0.5 hover:border-accent/30 hover:shadow-[0_26px_80px_rgba(37,99,235,0.16)] dark:bg-[linear-gradient(180deg,rgba(15,23,42,0.96),rgba(15,23,42,0.84))]"
        aria-label={open ? "Close chatbot" : "Open chatbot"}
        aria-expanded={open}
      >
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-accent to-cyan-300 text-white shadow-glow">
          ?
        </span>
        <span className="flex flex-col items-start">
          <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-muted">
            Assistant
          </span>
          <span>Chat with VitalSense</span>
        </span>
      </button>
    </div>
  );
}

function CloseIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-[18px] w-[18px] fill-none stroke-current stroke-2">
      <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" />
    </svg>
  );
}
