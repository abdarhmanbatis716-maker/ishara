import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Shell } from "@/components/Shell";
import { aiSuggestions } from "@/lib/data";
import { askIsharaAssistant } from "@/lib/assistant.functions";

export const Route = createFileRoute("/assistant")({
  head: () => ({
    meta: [
      { title: "مساعد إشارة AI 🤖 — إشارة | ISHARA" },
      { name: "description", content: "مساعد تعليمي ذكي يشرح الدروس والمصطلحات بطريقة تناسب مستوى الطالب." },
      { property: "og:title", content: "مساعد إشارة AI — إشارة" },
      { property: "og:description", content: "مساعد تعليمي ذكي يشرح الدروس بطريقة تناسب مستواك." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Assistant,
});

interface ChatMessage {
  role: "user" | "ai";
  text: string;
}

const greeting: ChatMessage = {
  role: "ai",
  text: "أهلًا بك 👋 أنا مساعد إشارة. اسألني عن أي درس أو مصطلح وسأشرحه لك بطريقة بسيطة تناسب مستواك.",
};

const toModelHistory = (messages: ChatMessage[]) =>
  messages.map((m) => ({ role: m.role === "ai" ? ("model" as const) : ("user" as const), text: m.text }));

function Assistant() {
  const [messages, setMessages] = useState<ChatMessage[]>([greeting]);
  const [input, setInput] = useState("");
  const [pending, setPending] = useState(false);

  async function send(text: string) {
    const trimmed = text.trim();
    if (!trimmed || pending) return;
    const withUser = [...messages, { role: "user" as const, text: trimmed }];
    setMessages(withUser);
    setInput("");
    setPending(true);

    // نرسل آخر 12 رسالة فقط ليبقى السياق مركزًا على السؤال الحالي.
    const history = toModelHistory(withUser.slice(0, -1).slice(-12));

    let result: { reply?: string; error?: string };
    try {
      result = await askIsharaAssistant({ data: { history, message: trimmed } });
    } catch {
      result = { error: "تعذر إرسال سؤالك. تحقق من الاتصال ثم حاول مرة أخرى." };
    }

    setMessages((m) => [
      ...m,
      {
        role: "ai",
        text: (result.reply || result.error || "لم أستطع الإجابة الآن. حاول مرة أخرى بعد قليل.")
          .replace(/\*\*/g, "")
          .replace(/^#+ /gm, ""),
      },
    ]);
    setPending(false);
  }

  return (
    <Shell>
      <section className="mx-auto max-w-3xl px-4 pt-8">
        <div className="text-center">
          <span className="grid mx-auto size-16 place-items-center rounded-2xl bg-primary/15 text-3xl">🤖</span>
          <h1 className="mt-3 font-display text-3xl font-black">مساعد إشارة AI</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            مساعد تعليمي ذكي يساعدك على فهم الدروس والمصطلحات بطريقة تناسب مستواك.
          </p>
        </div>

        <div className="glass-strong mt-6 rounded-3xl p-4">
          <div className="max-h-[420px] space-y-3 overflow-y-auto p-1" aria-live="polite">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`max-w-[85%] rounded-2xl p-3 text-sm leading-relaxed ${
                  m.role === "ai"
                    ? "rounded-tr-sm bg-secondary/70 text-foreground"
                    : "ms-auto rounded-tl-sm bg-primary text-primary-foreground"
                }`}
              >
                {m.text}
              </div>
            ))}
            {pending && (
              <div className="max-w-[85%] rounded-2xl rounded-tr-sm bg-secondary/70 p-3 text-sm text-muted-foreground">
                مساعد إشارة يفكر الآن...
              </div>
            )}
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {aiSuggestions.map((s) => (
              <button
                key={s}
                onClick={() => send(s)}
                disabled={pending}
                className="rounded-full bg-secondary/60 px-3 py-1.5 text-xs font-semibold text-muted-foreground outline-1 outline-border transition-colors hover:text-primary disabled:opacity-50"
              >
                {s}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="mt-4 flex items-center gap-2"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="اكتب سؤالك هنا..."
              disabled={pending}
              aria-label="اكتب سؤالك للمساعد"
              className="min-w-0 flex-1 rounded-xl bg-secondary/60 px-4 py-3 text-sm outline-1 outline-border focus:outline-primary/50 disabled:opacity-50"
            />
            <button type="submit" className="btn-primary !px-5 !py-3" disabled={pending}>
              إرسال
            </button>
          </form>
        </div>

        <p className="mt-4 text-center text-xs text-muted-foreground">
          مدعوم بالذكاء الاصطناعي — إجابات مبسطة تناسب الطلاب الصم وضعاف السمع.
        </p>
      </section>
    </Shell>
  );
}
