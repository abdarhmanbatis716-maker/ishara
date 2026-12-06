// Demo data for منصة إشارة | ISHARA — بيانات تجريبية للعرض في الهاكثون
import { signImages } from "@/assets/dictionary";

export interface Lesson {
  id: string;
  title: string;
  subject: string;
  unit: string;
  duration: string;
  youtubeId: string;
  summary: string;
  terms: { term: string; definition: string; sign: string }[];
}

export interface Subject {
  id: string;
  name: string;
  icon: string;
  stage: "primary" | "secondary";
  lessonsCount: number;
  progress: number;
  color: string;
}

export const subjects: Subject[] = [
  { id: "arabic", name: "اللغة العربية", icon: "📚", stage: "primary", lessonsCount: 24, progress: 64, color: "primary" },
  { id: "math", name: "الرياضيات", icon: "➗", stage: "primary", lessonsCount: 30, progress: 78, color: "amberish" },
  { id: "science", name: "العلوم", icon: "🔬", stage: "primary", lessonsCount: 20, progress: 45, color: "mint" },
  { id: "social", name: "الدراسات الاجتماعية", icon: "🌍", stage: "primary", lessonsCount: 16, progress: 30, color: "primary" },
  { id: "english", name: "اللغة الإنجليزية", icon: "🇬🇧", stage: "primary", lessonsCount: 22, progress: 52, color: "amberish" },
  { id: "math2", name: "الرياضيات", icon: "➗", stage: "secondary", lessonsCount: 34, progress: 40, color: "amberish" },
  { id: "physics", name: "الفيزياء", icon: "⚛️", stage: "secondary", lessonsCount: 26, progress: 35, color: "primary" },
  { id: "chemistry", name: "الكيمياء", icon: "🧪", stage: "secondary", lessonsCount: 24, progress: 28, color: "mint" },
  { id: "biology", name: "الأحياء", icon: "🧬", stage: "secondary", lessonsCount: 22, progress: 48, color: "primary" },
  { id: "arabic2", name: "اللغة العربية", icon: "📚", stage: "secondary", lessonsCount: 28, progress: 58, color: "amberish" },
  { id: "english2", name: "اللغة الإنجليزية", icon: "🇬🇧", stage: "secondary", lessonsCount: 26, progress: 44, color: "mint" },
];

