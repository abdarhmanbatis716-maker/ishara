import { createFileRoute } from "@tanstack/react-router";
import { Shell, SectionTitle, ProgressRing } from "@/components/Shell";

export const Route = createFileRoute("/parent")({
  head: () => ({
    meta: [
      { title: "لوحة ولي الأمر — إشارة | ISHARA" },
      { name: "description", content: "تابع أداء ابنك: الدروس المكتملة، النتائج، وقت التعلم، ونقاط القوة." },
      { property: "og:title", content: "لوحة ولي الأمر — إشارة" },
      { property: "og:description", content: "تابع أداء ابنك بسهولة ووضوح." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Parent,
});

const timeline = [
  { t: "اليوم · 4:30م", e: "أكمل درس «الكسور البسيطة»", i: "📚" },
  { t: "اليوم · 4:10م", e: "حصل على 8/10 في اختبار الرياضيات", i: "📝" },
  { t: "أمس · 6:00م", e: "تعلم 5 كلمات جديدة من قاموس الإشارة", i: "🤟" },
  { t: "أمس · 5:20م", e: "شاهد فيديو «دورة الماء في الطبيعة»", i: "🎥" },
  { t: "قبل يومين", e: "حصل على شارة «7 أيام متتالية»", i: "🏆" },
];

function Parent() {
  return (
    <Shell>
      <section className="mx-auto max-w-4xl px-4 pt-8">
        <SectionTitle title="أداء عبد الرحمن 👨‍👦" sub="ملخص بسيط وواضح لرحلة ابنك التعليمية." />

        <div className="glass-strong flex flex-wrap items-center gap-6 rounded-3xl p-6">
          <ProgressRing value={78} size={100} stroke={9} />
          <div>
            <p className="font-display text-xl font-extrabold">مستوى التقدم العام: ممتاز</p>
            <p className="mt-1 text-sm text-muted-foreground">أنجز 12 درسًا من أصل 15 هذا الأسبوع.</p>
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { i: "📚", l: "الدروس المكتملة", v: "12 درسًا" },
            { i: "📝", l: "نتائج الاختبارات", v: "متوسط 86٪" },
            { i: "⏱", l: "وقت التعلم", v: "4 ساعات و20 دقيقة" },
            { i: "🎯", l: "نقاط القوة", v: "الجمع · الطرح · القراءة" },
            { i: "⚠", l: "تحتاج مراجعة", v: "الكسور · المقارنة" },
            { i: "🔥", l: "سلسلة التعلم", v: "6 أيام متتالية" },
          ].map((c) => (
            <div key={c.l} className="glass rounded-2xl p-5">
              <span className="text-2xl">{c.i}</span>
              <p className="mt-2 text-xs text-muted-foreground">{c.l}</p>
              <p className="mt-1 text-base font-bold">{c.v}</p>
            </div>
          ))}
        </div>

        <SectionTitle title="نشاط ابنك" />
        <div className="glass-strong rounded-2xl p-5">
          <ol className="space-y-4">
            {timeline.map((t, i) => (
              <li key={i} className="flex gap-3">
                <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-primary/15 text-base">{t.i}</span>
                <div>
                  <p className="text-sm font-bold">{t.e}</p>
                  <p className="text-xs text-muted-foreground">{t.t}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </Shell>
  );
}
