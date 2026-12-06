import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { Shell, YouTubeEmbed } from "@/components/Shell";
import { lessons } from "@/lib/data";

export const Route = createFileRoute("/lesson/$id")({
  loader: ({ params }) => {
    const lesson = lessons.find((l) => l.id === params.id);
    if (!lesson) throw notFound();
    return { lesson };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "الدرس غير موجود — إشارة" }, { name: "robots", content: "noindex" }] };
    }
    const t = `${loaderData.lesson.title} — إشارة | ISHARA`;
    const d = `درس ${loaderData.lesson.title} في مادة ${loaderData.lesson.subject} بلغة الإشارة مع فيديو ونص مبسط.`;
    return {
      meta: [
        { title: t },
        { name: "description", content: d },
        { property: "og:title", content: t },
        { property: "og:description", content: d },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: LessonPage,
});

function LessonPage() {
  const { lesson } = Route.useLoaderData();
  const [showText, setShowText] = useState(true);
  const [bigText, setBigText] = useState(false);
  const [highContrast, setHighContrast] = useState(false);

  const toggles = [
    { icon: "🤟", label: "لغة الإشارة", active: true, on: () => {} },
    { icon: "📝", label: "النص الكامل", active: showText, on: () => setShowText((v) => !v) },
    { icon: "🔠", label: "تكبير النص", active: bigText, on: () => setBigText((v) => !v) },
    { icon: "🎨", label: "وضع عالي التباين", active: highContrast, on: () => setHighContrast((v) => !v) },
    {
      icon: "🔊",
      label: "قراءة النص صوتيًا",
      active: false,
      on: () => {
        if (typeof window !== "undefined" && "speechSynthesis" in window) {
          const u = new SpeechSynthesisUtterance(lesson.summary);
          u.lang = "ar-SA";
          window.speechSynthesis.speak(u);
        }
      },
    },
  ];

  return (
    <Shell>
      <section className={`mx-auto max-w-4xl px-4 pt-8 ${highContrast ? "contrast-150" : ""}`}>
        <nav className="text-xs text-muted-foreground">
          <Link to="/subjects" className="hover:text-primary">المواد</Link> / {lesson.subject} / {lesson.unit}
        </nav>
        <h1 className="mt-2 font-display text-3xl font-black">{lesson.title}</h1>
        <p className="mt-1 text-sm text-muted-foreground">⏱ {lesson.duration} · فيديو تعليمي مع شرح بلغة الإشارة</p>

        <div className="mt-6">
          <YouTubeEmbed id={lesson.youtubeId} title={lesson.title} large />
        </div>

        {/* Accessibility options */}
        <div className="glass mt-4 rounded-2xl p-4">
          <p className="mb-3 text-sm font-bold">خيارات الوصول</p>
          <div className="flex flex-wrap gap-2">
            {toggles.map((t) => (
              <button
                key={t.label}
                onClick={t.on}
                className={`rounded-xl px-3 py-2 text-xs font-bold outline-1 transition-colors ${
                  t.active
                    ? "bg-primary/15 text-primary outline-primary/40"
                    : "bg-secondary/60 text-muted-foreground outline-border hover:text-foreground"
                }`}
              >
                {t.icon} {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Simple explanation */}
        {showText && (
          <div className="glass-strong mt-6 rounded-2xl p-6">
            <h2 className="font-display text-xl font-extrabold">شرح مبسط</h2>
            <p className={`mt-3 leading-loose text-muted-foreground ${bigText ? "text-xl" : "text-base"}`}>
              {lesson.summary}
            </p>
          </div>
        )}

        {/* Terms */}
        <div className="mt-6">
          <h2 className="font-display text-xl font-extrabold">المصطلحات المهمة</h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {lesson.terms.map((t) => (
              <div key={t.term} className="glass rounded-2xl p-4">
                <p className="font-display text-lg font-extrabold text-primary">{t.term}</p>
                <p className="mt-1 text-sm text-muted-foreground">{t.definition}</p>
                <p className="mt-2 rounded-lg bg-secondary/60 p-2 text-xs">إشارة المصطلح: {t.sign}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Quiz CTA */}
        <div className="glass-strong mt-8 rounded-2xl p-6 text-center">
          <h2 className="font-display text-xl font-extrabold">اختبر فهمك 📝</h2>
          <p className="mt-1 text-sm text-muted-foreground">5 أسئلة قصيرة مع تحليل فوري لأدائك.</p>
          <Link to="/quiz" className="btn-primary mt-4">ابدأ الاختبار</Link>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link to="/assistant" className="btn-ghost text-sm">🤖 لم أفهم — اسأل المساعد</Link>
          <Link to="/dictionary" className="btn-ghost text-sm">🤟 افتح قاموس الإشارة</Link>
        </div>
      </section>
    </Shell>
  );
}