export const lessons: Lesson[] = [
  {
    id: "fractions",
    title: "الرياضيات للصم وضعاف السمع",
    subject: "الرياضيات",
    unit: "وحدة الأعداد والعمليات",
    duration: "12 دقيقة",
    youtubeId: "yryRvqFXlRc",
    summary:
      "الكسر هو جزء من كلٍّ كامل. عندما نقسم تفاحة إلى نصفين، كل جزء يسمى نصفًا ونكتبه ½. البسط هو العدد في الأعلى ويخبرنا كم جزءًا أخذنا، والمقام في الأسفل ويخبرنا إلى كم جزء قسمنا الكل.",
    terms: [
      { term: "الكسر", definition: "جزء من شيء كامل مقسوم إلى أجزاء متساوية", sign: "🤟 تُرسم خطًا أفقيًا باليد ثم يُشار فوقه وتحته" },
      { term: "البسط", definition: "العدد أعلى الكسر، يمثل الأجزاء المأخوذة", sign: "✋ يد مفتوحة ترتفع للأعلى" },
      { term: "المقام", definition: "العدد أسفل الكسر، يمثل مجموع الأجزاء", sign: "🤲 يدان مفتوحتان للأسفل" },
    ],
  },
  {
    id: "water-cycle",
    title: "دورة الماء في الطبيعة",
    subject: "العلوم",
    unit: "وحدة الأرض والفضاء",
    duration: "10 دقائق",
    youtubeId: "al-do-HGuIk",
    summary:
      "الماء يدور في الطبيعة باستمرار: تسخن الشمس ماء البحار فيتبخر ويصعد إلى السماء، ثم يتكاثف ويتحول إلى سحب، وبعدها يسقط مطرًا أو ثلجًا، ليعود إلى الأنهار والبحار من جديد.",
    terms: [
      { term: "التبخر", definition: "تحول الماء من سائل إلى بخار بفعل الحرارة", sign: "💨 أصابع تتصاعد للأعلى كالبخار" },
      { term: "التكاثف", definition: "تحول البخار إلى قطرات ماء صغيرة", sign: "🤏 أصابع تتجمع وتنكمش" },
      { term: "الهطول", definition: "سقوط الماء من السحب مطرًا أو ثلجًا", sign: "🌧 أصابع تتحرك للأسفل كالمطر" },
    ],
  },
  {
    id: "arabic-letters",
    title: "الحروف الهجائية وأصواتها",
    subject: "اللغة العربية",
    unit: "وحدة القراءة والكتابة",
    duration: "8 دقائق",
    youtubeId: "0WtBeHjGahc",
    summary:
      "اللغة العربية تحتوي على 28 حرفًا. كل حرف له شكل وصوت. نتعلم الحروف بالصور والإشارات: حرف الألف مثل العصا الطويلة، وحرف الباء مثل الصحن وتحته نقطة.",
    terms: [
      { term: "الحرف", definition: "علامة مكتوبة تمثل صوتًا من أصوات اللغة", sign: "☝️ إصبع يرسم حرفًا في الهواء" },
      { term: "النقطة", definition: "علامة صغيرة تميز بعض الحروف عن غيرها", sign: "👆 إصبع يشير إلى نقطة صغيرة" },
    ],
  },
  {
    id: "solar-system",
    title: "المجموعة الشمسية",
    subject: "العلوم",
    unit: "وحدة الأرض والفضاء",
    duration: "14 دقيقة",
    youtubeId: "libKVRa01L8",
    summary:
      "الشمس نجم كبير في مركز مجموعتنا الشمسية، وتدور حولها ثمانية كواكب منها الأرض التي نعيش عليها. أقرب الكواكب للشمس عطارد، وأبعدها نبتون. الأرض هي الكوكب الوحيد المعروف الذي توجد عليه حياة.",
    terms: [
      { term: "الكوكب", definition: "جسم سماوي كبير يدور حول نجم مثل الشمس", sign: "🌍 يد تدور حول قبضة تمثل الشمس" },
      { term: "المدار", definition: "الطريق الذي يسلكه الكوكب حول الشمس", sign: "🔄 إصبع يرسم دائرة في الهواء" },
    ],
  },
  {
    id: "newton",
    title: "قانون نيوتن الأول",
    subject: "الفيزياء",
    unit: "وحدة الحركة والقوى",
    duration: "11 دقيقة",
    youtubeId: "kKKM8Y-u7ds",
    summary:
      "الجسم الساكن يبقى ساكنًا، والجسم المتحرك يبقى متحركًا بسرعة ثابتة، ما لم تؤثر عليه قوة خارجية. لهذا نشعر بجسدنا يميل عندما تتوقف السيارة فجأة!",
    terms: [
      { term: "القوة", definition: "دفع أو سحب يغير حركة الجسم", sign: "💪 قبضة تدفع للأمام" },
      { term: "القصور الذاتي", definition: "ميل الجسم لمقاومة تغيير حالته الحركية", sign: "🧍 يد ثابتة تقاوم الدفع" },
    ],
  },
  {
    id: "addition",
    title: "الحساب ولغة الأرقام بالإشارة",
    subject: "الرياضيات",
    unit: "وحدة الأعداد والعمليات",
    duration: "9 دقائق",
    youtubeId: "biyRrYvsQvQ",
    summary:
      "الجمع يعني ضم الأشياء معًا: 3 تفاحات + 2 تفاحة = 5 تفاحات. والطرح يعني أخذ جزء بعيدًا: 5 تفاحات - 2 = 3 تفاحات. نستخدم أصابعنا والصور لنعد بسهولة.",
    terms: [
      { term: "الجمع", definition: "ضم عددين أو أكثر للحصول على المجموع", sign: "➕ يدان تتقاربان وتجتمعان" },
      { term: "الطرح", definition: "أخذ عدد من عدد آخر لمعرفة الباقي", sign: "➖ يد تبعد شيئًا عن الأخرى" },
    ],
  },
  {
    id: "sign-numbers",
    title: "الأرقام بلغة الإشارة",
    subject: "الرياضيات",
    unit: "وحدة الأعداد والعمليات",
    duration: "8 دقائق",
    youtubeId: "-cjTQwoH8nM",
    summary:
      "نتعلم شكل كل رقم بلغة الإشارة، ثم نتدرب على ترتيب الأعداد والعد باستخدام اليدين والصور المرئية.",
    terms: [
      { term: "العدد", definition: "رمز نستخدمه لمعرفة الكمية", sign: "🤟 تُشكّل اليد الرقم المطلوب" },
      { term: "العد", definition: "ترتيب الأعداد واحدًا بعد الآخر", sign: "☝️ تتغير إشارة اليد مع كل عدد" },
    ],
  },
  {
    id: "english-sign-alphabet",
    title: "حروف الإنجليزية بلغة الإشارة",
    subject: "اللغة الإنجليزية",
    unit: "وحدة الحروف والكلمات",
    duration: "10 دقائق",
    youtubeId: "vfEz5ONpGAE",
    summary:
      "نتعلم الحروف الإنجليزية من A إلى Z بصريًا، مع شكل كل حرف بالأصابع وتدريبات تساعد الطالب الأصم على تمييز الحروف وكتابتها.",
    terms: [
      { term: "Alphabet", definition: "الحروف الإنجليزية من A إلى Z", sign: "🤟 تهجئة الحروف بالأصابع" },
      { term: "Letter", definition: "حرف واحد من حروف اللغة الإنجليزية", sign: "☝️ تشكيل الحرف باليد" },
    ],
  },
];

