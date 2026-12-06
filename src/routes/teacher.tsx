import { createFileRoute } from "@tanstack/react-router";
import { Shell, SectionTitle } from "@/components/Shell";
import { teacherStudents } from "@/lib/data";

export const Route = createFileRoute("/teacher")({
  head: () => ({
    meta: [
      { title: "لوحة المعلم — إشارة | ISHARA" },
      { name: "description", content: "إحصائيات الطلاب وإدارة المحتوى ومتابعة من يحتاج دعمًا." },
      { property: "og:title", content: "لوحة المعلم — إشارة" },
      { property: "og:description", content: "إحصائيات الطلاب وإدارة المحتوى التعليمي." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Teacher,
});

function Teacher() {
  return (
    <Shell>
      <section className="mx-auto max-w-6xl px-4 pt-8">
        <SectionTitle title="لوحة المعلم 🧑‍🏫" sub="تابع صفك، أضف المحتوى، واكتشف من يحتاج دعمًا بسرعة." />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { l: "عدد الطلاب", v: "28", i: "👥" },
            { l: "متوسط الدرجات", v: "74٪", i: "📊" },
            { l: "نسبة إكمال الدروس", v: "66٪", i: "✅" },
            { l: "يحتاجون دعمًا", v: "5", i: "⚠️" },
          ].map((s) => (
            <div key={s.l} className="glass rounded-2xl p-5">
              <span className="text-2xl">{s.i}</span>
              <p className="mt-2 font-display text-3xl font-black text-primary">{s.v}</p>
              <p className="mt-1 text-xs text-muted-foreground">{s.l}</p>
            </div>
          ))}
        </div>

        <SectionTitle title="إدارة المحتوى" />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {["＋ إضافة درس", "🎥 رفع فيديو إشارة", "📝 إضافة نص", "🖼 إضافة صور", "🧪 إنشاء اختبار"].map((a) => (
            <button key={a} className="glass rounded-2xl p-4 text-sm font-bold transition-transform hover:-translate-y-1 hover:text-primary">
              {a}
            </button>
          ))}
        </div>

        <SectionTitle title="متابعة الطلاب" />
        <div className="glass-strong overflow-x-auto rounded-2xl">
          <table className="w-full text-right text-sm">
            <thead className="border-b border-border text-xs text-muted-foreground">
              <tr>
                <th className="p-4 font-semibold">اسم الطالب</th>
                <th className="p-4 font-semibold">التقدم</th>
                <th className="p-4 font-semibold">متوسط الدرجات</th>
                <th className="p-4 font-semibold">آخر نشاط</th>
                <th className="p-4 font-semibold">الحالة</th>
              </tr>
            </thead>
            <tbody>
              {teacherStudents.map((s) => (
                <tr key={s.name} className="border-b border-border/50 last:border-0">
                  <td className="p-4 font-bold">{s.name}</td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-24 overflow-hidden rounded-full bg-muted">
                        <div className="h-full rounded-full bg-primary" style={{ width: `${s.progress}%` }} />
                      </div>
                      <span className="text-xs text-muted-foreground">{s.progress}٪</span>
                    </div>
                  </td>
                  <td className="p-4">{s.avg}٪</td>
                  <td className="p-4 text-muted-foreground">{s.last}</td>
                  <td className="p-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-bold ${
                        s.status === "ممتاز"
                          ? "bg-mint/15 text-mint"
                          : s.status === "جيد"
                            ? "bg-primary/15 text-primary"
                            : "bg-destructive/15 text-destructive"
                      }`}
                    >
                      {s.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-muted-foreground">بيانات تجريبية للعرض التوضيحي.</p>
      </section>
    </Shell>
  );
}
