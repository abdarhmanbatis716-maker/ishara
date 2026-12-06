import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { BookOpenCheck, GraduationCap, Heart, HeartHandshake, House, MessageCircle, Search, Sparkles, Stethoscope, Users, X } from "lucide-react";
import { Shell, SectionTitle } from "@/components/Shell";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { dictionaryCategories, dictionaryWords } from "@/lib/data";

export const Route = createFileRoute("/dictionary")({
  head: () => ({
    meta: [
      { title: "قاموس لغة الإشارة 🤟 — إشارة | ISHARA" },
      { name: "description", content: "تعلّم 32 إشارة عربية مصوّرة في قاموس إشارة المرئي والتفاعلي." },
      { property: "og:title", content: "قاموس لغة الإشارة — إشارة" },
      { property: "og:description", content: "قاموس مرئي وتفاعلي للإشارات العربية في التواصل والأسرة والتعليم والصحة." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Dictionary,
});

type DictionaryWord = (typeof dictionaryWords)[number];

const categoryIcons = {
  greetings: MessageCircle,
  family: Users,
  education: GraduationCap,
  feelings: HeartHandshake,
  health: Stethoscope,
  needs: Sparkles,
  general: BookOpenCheck,
} as const;

function getQuizChoices(answer: DictionaryWord) {
  const otherWords = dictionaryWords.filter((item) => item.id !== answer.id);
  const seed = dictionaryWords.findIndex((item) => item.id === answer.id);
  const selected = [answer, otherWords[seed % otherWords.length], otherWords[(seed + 9) % otherWords.length], otherWords[(seed + 17) % otherWords.length]].filter(
    (item): item is DictionaryWord => Boolean(item),
  );
  return [...selected].sort((a, b) => ((a.id.charCodeAt(0) + seed) % 7) - ((b.id.charCodeAt(0) + seed) % 7));
}

function Dictionary() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [selected, setSelected] = useState<DictionaryWord | null>(null);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [showFavorites, setShowFavorites] = useState(false);
  const [quizOpen, setQuizOpen] = useState(false);
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizAnswer, setQuizAnswer] = useState<string | null>(null);

  useEffect(() => {
    const saved = window.localStorage.getItem("ishara-dictionary-favorites");
    if (!saved) return;
    try {
      const parsed: unknown = JSON.parse(saved);
      if (Array.isArray(parsed)) setFavorites(parsed.filter((value): value is string => typeof value === "string"));
    } catch {
      window.localStorage.removeItem("ishara-dictionary-favorites");
    }
  }, []);

  const visibleWords = useMemo(() => {
    const normalizedQuery = query.trim();
    return dictionaryWords.filter((item) => {
      const matchesCategory = category === "all" || item.category === category;
      const matchesQuery = normalizedQuery === "" || item.word.includes(normalizedQuery) || item.meaning.includes(normalizedQuery);
      const matchesFavorites = !showFavorites || favorites.includes(item.id);
      return matchesCategory && matchesQuery && matchesFavorites;
    });
  }, [category, favorites, query, showFavorites]);

  const quizWord = dictionaryWords[quizIndex % dictionaryWords.length];
  const quizChoices = quizWord ? getQuizChoices(quizWord) : [];

  function toggleFavorite(id: string) {
    setFavorites((current) => {
      const next = current.includes(id) ? current.filter((item) => item !== id) : [...current, id];
      window.localStorage.setItem("ishara-dictionary-favorites", JSON.stringify(next));
      return next;
    });
  }

  function nextQuizQuestion() {
    setQuizIndex((current) => (current + 7) % dictionaryWords.length);
    setQuizAnswer(null);
  }

  return (
    <Shell>
      <section className="mx-auto max-w-6xl px-4 pt-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
          <SectionTitle title="قاموس لغة الإشارة 🤟" sub="تعلم الإشارات بطريقة مرئية وتفاعلية" />
          <div className="flex flex-wrap gap-2">
            <Button variant={showFavorites ? "default" : "outline"} onClick={() => setShowFavorites((value) => !value)}>
              <Heart className={showFavorites ? "fill-current" : ""} aria-hidden />
              إشاراتي المفضلة
              <span className="rounded-full bg-background/40 px-2 py-0.5 text-xs">{favorites.length}</span>
            </Button>
            <Button variant="secondary" onClick={() => { setQuizOpen(true); setQuizAnswer(null); }}>
              <BookOpenCheck aria-hidden />
              اختبار الإشارة
            </Button>
          </div>
        </div>

        <div className="glass-strong flex items-center gap-3 rounded-2xl px-4 py-1">
          <Search className="size-5 shrink-0 text-primary" aria-hidden />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="ابحث عن كلمة..."
            aria-label="ابحث عن كلمة"
            className="w-full bg-transparent px-1 py-3 text-base outline-none placeholder:text-muted-foreground"
          />
          {query && (
            <Button variant="ghost" size="icon" onClick={() => setQuery("")} aria-label="مسح البحث">
              <X aria-hidden />
            </Button>
          )}
        </div>

        <div className="mt-4 flex flex-wrap gap-2" aria-label="تصنيفات القاموس">
          <Button size="sm" variant={category === "all" ? "default" : "outline"} onClick={() => setCategory("all")}>
            <House aria-hidden /> الكل
          </Button>
          {dictionaryCategories.map((item) => {
            const Icon = categoryIcons[item.id];
            return (
              <Button key={item.id} size="sm" variant={category === item.id ? "default" : "outline"} onClick={() => setCategory(item.id)}>
                <Icon aria-hidden /> {item.name}
              </Button>
            );
          })}
        </div>

        <div className="mt-5 flex items-center justify-between text-sm text-muted-foreground">
          <p>{visibleWords.length} من {dictionaryWords.length} إشارة</p>
          {showFavorites && <p>إشاراتي المفضلة</p>}
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {visibleWords.map((item) => {
            const isFavorite = favorites.includes(item.id);
            return (
              <article key={item.id} className="glass group relative overflow-hidden rounded-2xl">
                <Button
                  variant="secondary"
                  size="icon"
                  onClick={() => toggleFavorite(item.id)}
                  className="absolute left-3 top-3 z-10 shadow-lg"
                  aria-label={isFavorite ? `إزالة ${item.word} من المفضلة` : `إضافة ${item.word} إلى المفضلة`}
                >
                  <Heart className={isFavorite ? "fill-primary text-primary" : ""} aria-hidden />
                </Button>
                <button type="button" onClick={() => setSelected(item)} className="block w-full text-right">
                  <div className="aspect-[4/3] overflow-hidden bg-muted">
                    <img src={item.image} alt={`إشارة ${item.word}`} className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]" />
                  </div>
                  <div className="p-4 text-center">
                    <h3 className="font-display text-xl font-extrabold">{item.word}</h3>
                    <span className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-primary">
                      شاهد الإشارة
                    </span>
                  </div>
                </button>
              </article>
            );
          })}
          {visibleWords.length === 0 && (
            <div className="col-span-full py-16 text-center">
              <Search className="mx-auto size-8 text-muted-foreground" aria-hidden />
              <p className="mt-3 font-bold">لا توجد إشارات مطابقة.</p>
              <p className="mt-1 text-sm text-muted-foreground">جرّب كلمة أخرى أو غيّر التصنيف.</p>
            </div>
          )}
        </div>
      </section>

      <Dialog open={Boolean(selected)} onOpenChange={(open) => { if (!open) setSelected(null); }}>
        {selected && (
          <DialogContent dir="rtl" className="max-w-xl overflow-hidden p-0">
            <img src={selected.image} alt={`إشارة ${selected.word}`} className="max-h-[55vh] w-full bg-muted object-contain" />
            <DialogHeader className="px-6 pb-6 text-right sm:text-right">
              <DialogTitle className="font-display text-3xl font-black">{selected.word}</DialogTitle>
              <DialogDescription className="text-base leading-7">{selected.meaning}</DialogDescription>
              <Button variant={favorites.includes(selected.id) ? "default" : "outline"} onClick={() => toggleFavorite(selected.id)} className="mt-2 w-full">
                <Heart className={favorites.includes(selected.id) ? "fill-current" : ""} aria-hidden />
                {favorites.includes(selected.id) ? "محفوظة في إشاراتي المفضلة" : "أضف إلى إشاراتي المفضلة"}
              </Button>
            </DialogHeader>
          </DialogContent>
        )}
      </Dialog>

      <Dialog open={quizOpen} onOpenChange={setQuizOpen}>
        {quizWord && (
          <DialogContent dir="rtl" className="max-w-xl">
            <DialogHeader className="text-right sm:text-right">
              <DialogTitle className="font-display text-2xl font-black">ما معنى هذه الإشارة؟</DialogTitle>
              <DialogDescription>اختر الكلمة المطابقة للصورة.</DialogDescription>
            </DialogHeader>
            <img src={quizWord.image} alt="صورة إشارة للاختبار" className="mx-auto aspect-[4/3] max-h-72 w-full rounded-xl bg-muted object-contain" />
            <div className="grid grid-cols-2 gap-2">
              {quizChoices.map((choice) => {
                const answered = quizAnswer !== null;
                const correct = choice.id === quizWord.id;
                const selectedChoice = quizAnswer === choice.id;
                return (
                  <Button
                    key={choice.id}
                    variant={answered && correct ? "default" : answered && selectedChoice ? "destructive" : "outline"}
                    disabled={answered}
                    onClick={() => setQuizAnswer(choice.id)}
                    className="h-auto min-h-11 whitespace-normal py-2"
                  >
                    {choice.word}
                  </Button>
                );
              })}
            </div>
            {quizAnswer && (
              <div className="flex items-center justify-between gap-3 rounded-xl bg-secondary p-3">
                <p className="font-bold">{quizAnswer === quizWord.id ? "إجابة صحيحة" : `الإجابة الصحيحة: ${quizWord.word}`}</p>
                <Button onClick={nextQuizQuestion}>السؤال التالي</Button>
              </div>
            )}
          </DialogContent>
        )}
      </Dialog>
    </Shell>
  );
}