export const dictionaryCategories = [
  { id: "greetings", name: "التحية والتواصل" },
  { id: "family", name: "الأسرة" },
  { id: "education", name: "التعليم" },
  { id: "feelings", name: "المشاعر" },
  { id: "health", name: "الصحة" },
  { id: "needs", name: "الاحتياجات والتواصل" },
  { id: "general", name: "كلمات عامة" },
] as const;

export const dictionaryWords = [
  { id: "ahlan", word: "أهلا", category: "greetings", meaning: "تحية تُستخدم عند اللقاء.", image: signImages.ahlan },
  { id: "ayez", word: "عاوز", category: "needs", meaning: "للتعبير عن الرغبة في شيء.", image: signImages.ayez },
  { id: "tafaddal", word: "إفضل", category: "greetings", meaning: "تُستخدم لدعوة شخص إلى التقدم أو البدء.", image: signImages.tafaddal },
  { id: "ismak", word: "إسمك", category: "greetings", meaning: "للسؤال عن اسم الشخص.", image: signImages.ismak },
  { id: "sinnak", word: "سنك", category: "greetings", meaning: "للسؤال عن عمر الشخص.", image: signImages.sinnak },
  { id: "yousameh", word: "يسامح", category: "feelings", meaning: "للتعبير عن العفو وقبول الاعتذار.", image: signImages.yousameh },
  { id: "yakrah", word: "يكره", category: "feelings", meaning: "للتعبير عن عدم المحبة.", image: signImages.yakrah },
  { id: "yohib", word: "يحب", category: "feelings", meaning: "للتعبير عن المحبة.", image: signImages.yohib },
  { id: "osra", word: "أسرة", category: "family", meaning: "مجموعة أفراد العائلة.", image: signImages.osra },
  { id: "akhouh", word: "أخوه", category: "family", meaning: "أخ الشخص.", image: signImages.akhouh },
  { id: "om", word: "أم", category: "family", meaning: "الوالدة في الأسرة.", image: signImages.om },
  { id: "ab", word: "أب", category: "family", meaning: "الوالد في الأسرة.", image: signImages.ab },
  { id: "moallem", word: "معلم", category: "education", meaning: "الشخص الذي يعلّم الطلاب.", image: signImages.moallem },
  { id: "sadeeq", word: "صديق", category: "general", meaning: "شخص تربطنا به علاقة صداقة.", image: signImages.sadeeq },
  { id: "mareed", word: "مريض", category: "health", meaning: "شخص يحتاج إلى رعاية صحية.", image: signImages.mareed },
  { id: "mostashfa", word: "مستشفى", category: "health", meaning: "مكان تقديم العلاج والرعاية الصحية.", image: signImages.mostashfa },
  { id: "madrasa", word: "مدرسة", category: "education", meaning: "مكان التعلّم والدراسة.", image: signImages.madrasa },
  { id: "menha", word: "منحة", category: "education", meaning: "دعم أو فرصة تُقدّم للدراسة.", image: signImages.menha },
  { id: "bint", word: "بنت", category: "family", meaning: "طفلة أو ابنة في الأسرة.", image: signImages.bint },
  { id: "walad", word: "ولد", category: "family", meaning: "طفل أو ابن في الأسرة.", image: signImages.walad },
  { id: "mowafeq", word: "موافق", category: "general", meaning: "للتعبير عن القبول والموافقة.", image: signImages.mowafeq },
  { id: "mohathab", word: "مهذب", category: "general", meaning: "شخص يتعامل بأدب واحترام.", image: signImages.mohathab },
  { id: "mosaada", word: "مساعدة", category: "needs", meaning: "لطلب العون أو تقديمه.", image: signImages.mosaada },
  { id: "waad", word: "وعد", category: "general", meaning: "التزام بفعل شيء.", image: signImages.waad },
  { id: "painful", word: "مؤلم", category: "health", meaning: "للتعبير عن وجود ألم.", image: signImages.painful },
  { id: "fine", word: "أنا بخير", category: "health", meaning: "للتعبير عن أن الحالة جيدة.", image: signImages.fine },
  { id: "stop", word: "توقف", category: "needs", meaning: "لطلب التوقف فورًا.", image: signImages.stop },
  { id: "speak", word: "أريد التكلم", category: "needs", meaning: "لطلب فرصة للتحدث أو التواصل.", image: signImages.speak },
  { id: "hurts-much", word: "يؤلم كثيرًا", category: "health", meaning: "للتعبير عن ألم شديد.", image: signImages.hurtsMuch },
  { id: "hurts-little", word: "يؤلم قليلًا", category: "health", meaning: "للتعبير عن ألم خفيف.", image: signImages.hurtsLittle },
  { id: "scratch-face", word: "أريد حك وجهي", category: "needs", meaning: "لطلب المساعدة في حك الوجه.", image: signImages.scratchFace },
  { id: "suction", word: "اشفط السوائل من فمي", category: "needs", meaning: "لطلب شفط السوائل من الفم.", image: signImages.suction },
] as const;

