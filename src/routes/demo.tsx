import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Shell, SectionTitle } from "@/components/Shell";
import { demoSteps } from "@/lib/data";

export const Route = createFileRoute("/demo")({
  head: () => ({
    meta: [
      { title: "Hackathon Demo — إشارة | ISHARA" },
      { name: "description", content: "رحلة المستخدم الكاملة في منصة إشارة في أقل من دقيقة." },
      { property: "og:title", content: "Hackathon Demo — إشارة" },
      { property: "og:description", content: "رحلة المستخدم الكاملة في منصة إشارة." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Demo,
});

const stepLinks = ["/dashboard", "/subjects", "/lesson/fractions", "/videos", "/assistant", "/quiz", "/dashboard", "/dashboard"];

function Demo() {
  const [step, setStep] = useState(0);

  return (
    <Shell>
      <section className="mx-auto max-w-4xl px-4 pt-10 text-center">
        <span className="chip">🎬 عرض الهاكثون</span>
        <h1 className="mt-4 font-display text-4xl font-black leading-tight">
          رحلة المستخدم في <span className="text-gradient">أقل من دقيقة</span>
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">
          تنقّل بين الخطوات لترى كيف تتحول التجربة من دخول بسيط إلى توصية ذكية.
        </p>

        <div className="glass-strong mt-8 rounded-3xl p-8">
          <span className="font-display text-6xl font-black text-primary/30">{step + 1}</span>
          <h2 className="mt-2 font-display text-2xl font-extrabold">{demoSteps[step]}</h2>
          <div className="mt-4 flex justify-center gap-1.5">
            {demoSteps.map((_, i) => (
              <button
                key={i}
                onClick={() => setStep(i)}
                aria-label={`الخطوة ${i + 1}`}
                className={`h-2 rounded-full transition-all ${i === step ? "w-8 bg-primary" : "w-2 bg-muted"}`}
              />
            ))}
          </div>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button onClick={() => setStep((s) => Math.max(0, s - 1))} className="btn-ghost text-sm">السابق</button>
            <Link to={stepLinks[step] as "/dashboard"} className="btn-primary text-sm">جرّب هذه الخطوة ←</Link>
            <button onClick={() => setStep((s) => Math.min(demoSteps.length - 1, s + 1))} className="btn-ghost text-sm">التالي</button>
          </div>
        </div>

        <div className="mt-10 text-right">
          <SectionTitle title="كل الخطوات" />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {demoSteps.map((s, i) => (
              <button
                key={i}
                onClick={() => setStep(i)}
                className={`glass flex items-center gap-3 rounded-2xl p-4 text-right transition-transform hover:-translate-y-1 ${i === step ? "outline-primary/50" : ""}`}
              >
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-primary/15 font-display text-sm font-black text-primary">
                  {i + 1}
                </span>
                <span className="text-sm font-bold">{s}</span>
              </button>
            ))}
          </div>
        </div>
      </section>
    </Shell>
  );
}
