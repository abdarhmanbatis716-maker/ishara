import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Shell, SectionTitle } from "@/components/Shell";
import { arabicLetters, numbers } from "@/lib/data";

export const Route = createFileRoute("/letters")({
  head: () => ({
    meta: [
      { title: "الحروف والأرقام — إشارة | ISHARA" },
      { name: "description", content: "تعلم لغة الإشارة من البداية: الحروف العربية والأرقام مع تدريب تفاعلي." },
      { property: "og:title", content: "الحروف والأرقام — إشارة" },
      { property: "og:description", content: "تعلم لغة الإشارة من البداية: الحروف والأرقام." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Letters,
});

function Letters() {
  const [picked, setPicked] = useState<string | null>(null);

  return (
    <Shell>
      <section className="mx-auto max-w-6xl px-4 pt-8">
        <SectionTitle title="تعلم لغة الإشارة من البداية" sub="اضغط على أي حرف أو رقم لترى إشارته وتتدرب عليه." />

        <h2 className="mb-3 font-display text-xl font-extrabold">الحروف العربية</h2>
        <div className="grid grid-cols-4 gap-3 sm:grid-cols-7 lg:grid-cols-10">
          {arabicLetters.map((l) => (
            <button
              key={l}
              onClick={() => setPicked(l)}
              className="glass grid aspect-square place-items-center rounded-2xl font-display text-2xl font-black transition-transform hover:-translate-y-1 hover:text-primary"
            >
              {l}
            </button>
          ))}
        </div>

        <h2 className="mb-3 mt-10 font-display text-xl font-extrabold">الأرقام</h2>
        <div className="grid grid-cols-5 gap-3 sm:grid-cols-10">
          {numbers.map((n) => (
            <button
              key={n}
              onClick={() => setPicked(String(n))}
              className="glass grid aspect-square place-items-center rounded-2xl font-display text-2xl font-black transition-transform hover:-translate-y-1 hover:text-primary"
            >
              {n}
            </button>
          ))}
        </div>
        <p className="mt-3 text-sm text-muted-foreground">يمكنك الانتقال لاحقًا إلى الأرقام الأكبر (10 · 20 · 100 · 1000).</p>
      </section>

      {picked && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-background/80 p-4 backdrop-blur-sm" onClick={() => setPicked(null)}>
          <div className="glass-strong w-full max-w-sm rounded-3xl p-6 text-center" onClick={(e) => e.stopPropagation()}>
            <div className="grid aspect-square w-32 mx-auto place-items-center rounded-3xl bg-primary/15 font-display text-6xl font-black text-primary">
              {picked}
            </div>
            <h3 className="mt-4 font-display text-2xl font-black">حرف / رقم «{picked}»</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              شكل اليد لهذه الإشارة يُرسم بثبات أمام الصدر مع حركة خفيفة. كرر الإشارة ثلاث مرات أمام المرآة.
            </p>
            <div className="mt-4 rounded-xl bg-secondary/60 p-3 text-sm">
              <p className="font-bold text-primary">تدريب تفاعلي</p>
              <p className="mt-1 text-muted-foreground">جرّب الإشارة ثم اضغط «أتقنتها» لتضيفها إلى تقدمك.</p>
            </div>
            <div className="mt-4 flex gap-2">
              <button onClick={() => setPicked(null)} className="btn-primary flex-1">✓ أتقنتها</button>
              <button onClick={() => setPicked(null)} className="btn-ghost flex-1">إغلاق</button>
            </div>
          </div>
        </div>
      )}
    </Shell>
  );
}
