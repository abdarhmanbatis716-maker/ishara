import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Shell, SectionTitle } from "@/components/Shell";
import { subjects } from "@/lib/data";

export const Route = createFileRoute("/subjects")({
  head: () => ({
    meta: [
      { title: "المواد الدراسية — إشارة | ISHARA" },
      { name: "description", content: "مواد التعليم الأساسي والثانوي بلغة الإشارة مع تتبع التقدم." },
      { property: "og:title", content: "المواد الدراسية — إشارة" },
      { property: "og:description", content: "مواد التعليم الأساسي والثانوي بلغة الإشارة." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Subjects,
});

const lessonBySubject: Record<string, string> = {
  arabic: "arabic-letters",
  math: "fractions",
  science: "water-cycle",
  social: "solar-system",
  english: "arabic-letters",
  math2: "fractions",
  physics: "newton",
  chemistry: "water-cycle",
  biology: "water-cycle",
  arabic2: "arabic-letters",
  english2: "arabic-letters",
};

function Subjects() {
  const [stage, setStage] = useState<"primary" | "secondary">("primary");
  const list = subjects.filter((s) => s.stage === stage);

  return (
    <Shell>
      <section className="mx-auto max-w-6xl px-4 pt-8">
        <SectionTitle title="المواد الدراسية" sub="اختر مرحلتك ثم المادة التي تريد التعلم فيها." />

        <div className="glass inline-flex rounded-xl p-1">
          {([
            ["primary", "التعليم الأساسي"],
            ["secondary", "التعليم الثانوي"],
          ] as const).map(([v, label]) => (
            <button
              key={v}
              onClick={() => setStage(v)}
              className={`rounded-lg px-5 py-2 text-sm font-bold transition-colors ${
                stage === v ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((s, i) => (
            <div key={s.id} className={`glass-strong anim anim-${(i % 5) + 1} rounded-2xl p-5 transition-transform hover:-translate-y-1`}>
              <div className="flex items-start justify-between">
                <span className="grid size-14 place-items-center rounded-2xl bg-primary/15 text-3xl">{s.icon}</span>
                <span className="text-sm font-black text-primary">{s.progress}٪</span>
              </div>
              <h3 className="mt-3 font-display text-xl font-extrabold">{s.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{s.lessonsCount} درسًا متاحًا</p>
              <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-muted">
                <div className="h-full rounded-full bg-gradient-to-l from-primary to-mint" style={{ width: `${s.progress}%` }} />
              </div>
              <Link
                to="/lesson/$id"
                params={{ id: lessonBySubject[s.id] ?? "fractions" }}
                className="btn-primary mt-4 w-full text-sm"
              >
                متابعة التعلم
              </Link>
            </div>
          ))}
        </div>
      </section>
    </Shell>
  );
}
