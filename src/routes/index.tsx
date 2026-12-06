import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell, SectionTitle, ProgressRing } from "@/components/Shell";
import { lessons, demoSteps } from "@/lib/data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "إشارة | ISHARA — التعليم الذي يُرى... والمعرفة التي تصل للجميع" },
      {
        name: "description",
        content:
          "منصة تعليمية عربية ذكية تمكّن الصم وضعاف السمع من التعلم بلغة الإشارة والنص والصورة والذكاء الاصطناعي.",
      },
      { property: "og:title", content: "إشارة | ISHARA" },
      { property: "og:description", content: "التعليم الذي يُرى... والمعرفة التي تصل للجميع." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Landing,
});

const problems = [
  { icon: "📭", text: "نقص المحتوى التعليمي المصمم للصم" },
  { icon: "", text: "محدودية الدروس بلغة الإشارة" },
  { icon: "🧩", text: "صعوبة فهم المصطلحات العلمية" },
  { icon: "🧑‍🏫", text: "الاعتماد الكبير على المعلم" },
  { icon: "🏠", text: "صعوبة مراجعة الدروس في المنزل" },
  { icon: "📖", text: "تفاوت مستويات القراءة واللغة المكتوبة" },
  { icon: "📉", text: "ضعف أدوات متابعة تقدم الطالب" },
];

const solutions = [
  { icon: "", title: "التعلم بلغة الإشارة", desc: "دروس مصورة بلغة الإشارة العربية مع نصوص مبسطة مرافقة." },
  { icon: "🎥", title: "فيديوهات تعليمية مرئية", desc: "محتوى مرئي غني من يوتيوب مختار بعناية للأطفال." },
  { icon: "📖", title: "محتوى مبسط وواضح", desc: "شرح سهل بلغة بسيطة تناسب مستوى كل طالب." },
  { icon: "📝", title: "اختبارات تفاعلية", desc: "أسئلة متنوعة مع تحليل فوري لنقاط القوة والضعف." },
  { icon: "🤖", title: "مساعد تعليمي ذكي", desc: "ذكاء اصطناعي يشرح ويختبر ويراعي مستوى الطالب." },
  { icon: "📊", title: "تحليل تقدم الطالب", desc: "تقارير وتوصيات ذكية للطالب والمعلم وولي الأمر." },
];

