import React, { useState } from 'react';
import { AlertCircle, BookOpen, Send, Sparkles } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';

interface StructuredAiAnswer {
  strongestFormulation: string;
  stepByStepAnalysis: string;
  epistemicDistinction: string;
  scholarlyPerspectives: string;
  verifiedCitations: { title: string; origin: string }[];
  recommendedFollowUps: string[];
  guidanceNote: string;
}

interface ChatTurn {
  id: string;
  role: 'user' | 'model';
  text?: string;
  structured?: StructuredAiAnswer;
  matchedArticleIds?: string[];
}

const SUGGESTED_PROMPTS = [
  'كيف يجيب الفكر الإسلامي على معضلة الشر والألم في العالم؟',
  'ما الفرق بين العلم التجريبي والفلسفة المادية عند الحديث عن نشأة الكون؟',
  'كيف نفهم مسألة القضاء والقدر دون إلغاء حرية اختيار الإنسان؟',
  'كيف تتعامل الدراسات التاريخية مع فرضية انتشار الإسلام بالسيف؟',
];

export const AiAssistantView: React.FC = () => {
  const { articles, language, navigate } = usePlatform();
  const [input, setInput] = useState('');
  const [turns, setTurns] = useState<ChatTurn[]>([]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const findRelevantArticles = (queryText: string) => {
    const words = queryText
      .toLowerCase()
      .split(/\s+/)
      .filter((w) => w.length > 2);
    return articles
      .map((a) => {
        const hay = `${a.title} ${a.subtitle} ${a.summary}`.toLowerCase();
        const score = words.reduce((acc, w) => (hay.includes(w) ? acc + 1 : acc), 0);
        return { article: a, score };
      })
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
      .map((x) => x.article);
  };

  const sendMessage = async (promptText?: string) => {
    const q = (promptText ?? input).trim();
    if (!q || loading) return;

    setErrorMsg('');
    if (!promptText) setInput('');

    const matched = findRelevantArticles(q);
    const userTurn: ChatTurn = { id: `u_${Date.now()}`, role: 'user', text: q };
    const nextTurns = [...turns, userTurn];
    setTurns(nextTurns);
    setLoading(true);

    try {
      const res = await fetch('/api/ai/dialog', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: q,
          language,
          history: turns.map((t) => ({
            role: t.role,
            text: t.role === 'user' ? t.text : t.structured?.stepByStepAnalysis || '',
          })),
          contextSnippets: matched.map((a) => ({
            title: a.title,
            summary: a.summary,
            sources: a.references.map((r) => `${r.title} — ${r.author}`),
          })),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'تعذر الحصول على رد من المساعد الذكي.');
      }

      const modelTurn: ChatTurn = {
        id: `m_${Date.now()}`,
        role: 'model',
        structured: data.result,
        matchedArticleIds: matched.map((m) => m.id),
      };
      setTurns((prev) => [...prev, modelTurn]);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'حدث خطأ غير متوقع في الاتصال.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <header className="border-b border-[#101D2A]/12 dark:border-[#F6F2E9]/12 pb-6 space-y-3">
        <div className="flex items-center gap-2 text-xs font-semibold text-[#277A65] dark:text-[#C3A46A]">
          <Sparkles className="w-4 h-4" />
          <span>مُحاور شُبُهات · مساعد بحثي مؤصّل بالمنطق والمصادر</span>
        </div>
        <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[#101D2A] dark:text-[#F6F2E9]">
          مُحاور شُبُهات الذكي
        </h1>
        <p className="text-sm text-[#101D2A]/75 dark:text-[#F6F2E9]/75 max-w-3xl leading-relaxed">
          يساعدك هذا المحاور على تفكيك الشبهات خطوة بخطوة، ويعرض أقوى صياغة للاعتراض بأمانة، ويميز صراحةً بين المواد الموثقة في الموسوعة وبين الشرح التحليلي. لا يفتي في المسائل الفقهية الخاصة ولا يختلق مراجع.
        </p>
      </header>

      {/* Conversation Area */}
      <div className="space-y-6">
        {turns.length === 0 && (
          <div className="p-6 sm:p-8 rounded-lg border border-[#101D2A]/12 dark:border-[#F6F2E9]/12 bg-white/75 dark:bg-[#17212B] space-y-5">
            <h2 className="font-editorial text-xl font-bold text-[#101D2A] dark:text-[#F6F2E9]">
              ابدأ الحوار بأحد التساؤلات المقترحة أو اكتب سؤالك مباشرة
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {SUGGESTED_PROMPTS.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => sendMessage(p)}
                  className="text-start p-4 rounded-md border border-[#101D2A]/12 dark:border-[#F6F2E9]/12 hover:border-[#277A65] dark:hover:border-[#C3A46A] text-xs sm:text-sm text-[#101D2A]/85 dark:text-[#F6F2E9]/85 leading-relaxed transition-colors"
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
        )}

        {turns.map((turn) => (
          <div key={turn.id} className="space-y-3">
            {turn.role === 'user' ? (
              <div className="ms-auto max-w-2xl p-4 rounded-lg bg-[#101D2A] text-[#F6F2E9] dark:bg-[#C3A46A] dark:text-[#101D2A] text-sm leading-relaxed">
                {turn.text}
              </div>
            ) : turn.structured ? (
              <div className="rounded-lg border border-[#101D2A]/12 dark:border-[#F6F2E9]/12 bg-white/85 dark:bg-[#17212B] p-6 sm:p-8 space-y-6">
                {/* 1. Strongest Formulation */}
                <div className="space-y-1.5">
                  <p className="text-xs font-bold text-[#9A3412] dark:text-[#E5A98D]">
                    ١. أقوى صياغة ممكنة للسؤال أو الاعتراض
                  </p>
                  <p className="text-sm text-[#101D2A]/88 dark:text-[#F6F2E9]/88 leading-relaxed">
                    {turn.structured.strongestFormulation}
                  </p>
                </div>

                {/* 2. Step-by-Step Analysis */}
                <div className="space-y-1.5 pt-4 border-t border-[#101D2A]/10 dark:border-[#F6F2E9]/10">
                  <p className="text-xs font-bold text-[#277A65] dark:text-[#C3A46A]">
                    ٢. التحليل المنهجي المتدرج
                  </p>
                  <div className="text-sm text-[#101D2A]/90 dark:text-[#F6F2E9]/90 leading-relaxed whitespace-pre-line">
                    {turn.structured.stepByStepAnalysis}
                  </div>
                </div>

                {/* 3. Epistemic Distinction & Scholarly Perspectives */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-4 border-t border-[#101D2A]/10 dark:border-[#F6F2E9]/10">
                  <div className="p-4 rounded-md bg-[#EFE9DC]/65 dark:bg-[#101D2A]/70 space-y-1.5">
                    <p className="text-xs font-bold text-[#101D2A] dark:text-[#F6F2E9]">
                      التمييز المعرفي (الموثق مقابل الشرح)
                    </p>
                    <p className="text-xs text-[#101D2A]/80 dark:text-[#F6F2E9]/80 leading-relaxed">
                      {turn.structured.epistemicDistinction}
                    </p>
                  </div>

                  <div className="p-4 rounded-md bg-[#EFE9DC]/65 dark:bg-[#101D2A]/70 space-y-1.5">
                    <p className="text-xs font-bold text-[#101D2A] dark:text-[#F6F2E9]">
                      آراء ومقاربات أهل الاختصاص
                    </p>
                    <p className="text-xs text-[#101D2A]/80 dark:text-[#F6F2E9]/80 leading-relaxed">
                      {turn.structured.scholarlyPerspectives}
                    </p>
                  </div>
                </div>

                {/* 4. Citations & Matched Articles */}
                {(turn.structured.verifiedCitations?.length > 0 || (turn.matchedArticleIds?.length ?? 0) > 0) && (
                  <div className="pt-4 border-t border-[#101D2A]/10 dark:border-[#F6F2E9]/10 space-y-3">
                    {turn.structured.verifiedCitations?.length > 0 && (
                      <div className="space-y-1">
                        <p className="text-xs font-semibold text-[#89939C]">المراجع الموثقة المشار إليها:</p>
                        <ul className="text-xs text-[#101D2A]/80 dark:text-[#F6F2E9]/80 space-y-1">
                          {turn.structured.verifiedCitations.map((c, idx) => (
                            <li key={idx}>
                              • {c.title} ({c.origin})
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {turn.matchedArticleIds && turn.matchedArticleIds.length > 0 && (
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs text-[#89939C]">دراسات ذات صلة في الموسوعة:</span>
                        {turn.matchedArticleIds.map((aid) => {
                          const found = articles.find((a) => a.id === aid);
                          if (!found) return null;
                          return (
                            <button
                              key={aid}
                              type="button"
                              onClick={() => navigate('article', { articleId: aid })}
                              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#277A65] dark:text-[#C3A46A] hover:underline"
                            >
                              <BookOpen className="w-3.5 h-3.5" />
                              <span>{found.title}</span>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}

                {/* 5. Follow-up prompts */}
                {turn.structured.recommendedFollowUps?.length > 0 && (
                  <div className="pt-3 border-t border-[#101D2A]/10 dark:border-[#F6F2E9]/10 space-y-2">
                    <p className="text-xs text-[#89939C]">أسئلة مقترحة لتعميق البحث:</p>
                    <div className="flex flex-wrap gap-2">
                      {turn.structured.recommendedFollowUps.map((fq, i) => (
                        <button
                          key={i}
                          type="button"
                          onClick={() => sendMessage(fq)}
                          className="text-xs px-3 py-1.5 rounded-md border border-[#101D2A]/15 dark:border-[#F6F2E9]/15 hover:border-[#277A65] text-start"
                        >
                          {fq}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <p className="text-[11px] text-[#89939C] pt-2 border-t border-[#101D2A]/8 dark:border-[#F6F2E9]/8">
                  {turn.structured.guidanceNote}
                </p>
              </div>
            ) : null}
          </div>
        ))}

        {loading && (
          <div className="p-6 rounded-lg border border-[#101D2A]/12 dark:border-[#F6F2E9]/12 bg-white/60 dark:bg-[#17212B] text-sm text-[#89939C]">
            جاري تفكيك السؤال والبحث في المراجع الموثقة وصياغة الجواب المنهجي...
          </div>
        )}

        {errorMsg && (
          <div className="p-4 rounded-lg border border-red-300 dark:border-red-800 bg-red-50 dark:bg-red-950/30 flex items-center gap-2.5 text-xs text-red-700 dark:text-red-300">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}
      </div>

      {/* Input Box */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendMessage();
        }}
        className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-[#101D2A]/10 dark:border-[#F6F2E9]/10"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="اكتب سؤالك الفلسفي أو العقدي أو التاريخي هنا للمحاورة الهادئة..."
          className="flex-1 px-4 py-3 text-sm rounded-md border border-[#101D2A]/15 dark:border-[#F6F2E9]/15 bg-white dark:bg-[#17212B] text-[#101D2A] dark:text-[#F6F2E9] focus:outline-none focus:ring-2 focus:ring-[#277A65]"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold bg-[#277A65] text-white rounded-md hover:opacity-90 disabled:opacity-50 whitespace-nowrap"
        >
          <Send className="w-4 h-4" />
          <span>أرسل للمحاورة</span>
        </button>
      </form>
    </div>
  );
};
