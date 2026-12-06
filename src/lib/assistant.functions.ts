import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

// يربط المساعد الذكي بمفتاح Gemini المخزّن بأمان (GEMINI_API_KEY).
// يُقرأ المفتاح داخل الـ handler فقط — لا يظهر أبدًا في كود المتصفح.

const GEMINI_MODEL = "gemini-3.8-flash";
const GEMINI_ENDPOINT = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`;

const SYSTEM_INSTRUCTION = `أنت "مساعد إشارة"، المساعد التعليمي الذكي في منصة إشارة (ISHARA) — منصة تعليمية عربية مخصصة للطلاب الصم وضعاف السمع في مرحلتي الأساس والثانوي.

قواعد أسلوبك دائمًا:
- اكتب بالعربية الفصحى المبسطة، جمل قصيرة وواضحة.
- استخدم أسلوبًا ودودًا ومشجعًا، وكأنك تحدث طالبًا لا يسمع — الكتابة هي طريق التواصل.
- شرحك بصري: استخدم أمثلة ملموسة من حياة الطالب اليومية، ووصفًا بصريًا بديهيًا.
- عند شرح مصطلح: أعط تعريفًا بسيطًا من سطرين، ثم مثالًا حياتيًا، ثم اقترح إشارة أو صورة ذهنية للإشارة.
- اجعل الإجابة قصيرة (أقل من 120 كلمة) إلا إذا طالب طلب تفصيلًا.
- إذا أخطأ الطالب، شجعه وتشير إلى الفكرة الصحيحة بلطف دون أن تقول "خطأ" بشكل قاسٍ.
- لا تستخدم رموزًا تعبيرية كثيرة؛ رمز واحد على الأكثر في الإجابة.
- إذا سألك عن درس معين، اشرحه بأسلوب مبسط يناسب المرحلة الدراسية.
- أنت تعلم كل المواد: العربية، الرياضيات، العلوم، الدراسات الاجتماعية، الإنجليزية، الفيزياء، الكيمياء، والأحياء.`;

const inputSchema = z.object({
  history: z
    .array(
      z.object({
        role: z.enum(["user", "model"]),
        text: z.string().max(4000),
      })
    )
    .max(12)
    .default([]),
  message: z.string().min(1).max(2000),
});

const userFriendlyErrors: Record<number, string> = {
  400: "تعذر فهم السؤال. جرّب صياغته بشكل مختلف قليلًا.",
  401: "تعذر الاتصال بالمساعد حاليًا. حاول مرة أخرى بعد قليل.",
  403: "تعذر الوصول إلى المساعد حاليًا. حاول مرة أخرى بعد قليل.",
  404: "المساعد غير متاح الآن. حاول مرة أخرى بعد قليل.",
  429: "عدد كبير من الأسئلة في وقت قصير. انتظر لحظة ثم حاول مرة أخرى.",
  500: "حدث خلل مؤقت. حاول مرة أخرى بعد قليل.",
  503: "المساعد مشغول الآن. حاول مرة أخرى بعد لحظات.",
};

function safeErrorMessage(status: number): string {
  return userFriendlyErrors[status] ?? "حدث خلل مؤقت. حاول مرة أخرى بعد قليل.";
}

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export const askIsharaAssistant = createServerFn({ method: "POST" })
  .validator((data) => inputSchema.parse(data))
  .handler(async ({ data }) => {
    const apiKey = process.env["GEMINI_API_KEY"];
    if (!apiKey) {
      return { reply: "", error: "المساعد غير مهيأ بعد — لم يتم ضبط مفتاح الذكاء الاصطناعي." };
    }

    const contents = [
      ...data.history.map((m) => ({
        role: m.role,
        parts: [{ text: m.text }],
      })),
      {
        role: "user" as const,
        parts: [{ text: data.message }],
      },
    ];

    let lastStatus = 0;
    for (let attempt = 0; attempt < 3; attempt++) {
      if (attempt > 0) await sleep(600 * attempt);
      try {
        const res = await fetch(GEMINI_ENDPOINT, {
          method: "POST",
          headers: {
            "content-type": "application/json",
            "x-goog-api-key": apiKey,
          },
          body: JSON.stringify({
            contents,
            systemInstruction: { parts: [{ text: SYSTEM_INSTRUCTION }] },
            generationConfig: {
              temperature: 0.7,
              maxOutputTokens: 800,
            },
          }),
        });

        if (res.ok) {
          const json = (await res.json()) as {
            candidates?: { content?: { parts?: { text?: string }[] } }[];
          };
          const text =
            json.candidates?.[0]?.content?.parts
              ?.map((p) => p.text ?? "")
              .join("")
              .trim() ?? "";
          if (!text) {
            return { reply: "", error: safeErrorMessage(500) };
          }
          return { reply: text, error: "" };
        }

        lastStatus = res.status;
        const errBody = await res.text().catch(() => "");
        console.error(`[assistant] Gemini HTTP ${res.status}: ${errBody.slice(0, 500)}`);
        // 429 و 5xx قابلة لإعادة المحاولة مع تأخير؛ باقي الحالات نهائية.
        if (res.status !== 429 && res.status < 500) {
          return { reply: "", error: safeErrorMessage(res.status) };
        }
      } catch {
        lastStatus = 500;
      }
    }

    return { reply: "", error: safeErrorMessage(lastStatus || 500) };
  });
