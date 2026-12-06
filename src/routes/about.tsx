import { createFileRoute } from "@tanstack/react-router";
import { Shell, SectionTitle } from "@/components/Shell";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "لماذا إشارة؟ — إشارة | ISHARA" },
      { name: "description", content: "المشكلة والحل والفئة المستهدفة والأثر المتوقع والتقنيات المستخدمة في منصة إشارة." },
      { property: "og:title", content: "لماذا إشارة؟ — إشارة" },
      { property: "og:description", content: "قصة المشروع ورؤيته وأثره الاجتماعي والتقني." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

function About() {
  return (
    <Shell>
      <section className="mx-auto max-w-4xl px-4 pt-8">
        <SectionTitle title="لماذا إشارة؟" sub="قصة المشروع: من مشكلة حقيقية إلى حل يمكن توسيعه." />

        <div className="space-y-4">
          {[
            {
              t: "المشكلة",
              i: "❗",
              d: "المحتوى التعليمي العربي المصمم للطلاب الصم وضعاف السمع نادر جدًا، والدروس بلغة الإشارة محدودة، وهذا يجعل الطالب معتمدًا كليًا على وجود مترجم أو معلم متخصص.",
            },
            {
              t: "الحل",
              i: "💡",
              d: "منصة تجمع فيديوهات تعليمية بلغة الإشارة، ونصوصًا مبسطة، وقاموس إشارات، واختبارات تفاعلية، ومساعدًا ذكيًا يتكيف مع مستوى الطالب — كلها في مكان واحد ومتاحة في أي وقت.",
            },
            {
              t: "الفئة المستهدفة",
              i: "🎯",
              d: "الطلاب الصم وضعاف السمع في مرحلتي التعليم الأساسي والثانوي، ومعلموهم، وأولياء أمورهم.",
            },
            {
              t: "الأثر المتوقع",
              i: "🌱",
              d: "رفع معدلات إكمال التعليم لدى الطلاب الصم، وتقليل الاعتماد على المترجم، وتمكين الأسرة من متابعة أبنائها، وبناء أول مكتبة محتوى إشاري عربي قابلة للتوسع.",
            },
            {
              t: "التقنيات المستخدمة",
              i: "⚙️",
              d: "واجهة React حديثة بتصميم متجاوب ومتاح للجميع، بنية خلفية قابلة للتوسع، قاعدة بيانات علائقية، مصادقة آمنة، تخزين للفيديوهات والصور، وواجهة ذكاء اصطناعي قابلة للربط.",
            },
          ].map((s) => (
            <div key={s.t} className="glass rounded-2xl p-6">
              <div className="flex items-center gap-3">
                <span className="grid size-11 place-items-center rounded-xl bg-primary/15 text-xl">{s.i}</span>
                <h2 className="font-display text-xl font-extrabold">{s.t}</h2>
              </div>
              <p className="mt-3 text-sm leading-loose text-muted-foreground">{s.d}</p>
            </div>
          ))}
        </div>

        <div className="glass-strong mt-8 rounded-3xl p-8 text-center">
          <h2 className="font-display text-xl font-extrabold text-primary">رؤيتنا</h2>
          <p className="mx-auto mt-3 max-w-2xl text-lg leading-loose">
            «أن يصبح الوصول إلى التعليم حقًا متاحًا للجميع، دون أن تكون الإعاقة السمعية حاجزًا أمام المعرفة.»
          </p>
        </div>
      </section>
    </Shell>
  );
}