export const arabicLetters = [
  "أ", "ب", "ت", "ث", "ج", "ح", "خ", "د", "ذ", "ر", "ز", "س", "ش", "ص",
  "ض", "ط", "ظ", "ع", "غ", "ف", "ق", "ك", "ل", "م", "ن", "هـ", "و", "ي",
];

export const numbers = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

export const quizQuestions = [
  {
    q: "إذا قسمنا تفاحة إلى 4 أجزاء متساوية وأخذنا جزءًا واحدًا، فما هو الكسر؟",
    options: ["¼", "½", "¾", "⅓"],
    answer: 0,
  },
  {
    q: "ما اسم العدد الذي يكون أعلى الكسر؟",
    options: ["المقام", "البسط", "الناتج", "العامل"],
    answer: 1,
  },
  {
    q: "صح أم خطأ: الكسر ½ يعني نصف الشيء الكامل.",
    options: ["صح", "خطأ"],
    answer: 0,
  },
  {
    q: "أي كسر أكبر: ½ أم ¼؟",
    options: ["¼", "½", "متساويان", "لا يمكن المقارنة"],
    answer: 1,
  },
  {
    q: "3/4 تعني أننا قسمنا الشيء إلى كم جزء؟",
    options: ["3", "4", "7", "1"],
    answer: 1,
  },
];

export const student = {
  name: "عبد الرحمن",
  weeklyProgress: 78,
  completedLessons: 12,
  totalLessons: 15,
  points: 480,
  streak: 6,
  lastLesson: "الكسور البسيطة",
  suggested: ["دورة الماء في الطبيعة", "الجمع والطرح حتى 100", "الحروف الهجائية وأصواتها"],
};

export const teacherStudents = [
  { name: "عبد الرحمن", progress: 78, avg: 86, last: "قبل ساعة", status: "ممتاز" },
  { name: "سارة أحمد", progress: 65, avg: 74, last: "اليوم", status: "جيد" },
  { name: "يوسف خالد", progress: 42, avg: 55, last: "قبل 3 أيام", status: "يحتاج دعمًا" },
  { name: "ليان محمد", progress: 88, avg: 92, last: "قبل ساعتين", status: "ممتاز" },
  { name: "عمر سامي", progress: 35, avg: 48, last: "قبل أسبوع", status: "يحتاج دعمًا" },
];

export const badges = [
  { icon: "🏆", name: "أول درس", desc: "أكملت أول درس لك", earned: true },
  { icon: "🔥", name: "7 أيام متتالية", desc: "تعلم 7 أيام دون انقطاع", earned: true },
  { icon: "📚", name: "10 دروس مكتملة", desc: "أكمل 10 دروس كاملة", earned: true },
  { icon: "🎯", name: "90% في الاختبارات", desc: "احصل على 90% أو أكثر", earned: false, progress: 80 },
  { icon: "🤟", name: "أول 20 كلمة إشارة", desc: "تعلم 20 كلمة من القاموس", earned: false, progress: 65 },
  { icon: "⭐", name: "نجم الأسبوع", desc: "كن الأنشط هذا الأسبوع", earned: false, progress: 40 },
];

export const aiSuggestions = [
  "اشرح لي قانون نيوتن بطريقة بسيطة",
  "ما معنى هذا المصطلح؟",
  "اختبرني في درس الكسور",
  "أعطني سؤالًا أسهل",
  "لم أفهم هذا الجزء",
];

export const demoSteps = [
  "تسجيل الدخول",
  "اختيار المادة",
  "فتح الدرس",
  "مشاهدة درس لغة الإشارة",
  "استخدام المساعد الذكي",
  "حل الاختبار",
  "الحصول على تحليل الأداء",
  "الحصول على توصية بالدرس التالي",
];
