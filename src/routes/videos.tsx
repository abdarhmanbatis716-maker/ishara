import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Shell, SectionTitle, YouTubeEmbed } from "@/components/Shell";

export const Route = createFileRoute("/videos")({
  head: () => ({
    meta: [
      { title: "مكتبة الفيديوهات التعليمية — إشارة | ISHARA" },
      { name: "description", content: "فيديوهات تعليمية بلغة الإشارة مخصصة للأطفال الصم في الرياضيات والإنجليزية والعربية والعلوم." },
      { property: "og:title", content: "مكتبة الفيديوهات التعليمية — إشارة" },
      { property: "og:description", content: "دروس مرئية مخصصة للأطفال الصم بلغة الإشارة." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Videos,
});

const categories = [
  { id: "all", name: "الكل", icon: "✨" },
  { id: "sign", name: "لغة الإشارة", icon: "🤟" },
  { id: "science", name: "العلوم", icon: "🔬" },
  { id: "math", name: "الرياضيات", icon: "➗" },
  { id: "arabic", name: "اللغة العربية", icon: "📚" },
  { id: "english", name: "الإنجليزية", icon: "🇬🇧" },
];

const videos = [
  // قناة تميم وريم — لغة الإشارة للأطفال
  { id: "0WtBeHjGahc", title: "الحروف | لغة الإشارة — تميم وريم", cat: "sign", desc: "تعلم إشارات الحروف الهجائية مع تميم وريم" },
  { id: "ENUMiIfp_AU", title: "عائلتي | لغة الإشارة — تميم وريم", cat: "sign", desc: "إشارات أفراد العائلة بطريقة ممتعة" },
  { id: "dykjlJDLPwQ", title: "المشاعر | لغة الإشارة — تميم وريم", cat: "sign", desc: "كيف نعبر عن مشاعرنا بالإشارة" },
  { id: "-noTkXzxRNA", title: "الطقس | لغة الإشارة — تميم وريم", cat: "sign", desc: "إشارات الشمس والمطر والرياح" },
  { id: "wnbk2UtTJF4", title: "الأشكال | لغة الإشارة — تميم وريم", cat: "sign", desc: "المربع والدائرة والمثلث بالإشارة" },
  { id: "RwUm-r-BTBA", title: "وسائل النقل | لغة الإشارة — تميم وريم", cat: "sign", desc: "السيارة والطائرة والقطار بالإشارة" },
  { id: "2GgmQLK_raI", title: "الخضروات | لغة الإشارة — تميم وريم", cat: "sign", desc: "أسماء الخضروات بلغة الإشارة" },
  { id: "XRJ8IkCj8dE", title: "الفواكه الصيفية | لغة الإشارة — تميم وريم", cat: "sign", desc: "أسماء الفواكه بلغة الإشارة" },
  // دروس أكاديمية موجهة للصم وبلغة الإشارة
  { id: "HMVG3_TES3U", title: "الشدة بلغة الإشارة للأطفال الصم", cat: "arabic", desc: "قراءة الحروف والكلمات مع شرح كامل بلغة الإشارة" },
  { id: "-cjTQwoH8nM", title: "الأرقام بلغة الإشارة", cat: "math", desc: "تعلم الأرقام والعد بصريًا وبلغة الإشارة" },
  { id: "0no0dEOeSrU", title: "الأرقام الإشارية للصم وضعاف السمع", cat: "math", desc: "شرح واضح لشكل الأعداد باستخدام اليدين" },
  { id: "biyRrYvsQvQ", title: "الحساب ولغة الأرقام للصم", cat: "math", desc: "مقدمة في الأعداد والحساب مع خبيرة لغة إشارة" },
  { id: "yryRvqFXlRc", title: "درس رياضيات للصم وضعاف السمع", cat: "math", desc: "شرح مدرسي للرياضيات بلغة الإشارة" },
  { id: "SJ9sEu8F1ic", title: "الزوايا والأقواس بلغة الإشارة", cat: "math", desc: "درس رياضيات متقدم للصم بلغة الإشارة" },
  { id: "vfEz5ONpGAE", title: "حروف الإنجليزية بلغة الإشارة", cat: "english", desc: "تعليم حروف اللغة الإنجليزية للأطفال الصم" },
  { id: "lYhAAMDQl-Q", title: "أبجدية الإنجليزية بإشارات اليد", cat: "english", desc: "الحروف A–Z بلغة الإشارة مع تدريب مرئي" },
  { id: "a547bRn0N6g", title: "صوت وحركة حرف A بلغة الإشارة", cat: "english", desc: "تعلم الحرف والكلمات المرتبطة به بصريًا" },
  { id: "27-1R6WFYhE", title: "الأرقام الإنجليزية 1–10 بالإشارة", cat: "english", desc: "العد بالإنجليزية ولغة الإشارة للأطفال" },
  { id: "6r8HDsBMk1E", title: "الأرقام الإنجليزية 1–100 بالإشارة", cat: "english", desc: "الأعداد الإنجليزية بلغة الإشارة من مدرسة متخصصة للصم" },
  { id: "al-do-HGuIk", title: "دورة الماء في الطبيعة", cat: "science", desc: "كيف يتبخر الماء ويعود مطرًا" },
  { id: "libKVRa01L8", title: "المجموعة الشمسية", cat: "science", desc: "رحلة بين الكواكب الثمانية" },
  { id: "kKKM8Y-u7ds", title: "قوانين نيوتن للحركة", cat: "science", desc: "الحركة والقوى بأسلوب بسيط" },
  { id: "v1desDduz5M", title: "أساسيات لغة الإشارة", cat: "sign", desc: "كلمات وعبارات أولى بلغة الإشارة" },
  { id: "0FcwzMq4iWg", title: "أبجدية لغة الإشارة", cat: "sign", desc: "تهجئة الحروف بأصابع اليد" },
];

function Videos() {
  const [cat, setCat] = useState("all");
  const [active, setActive] = useState<(typeof videos)[number]>(videos[0]!);
  const list = cat === "all" ? videos : videos.filter((v) => v.cat === cat);

  const selectCategory = (categoryId: string) => {
    setCat(categoryId);
    const firstVideo = categoryId === "all" ? videos[0] : videos.find((video) => video.cat === categoryId);
    if (firstVideo) setActive(firstVideo);
  };

  return (
    <Shell>
      <section className="mx-auto max-w-6xl px-4 pt-8">
        <SectionTitle
          title="مكتبة الفيديوهات التعليمية 🎥"
          sub="كل درس هنا موجّه للصم ويعتمد لغة الإشارة والشرح المرئي، ويُعرض داخل المنصة مباشرة."
        />

        <div className="mb-6 flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => selectCategory(c.id)}
              className={`rounded-xl px-4 py-2 text-sm font-bold outline-1 transition-colors ${
                cat === c.id
                  ? "bg-primary/15 text-primary outline-primary/40"
                  : "bg-secondary/60 text-muted-foreground outline-border hover:text-foreground"
              }`}
            >
              {c.icon} {c.name}
            </button>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <YouTubeEmbed id={active.id} title={active.title} large />
            <div className="glass mt-3 rounded-2xl p-4">
              <h2 className="font-display text-xl font-extrabold">{active.title}</h2>
              <p className="mt-1 text-sm text-muted-foreground">{active.desc}</p>
            </div>
          </div>

          <div className="space-y-3 lg:max-h-[600px] lg:overflow-y-auto">
            {list.map((v) => (
              <button
                key={v.id}
                onClick={() => setActive(v)}
                className={`glass flex w-full items-center gap-3 rounded-2xl p-3 text-right transition-transform hover:-translate-y-0.5 ${
                  active.id === v.id ? "outline-primary/50" : ""
                }`}
              >
                <img
                  src={`https://i.ytimg.com/vi/${v.id}/mqdefault.jpg`}
                  alt={v.title}
                  loading="lazy"
                  className="h-14 w-24 shrink-0 rounded-lg object-cover"
                />
                <span className="min-w-0">
                  <span className="block truncate text-sm font-bold">{v.title}</span>
                  <span className="block truncate text-xs text-muted-foreground">{v.desc}</span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>
    </Shell>
  );
}
