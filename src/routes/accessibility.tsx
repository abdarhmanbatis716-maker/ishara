import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Shell, SectionTitle } from "@/components/Shell";

export const Route = createFileRoute("/accessibility")({
  head: () => ({
    meta: [
      { title: "مركز إمكانية الوصول — إشارة | ISHARA" },
      { name: "description", content: "خيارات وصول شاملة: تكبير النص، تباين عالٍ، تقليل الحركة، ودعم كامل للعربية RTL." },
      { property: "og:title", content: "مركز إمكانية الوصول — إشارة" },
      { property: "og:description", content: "إمكانية الوصول جزء من فلسفة التصميم، وليست ميزة إضافية." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Accessibility,
});

const options = [
  { icon: "🔠", label: "تكبير النص", desc: "زد حجم الخط ليصبح أوضح" },
  { icon: "🔡", label: "تصغير النص", desc: "قلل حجم الخط لعرض محتوى أكثر" },
  { icon: "🎨", label: "وضع التباين العالي", desc: "ألوان أوضح وحدود أقوى" },
  { icon: "🌙", label: "الوضع الداكن", desc: "مريح للعين في الإضاءة المنخفضة" },
  { icon: "📖", label: "وضع القراءة المريح", desc: "تباعد أكبر بين الأسطر" },
  { icon: "📺", label: "تغيير حجم الفيديو", desc: "كبّر مشغل الفيديو" },
  { icon: "📝", label: "النص بجانب الفيديو", desc: "اقرأ وشاهد في الوقت نفسه" },
  { icon: "🐢", label: "تقليل الحركة", desc: "إيقاف الرسوم المتحركة" },
  { icon: "⌨️", label: "دعم لوحة المفاتيح", desc: "تنقل كامل دون فأرة" },
  { icon: "↔️", label: "دعم RTL كامل", desc: "واجهة عربية من اليمين لليسار" },
];

function Accessibility() {
  const [on, setOn] = useState<string[]>(["الوضع الداكن", "دعم RTL كامل", "دعم لوحة المفاتيح"]);
  const toggle = (l: string) => setOn((v) => (v.includes(l) ? v.filter((x) => x !== l) : [...v, l]));

  return (
    <Shell>
      <section className="mx-auto max-w-5xl px-4 pt-8">
        <SectionTitle
          title="مركز إمكانية الوصول ♿"
          sub="إمكانية الوصول ليست ميزة إضافية — إنها جزء أساسي من فلسفة تصميم إشارة."
        />

        <div className="grid gap-3 sm:grid-cols-2">
          {options.map((o) => {
            const active = on.includes(o.label);
            return (
              <button
                key={o.label}
                onClick={() => toggle(o.label)}
                className={`glass flex items-center justify-between gap-4 rounded-2xl p-4 text-right transition-all hover:-translate-y-0.5 ${
                  active ? "outline-primary/50" : ""
                }`}
              >
                <span className="flex items-center gap-3">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary/15 text-xl">{o.icon}</span>
                  <span>
                    <span className="block text-sm font-bold">{o.label}</span>
                    <span className="block text-xs text-muted-foreground">{o.desc}</span>
                  </span>
                </span>
                <span
                  className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${active ? "bg-primary" : "bg-muted"}`}
                >
                  <span
                    className={`absolute top-1 size-4 rounded-full bg-background transition-all ${active ? "right-1" : "right-6"}`}
                  />
                </span>
              </button>
            );
          })}
        </div>

        <div className="glass-strong mt-8 rounded-3xl p-6">
          <h2 className="font-display text-xl font-extrabold">تعلم حتى بدون إنترنت 📥</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            لأن الاتصال ليس متاحًا دائمًا، صممنا تجربة تعمل بلا إنترنت.
          </p>
          <ol className="mt-4 grid gap-3 sm:grid-cols-5">
            {["تحميل الدرس", "الدراسة بدون اتصال", "حل الاختبار", "حفظ النتائج", "المزامنة عند العودة"].map((s, i) => (
              <li key={i} className="glass rounded-2xl p-4 text-center">
                <span className="grid mx-auto size-8 place-items-center rounded-full bg-primary/15 text-sm font-black text-primary">
                  {i + 1}
                </span>
                <p className="mt-2 text-xs font-bold">{s}</p>
              </li>
            ))}
          </ol>
          <div className="mt-4 flex items-center gap-2 rounded-xl bg-mint/10 p-3 text-sm outline-1 outline-mint/30">
            <span>✅</span>
            <span className="text-muted-foreground">3 دروس محفوظة على جهازك ومتاحة الآن بدون إنترنت.</span>
          </div>
        </div>
      </section>
    </Shell>
  );
}
