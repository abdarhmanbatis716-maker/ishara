import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Shell } from "@/components/Shell";
import { quizQuestions } from "@/lib/data";

export const Route = createFileRoute("/quiz")({
  head: () => ({
    meta: [
      { title: "الاختبارات الذكية — إشارة | ISHARA" },
      { name: "description", content: "اختبارات تفاعلية مع تحليل فوري لنقاط القوة والضعف." },
      { property: "og:title", content: "الاختبارات الذكية — إشارة" },
      { property: "og:description", content: "اختبارات تفاعلية مع تحليل فوري للأداء." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Quiz,
});

function Quiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [done, setDone] = useState(false);

  const score = answers.filter((a, i) => a === quizQuestions[i]?.answer).length;

  function pick(i: number) {
    const next = [...answers, i];
    setAnswers(next);
    if (step + 1 >= quizQuestions.length) setDone(true);
    else setStep(step + 1);
  }

  function reset() {
    setStep(0);
    setAnswers([]);
    setDone(false);
  }

  if (done) {
    return (
      <Shell>
        <section className="mx-auto max-w-2xl px-4 pt-10 text-center">
          <span className="text-6xl">{score >= 4 ? "🎉" : "💪"}</span>
          <h1 className="mt-4 font-display text-3xl font-black">
            نتيجتك: {score}/{quizQuestions.length}
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            {score >= 4 ? "عمل رائع! أنت تتقدم بثبات." : "لا بأس — التعلم رحلة، وسنراجع معًا."}
          </p>

          <div className="glass-strong mt-6 rounded-3xl p-6 text-right">
            <h2 className="font-display text-xl font-extrabold">تحليل الأداء</h2>
            <div className="mt-4 space-y-2">
              <p className="text-sm font-bold text-mint">أنت ممتاز في:</p>
              <p className="text-sm text-muted-foreground">✓ الجمع &nbsp; ✓ الطرح &nbsp; ✓ قراءة الأعداد</p>
              <p className="mt-3 text-sm font-bold text-amberish">تحتاج إلى مراجعة:</p>
              <p className="text-sm text-muted-foreground">⚠ الكسور &nbsp; ⚠ المقارنة بين الكسور</p>
            </div>
            <div className="mt-5 rounded-xl bg-primary/10 p-4 outline-1 outline-primary/30">
              <p className="text-sm font-bold">💡 توصية ذكية</p>
              <p className="mt-1 text-xs text-muted-foreground">بناءً على نتائج هذا الاختبار، ننصحك بمراجعة درس الكسور.</p>
              <Link to="/lesson/$id" params={{ id: "fractions" }} className="mt-3 inline-block text-sm font-bold text-primary">
                راجع نقاط الضعف ←
              </Link>
            </div>
          </div>

          <div className="mt-6 flex justify-center gap-3">
            <button onClick={reset} className="btn-ghost">أعد الاختبار</button>
            <Link to="/dashboard" className="btn-primary">العودة للوحة</Link>
          </div>
        </section>
      </Shell>
    );
  }

  const q = quizQuestions[step]!;

  return (
    <Shell>
      <section className="mx-auto max-w-2xl px-4 pt-10">
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <span>السؤال {step + 1} من {quizQuestions.length}</span>
          <span>📝 اختبار الكسور</span>
        </div>
        <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-muted">
          <div
            className="h-full rounded-full bg-gradient-to-l from-primary to-mint transition-all duration-500"
            style={{ width: `${((step + 1) / quizQuestions.length) * 100}%` }}
          />
        </div>

        <div className="glass-strong mt-6 rounded-3xl p-6">
          <h1 className="font-display text-2xl font-extrabold leading-snug">{q.q}</h1>
          <div className="mt-6 space-y-3">
            {q.options.map((o, i) => (
              <button
                key={i}
                onClick={() => pick(i)}
                className="glass w-full rounded-2xl p-4 text-right text-lg font-bold transition-all hover:-translate-y-0.5 hover:text-primary hover:outline-primary/40"
              >
                {o}
              </button>
            ))}
          </div>
        </div>
      </section>
    </Shell>
  );
}