function Landing() {
  const featured = lessons[0]!;
  return (
    <Shell>
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-4 pt-10 md:pt-16">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div className="anim anim-1">
            <span className="chip">منصة تعليمية للطلاب الصم وضعاف السمع</span>
            <h1 className="mt-4 font-display text-4xl font-black leading-[1.15] tracking-tight md:text-5xl">
              التعليم الذي <span className="text-gradient">يُرى</span>...
              <br />
              والمعرفة التي تصل للجميع.
            </h1>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-muted-foreground md:text-lg">
              منصة تعليمية ذكية تمكّن الصم وضعاف السمع من التعلم بلغة الإشارة، والنص، والصورة،
              والذكاء الاصطناعي — في أي وقت ومن أي مكان.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/dashboard" className="btn-primary">ابدأ رحلة التعلم 🚀</Link>
              <Link to="/about" className="btn-ghost">استكشف المنصة</Link>
            </div>
            <div className="mt-8 flex items-center gap-5 text-sm text-muted-foreground">
              <span><b className="text-foreground">+6</b> دروس بلغة الإشارة</span>
              <span className="h-3 w-px bg-border" />
              <span><b className="text-foreground">+12</b> كلمة في القاموس</span>
              <span className="h-3 w-px bg-border" />
              <span><b className="text-foreground">AI</b> مساعد ذكي</span>
            </div>
          </div>

          {/* App mockup */}
          <div className="anim anim-2">
            <div className="floaty glass-strong rounded-[26px] p-4">
              <div className="flex items-center justify-between">
                <span className="chip">أهلًا بعبد الرحمن 👋</span>
                <ProgressRing value={78} size={56} stroke={6} />
              </div>
              <div className="mt-4 overflow-hidden rounded-2xl outline-1 outline-border">
                <div className="flex aspect-video items-center justify-center bg-primary/10" />
              </div>
              <div className="mt-3 rounded-xl bg-secondary/60 p-3">
                <p className="text-xs font-bold text-primary">الرياضيات · وحدة الأعداد</p>
                <p className="mt-0.5 text-sm font-extrabold">{featured.title}</p>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-muted">
                  <div className="h-full w-[78%] rounded-full bg-gradient-to-l from-primary to-mint" />
                </div>
              </div>
              <div className="mt-3 flex items-center gap-2 rounded-xl bg-secondary/60 p-3 text-xs">
                <span className="grid size-7 place-items-center rounded-lg bg-primary/15">🤖</span>
                <p className="text-muted-foreground">مساعد إشارة: «هل تريد مراجعة الكسور قبل الاختبار؟»</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem */}
      <section className="mx-auto max-w-6xl px-4 pt-20">
        <SectionTitle
          title="لأن التعليم يجب ألا يتوقف عند حاجز التواصل."
          sub="ملايين الطلاب الصم في العالم العربي يواجهون يوميًا تحديات تجعل التعلم أصعب مما يجب أن يكون."
        />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {problems.map((p, i) => (
            <div key={i} className="glass flex items-center gap-3 rounded-2xl p-4 transition-transform hover:-translate-y-1">
              {p.icon && (
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-destructive/15 text-xl">
                  {p.icon}
                </span>
              )}
              <p className="text-sm font-semibold leading-snug">{p.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Solution */}
      <section className="mx-auto max-w-6xl px-4 pt-20">
        <SectionTitle
          title="نحوّل المعلومة إلى تجربة يمكن رؤيتها وفهمها والتفاعل معها."
          sub="ست ركائز تجعل التعلم شاملًا ومتاحًا لكل طالب."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {solutions.map((s, i) => (
            <div key={i} className="glass group rounded-2xl p-5 transition-all hover:-translate-y-1 hover:outline-primary/40">
              {s.icon && (
                <span className="grid size-12 place-items-center rounded-xl bg-primary/15 text-2xl transition-transform group-hover:scale-110">
                  {s.icon}
                </span>
              )}
              <h3 className="mt-3 font-display text-lg font-extrabold">{s.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Impact */}
      <section className="mx-auto max-w-6xl px-4 pt-20">
        <div className="glass-strong rounded-[28px] p-8 text-center md:p-12">
          <h2 className="font-display text-2xl font-black md:text-3xl">
            نحن لا نبني منصة فقط... <span className="text-gradient">نحن نبني فرصة.</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-muted-foreground">
            مؤشرات تجريبية من النموذج الأولي — بيانات عرض توضيحي للهاكثون.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-5">
            {[
              { n: "٣٬٢٠٠", l: "طالب مستفيد" },
              { n: "٥٦", l: "درسًا تعليميًا" },
              { n: "٣٥٠", l: "إشارة في القاموس" },
              { n: "١٢٠", l: "اختبارًا تفاعليًا" },
              { n: "٩٢٪", l: "نسبة إكمال التعلم" },
            ].map((s, i) => (
              <div key={i} className="glass rounded-2xl p-4">
                <p className="font-display text-2xl font-black text-primary md:text-3xl">{s.n}</p>
                <p className="mt-1 text-xs text-muted-foreground">{s.l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Demo journey */}
      <section className="mx-auto max-w-6xl px-4 pt-20">
        <SectionTitle title="رحلة المستخدم في أقل من دقيقة" sub="خطوات قليلة وواضحة من الدخول حتى التوصية الذكية." />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {demoSteps.map((s, i) => (
            <div key={i} className="glass flex items-center gap-3 rounded-2xl p-4">
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-primary/15 font-display text-sm font-black text-primary">
                {i + 1}
              </span>
              <p className="text-sm font-semibold">{s}</p>
            </div>
          ))}
        </div>
        <div className="mt-6 text-center">
          <Link to="/demo" className="btn-primary">شاهد عرض الهاكثون 🎬</Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="mx-auto mt-20 max-w-6xl border-t border-border px-4 py-8 text-center text-sm text-muted-foreground">
        <p className="font-display text-lg font-extrabold text-foreground">إشارة | ISHARA</p>
        <p className="mt-1">التعليم الذي يُرى... والمعرفة التي تصل للجميع.</p>
        <div className="mt-4 flex flex-wrap justify-center gap-4 text-xs">
          <Link to="/about" className="hover:text-primary">لماذا إشارة؟</Link>
          <Link to="/teacher" className="hover:text-primary">لوحة المعلم</Link>
          <Link to="/parent" className="hover:text-primary">لوحة ولي الأمر</Link>
          <Link to="/accessibility" className="hover:text-primary">إمكانية الوصول</Link>
        </div>
      </footer>
    </Shell>
  );
}
