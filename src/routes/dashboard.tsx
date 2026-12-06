import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Shell, SectionTitle, ProgressRing } from "@/components/Shell";
import { student, lessons } from "@/lib/data";
import { getProfile, saveProfile, clearProfile, grades, roles, type UserProfile } from "@/lib/profile";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "حسابي — إشارة | ISHARA" },
      { name: "description", content: "صفحة حسابك في منصة إشارة: معلوماتك وتقدمك ودروسك." },
      { property: "og:title", content: "حسابي — إشارة" },
      { property: "og:description", content: "صفحة حسابك في منصة إشارة: معلوماتك وتقدمك ودروسك." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Dashboard,
});

const emptyProfile: UserProfile = { name: "", grade: grades[0] ?? "", role: roles[0] ?? "", city: "" };

function OnboardingForm({ initial, onDone }: { initial?: UserProfile | undefined; onDone: (p: UserProfile) => void }) {
  const [form, setForm] = useState<UserProfile>(initial ?? emptyProfile);
  const [error, setError] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) {
      setError("فضلًا أدخل اسمك الكامل.");
      return;
    }
    saveProfile({ ...form, name: form.name.trim(), city: form.city.trim() });
    onDone(form);
  };

  return (
    <Shell>
      <section className="mx-auto max-w-lg px-4 pt-12">
        <div className="anim anim-1 glass-strong rounded-3xl p-6 md:p-8">
          <h1 className="font-display text-2xl font-black md:text-3xl">أهلاً بك في إشارة</h1>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            قبل أن نبدأ، عرّفنا على نفسك لنخصص تجربتك التعليمية. تُحفظ معلوماتك على جهازك فقط.
          </p>
          <form onSubmit={submit} className="mt-6 space-y-4">
            <div>
              <label htmlFor="p-name" className="mb-1.5 block text-sm font-bold">الاسم الكامل</label>
              <input
                id="p-name"
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="مثال: عبد الرحمن باتيس"
                className="w-full rounded-xl border border-border bg-background/60 px-4 py-3 text-sm outline-none focus:border-primary"
              />
            </div>
            <div>
              <label htmlFor="p-role" className="mb-1.5 block text-sm font-bold">أنا...</label>
              <select
                id="p-role"
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
                className="w-full rounded-xl border border-border bg-background/60 px-4 py-3 text-sm outline-none focus:border-primary"
              >
                {roles.map((r) => <option key={r} value={r}>{r}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="p-grade" className="mb-1.5 block text-sm font-bold">الصف الدراسي</label>
              <select
                id="p-grade"
                value={form.grade}
                onChange={(e) => setForm({ ...form, grade: e.target.value })}
                className="w-full rounded-xl border border-border bg-background/60 px-4 py-3 text-sm outline-none focus:border-primary"
              >
                {grades.map((g) => <option key={g} value={g}>{g}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="p-city" className="mb-1.5 block text-sm font-bold">المدينة (اختياري)</label>
              <input
                id="p-city"
                type="text"
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                placeholder="مثال: الرياض"
                className="w-full rounded-xl border border-border bg-background/60 px-4 py-3 text-sm outline-none focus:border-primary"
              />
            </div>
            {error && <p className="text-sm font-bold text-destructive">{error}</p>}
            <button type="submit" className="btn-primary w-full">ابدأ رحلتي التعليمية</button>
          </form>
        </div>
      </section>
    </Shell>
  );
}

function Dashboard() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    setProfile(getProfile());
    setLoaded(true);
  }, []);

  if (!loaded) {
    return (
      <Shell>
        <section className="mx-auto max-w-6xl px-4 pt-8" aria-busy="true" />
      </Shell>
    );
  }

  if (!profile || editing) {
    return (
      <OnboardingForm
        initial={profile ?? undefined}
        onDone={(p) => {
          setProfile(p);
          setEditing(false);
        }}
      />
    );
  }

  return (
    <Shell>
      <section className="mx-auto max-w-6xl px-4 pt-8">
        {/* Profile card */}
        <div className="anim anim-1 glass-strong flex flex-wrap items-center justify-between gap-4 rounded-3xl p-6">
          <div className="flex items-center gap-4">
            <div className="grid h-16 w-16 place-items-center rounded-2xl bg-primary/15 font-display text-2xl font-black text-primary">
              {profile.name.trim().charAt(0)}
            </div>
            <div>
              <h1 className="font-display text-2xl font-black md:text-3xl">مرحبًا بك، {profile.name}</h1>
              <p className="mt-1 text-sm text-muted-foreground">
                {profile.role} · {profile.grade}{profile.city ? ` · ${profile.city}` : ""}
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            <button onClick={() => setEditing(true)} className="btn-ghost text-sm">تعديل بياناتي</button>
            <Link to="/achievements" className="btn-ghost text-sm">إنجازاتي</Link>
          </div>
        </div>

        {/* Stats */}
        <div className="anim anim-2 mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="glass-strong flex items-center gap-4 rounded-2xl p-5">
            <ProgressRing value={student.weeklyProgress} size={76} />
            <div>
              <p className="text-xs text-muted-foreground">تقدمك هذا الأسبوع</p>
              <p className="mt-1 text-sm font-bold">أنجزت {student.completedLessons} درسًا من أصل {student.totalLessons}</p>
            </div>
          </div>
          <div className="glass rounded-2xl p-5">
            <p className="text-xs text-muted-foreground">النقاط</p>
            <p className="mt-2 font-display text-3xl font-black text-amberish">{student.points}</p>
            <p className="mt-1 text-xs text-muted-foreground">+40 نقطة هذا الأسبوع</p>
          </div>
          <div className="glass rounded-2xl p-5">
            <p className="text-xs text-muted-foreground">سلسلة التعلم اليومية</p>
            <p className="mt-2 font-display text-3xl font-black text-primary">{student.streak} أيام</p>
            <p className="mt-1 text-xs text-muted-foreground">استمر! أنت على بعد يوم من إنجاز جديد</p>
          </div>
          <div className="glass rounded-2xl p-5">
            <p className="text-xs text-muted-foreground">الاختبارات</p>
            <p className="mt-2 font-display text-3xl font-black text-mint">8/10</p>
            <p className="mt-1 text-xs text-muted-foreground">متوسط آخر 5 اختبارات</p>
          </div>
        </div>

        {/* Last lesson + recommendations */}
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          <div className="anim anim-3 lg:col-span-2">
            <SectionTitle title="آخر درس" />
            <div className="glass-strong rounded-2xl p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="chip">الرياضيات</span>
                  <h3 className="mt-2 font-display text-xl font-extrabold">{student.lastLesson}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">توقفت عند الدقيقة 7:30</p>
                </div>
                <Link to="/lesson/$id" params={{ id: "fractions" }} className="btn-primary text-sm">أكمل الدرس</Link>
              </div>
              <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-muted">
                <div className="h-full w-[62%] rounded-full bg-gradient-to-l from-primary to-mint" />
              </div>
            </div>

            <SectionTitle title="الدروس المقترحة" />
            <div className="grid gap-3 sm:grid-cols-3">
              {lessons.slice(1, 4).map((l) => (
                <Link
                  key={l.id}
                  to="/lesson/$id"
                  params={{ id: l.id }}
                  className="glass rounded-2xl p-4 transition-transform hover:-translate-y-1"
                >
                  <p className="text-sm font-bold leading-snug">{l.title}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{l.subject} · {l.duration}</p>
                </Link>
              ))}
            </div>
          </div>

          {/* Smart recommendations */}
          <div className="anim anim-4">
            <SectionTitle title="ماذا تتعلم الآن؟" />
            <div className="glass-strong rounded-2xl p-5">
              <div className="rounded-xl bg-primary/10 p-4 outline-1 outline-primary/30">
                <p className="text-sm font-bold">لاحظنا أنك تحتاج إلى مراجعة الكسور.</p>
                <p className="mt-1 text-xs text-muted-foreground">بناءً على نتائج آخر اختبارين.</p>
                <Link to="/lesson/$id" params={{ id: "fractions" }} className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-primary">
                  ابدأ مراجعة الكسور ←
                </Link>
              </div>
              <div className="mt-3 space-y-3">
                <div className="glass rounded-xl p-3 text-sm">
                  <p className="font-bold">اختبار مناسب لمستواك</p>
                  <p className="text-xs text-muted-foreground">اختبار قصير في الجمع — 5 أسئلة</p>
                </div>
                <div className="glass rounded-xl p-3 text-sm">
                  <p className="font-bold">درس جديد مقترح</p>
                  <p className="text-xs text-muted-foreground">دورة الماء في الطبيعة — العلوم</p>
                </div>
              </div>
              <Link to="/assistant" className="btn-ghost mt-4 w-full text-sm">اسأل مساعد إشارة</Link>
            </div>
          </div>
        </div>

        {/* Weekly chart */}
        <div className="anim anim-5 mt-8">
          <SectionTitle title="نشاطك الأسبوعي" />
          <div className="glass rounded-2xl p-5">
            <div className="flex h-36 items-end justify-between gap-2">
              {[40, 65, 30, 80, 55, 90, 70].map((h, i) => (
                <div key={i} className="flex flex-1 flex-col items-center gap-2">
                  <div
                    className="w-full max-w-10 rounded-t-lg bg-gradient-to-t from-primary/40 to-primary transition-all hover:from-primary/70"
                    style={{ height: `${h}%` }}
                  />
                  <span className="text-[10px] text-muted-foreground">
                    {["سبت", "أحد", "اثنين", "ثلاثاء", "أربعاء", "خميس", "جمعة"][i]}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 text-center">
          <button
            onClick={() => { clearProfile(); setProfile(null); }}
            className="text-xs text-muted-foreground underline underline-offset-4 hover:text-foreground"
          >
            حذف بياناتي من هذا الجهاز
          </button>
        </div>
      </section>
    </Shell>
  );
}
