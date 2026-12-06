import { createFileRoute } from "@tanstack/react-router";
import { Shell, SectionTitle } from "@/components/Shell";
import { badges } from "@/lib/data";

export const Route = createFileRoute("/achievements")({
  head: () => ({
    meta: [
      { title: "إنجازاتي 🏆 — إشارة | ISHARA" },
      { name: "description", content: "شارات وإنجازات تحفّز الطالب على مواصلة التعلم." },
      { property: "og:title", content: "إنجازاتي — إشارة" },
      { property: "og:description", content: "شارات وإنجازات تحفّز الطالب على مواصلة التعلم." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Achievements,
});

function Achievements() {
  return (
    <Shell>
      <section className="mx-auto max-w-5xl px-4 pt-8">
        <SectionTitle title="إنجازاتي 🏆" sub="كل خطوة تستحق الاحتفال — اجمع الشارات وواصل التقدم." />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {badges.map((b) => (
            <div
              key={b.name}
              className={`glass rounded-2xl p-5 text-center transition-transform hover:-translate-y-1 ${
                b.earned ? "outline-primary/40" : "opacity-70"
              }`}
            >
              <span className={`text-5xl ${b.earned ? "" : "grayscale"}`}>{b.icon}</span>
              <p className="mt-3 font-display text-lg font-extrabold">{b.name}</p>
              <p className="mt-1 text-xs text-muted-foreground">{b.desc}</p>
              {b.earned ? (
                <p className="mt-3 inline-block rounded-full bg-mint/15 px-3 py-1 text-xs font-bold text-mint">✓ تم الحصول عليها</p>
              ) : (
                <div className="mt-3">
                  <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                    <div className="h-full rounded-full bg-primary/70" style={{ width: `${b.progress ?? 0}%` }} />
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">{b.progress}٪ نحو الإنجاز</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </Shell>
  );
}
