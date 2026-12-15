import React, { useState } from 'react';
import { CheckCircle, Lock, MessageSquarePlus, ShieldCheck } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import { TOPICS } from '../data/knowledgeBase';

const STATUS_LABELS = {
  pending_review: 'بانتظار المراجعة التحريرية',
  in_research: 'قيد التحقيق البحثي',
  answered: 'تمت الإجابة والتوثيق',
  archived: 'مؤرشف',
};

export const AskAndCommunityView: React.FC = () => {
  const { publicQuestions, myQuestions, submitQuestion, user } = usePlatform();
  const [title, setTitle] = useState('');
  const [details, setDetails] = useState('');
  const [topicId, setTopicId] = useState(TOPICS[0].id);
  const [visibility, setVisibility] = useState<'public' | 'private'>('public');
  const [isAnonymous, setIsAnonymous] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [submittedOk, setSubmittedOk] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSubmittedOk(false);
    if (title.trim().length < 5 || details.trim().length < 10) {
      setErrorMsg('يرجى كتابة عنوان واضح (٥ أحرف فأكثر) وتفاصيل كافية للسؤال (١٠ أحرف فأكثر).');
      return;
    }

    setSubmitting(true);
    try {
      await submitQuestion({
        title,
        details,
        topicId,
        visibility,
        isAnonymous: user ? isAnonymous : true,
      });
      setTitle('');
      setDetails('');
      setSubmittedOk(true);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'تعذر إرسال السؤال، يرجى المحاولة لاحقاً.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <header className="border-b border-[#101D2A]/12 dark:border-[#F6F2E9]/12 pb-6 space-y-3">
        <div className="flex items-center gap-2 text-xs font-semibold text-[#277A65] dark:text-[#C3A46A]">
          <ShieldCheck className="w-4 h-4" />
          <span>نظام الأسئلة المحكّم · تبادل فكري بنّاء بلا جدل عشوائي</span>
        </div>
        <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[#101D2A] dark:text-[#F6F2E9]">
          لديك سؤال لم تجد له جواباً؟
        </h1>
        <p className="text-sm sm:text-base text-[#101D2A]/75 dark:text-[#F6F2E9]/75 max-w-3xl leading-relaxed">
          لا ندير ساحة جدل مفتوحة غير منضبطة؛ بل نتسلم تساؤلاتك مباشرة لمراجعتها تحريرياً والإجابة عنها بموضوعية وتوثيق، مع خيار كامل للسرية أو إخفاء الهوية.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Submission Form */}
        <section className="lg:col-span-5 p-6 sm:p-8 rounded-lg border border-[#101D2A]/12 dark:border-[#F6F2E9]/12 bg-white/85 dark:bg-[#17212B] space-y-6">
          <div className="flex items-center gap-2">
            <MessageSquarePlus className="w-5 h-5 text-[#277A65] dark:text-[#C3A46A]" />
            <h2 className="font-editorial text-2xl font-bold text-[#101D2A] dark:text-[#F6F2E9]">
              أرسل سؤالك لهيئة البحث
            </h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold block">عنوان السؤال أو الشبهة</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="صُغ سؤالك باختصار ووضوح..."
                className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#101D2A]/15 dark:border-[#F6F2E9]/15 bg-[#F6F2E9]/50 dark:bg-[#101D2A]"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold block">المحور الفكري</label>
              <select
                value={topicId}
                onChange={(e) => setTopicId(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#101D2A]/15 dark:border-[#F6F2E9]/15 bg-[#F6F2E9]/50 dark:bg-[#101D2A]"
              >
                {TOPICS.map((tp) => (
                  <option key={tp.id} value={tp.id}>
                    {tp.titleAr}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold block">تفاصيل الإشكال والسياق</label>
              <textarea
                rows={4}
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="اشرح الخلفية أو النقطة التي تود منا تفكيكها بدقة..."
                className="w-full p-3.5 text-sm rounded-md border border-[#101D2A]/15 dark:border-[#F6F2E9]/15 bg-[#F6F2E9]/50 dark:bg-[#101D2A]"
              />
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <button
                type="button"
                onClick={() => setVisibility('public')}
                className={`p-3 rounded-md border text-start ${
                  visibility === 'public'
                    ? 'border-[#277A65] bg-[#277A65]/10 font-semibold'
                    : 'border-[#101D2A]/15 dark:border-[#F6F2E9]/15'
                }`}
              >
                إمكانية النشر العام بعد الإجابة
              </button>
              <button
                type="button"
                onClick={() => setVisibility('private')}
                className={`p-3 rounded-md border text-start flex items-center gap-1.5 ${
                  visibility === 'private'
                    ? 'border-[#277A65] bg-[#277A65]/10 font-semibold'
                    : 'border-[#101D2A]/15 dark:border-[#F6F2E9]/15'
                }`}
              >
                <Lock className="w-3.5 h-3.5 shrink-0" />
                <span>سؤال خاص وسري</span>
              </button>
            </div>

            <label className="flex items-center gap-2 text-xs text-[#101D2A]/80 dark:text-[#F6F2E9]/80">
              <input
                type="checkbox"
                checked={user ? isAnonymous : true}
                disabled={!user}
                onChange={(e) => setIsAnonymous(e.target.checked)}
              />
              <span>
                إخفاء الهوية (الاسم غير ظاهر){!user ? ' — مفعّل تلقائياً للزوار' : ''}
              </span>
            </label>

            {errorMsg && <p className="text-xs text-red-600 dark:text-red-400">{errorMsg}</p>}
            {submittedOk && (
              <div className="p-3 rounded-md bg-[#277A65]/12 text-[#277A65] dark:text-[#89D9C3] text-xs flex items-center gap-2">
                <CheckCircle className="w-4 h-4 shrink-0" />
                <span>تم استلام سؤالك بنجاح وأُحيل للمراجعة التحريرية.</span>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3 text-sm font-semibold bg-[#101D2A] text-[#F6F2E9] dark:bg-[#C3A46A] dark:text-[#101D2A] rounded-md hover:opacity-90 disabled:opacity-50"
            >
              {submitting ? 'جاري الإرسال...' : 'إرسال السؤال للمراجعة'}
            </button>
          </form>
        </section>

        {/* Public Answered Questions + User's Own Questions */}
        <section className="lg:col-span-7 space-y-8">
          {user && myQuestions.length > 0 && (
            <div className="space-y-4">
              <h2 className="font-editorial text-2xl font-bold text-[#101D2A] dark:text-[#F6F2E9]">
                متابعة أسئلتك المرسلة
              </h2>
              <div className="space-y-3">
                {myQuestions.map((q) => (
                  <div
                    key={q.id}
                    className="p-5 rounded-lg border border-[#C3A46A]/35 bg-[#EFE9DC]/65 dark:bg-[#17212B] space-y-2"
                  >
                    <div className="flex items-center justify-between text-xs text-[#89939C]">
                      <span>{q.visibility === 'private' ? 'مراسلة خاصة' : 'سؤال عام'}</span>
                      <span className="font-semibold text-[#277A65] dark:text-[#C3A46A]">
                        {STATUS_LABELS[q.status]}
                      </span>
                    </div>
                    <h3 className="font-editorial text-lg font-bold">{q.title}</h3>
                    {q.editorialResponse && (
                      <p className="text-sm text-[#101D2A]/85 dark:text-[#F6F2E9]/85 pt-2 border-t border-[#101D2A]/10 dark:border-[#F6F2E9]/10 leading-relaxed">
                        {q.editorialResponse}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="space-y-4">
            <h2 className="font-editorial text-2xl font-bold text-[#101D2A] dark:text-[#F6F2E9]">
              أسئلة مجتمع الباحثين المجاب عنها
            </h2>
            <div className="space-y-4">
              {publicQuestions.map((q) => {
                const topic = TOPICS.find((tp) => tp.id === q.topicId);
                return (
                  <article
                    key={q.id}
                    className="p-6 rounded-lg border border-[#101D2A]/12 dark:border-[#F6F2E9]/12 bg-white/80 dark:bg-[#17212B] space-y-3"
                  >
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#89939C]">
                      <span>{topic?.titleAr || q.topicId}</span>
                      <span aria-hidden="true">·</span>
                      <span>{q.authorLabel}</span>
                      {q.createdAtText && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{q.createdAtText}</span>
                        </>
                      )}
                    </div>
                    <h3 className="font-editorial text-xl font-bold text-[#101D2A] dark:text-[#F6F2E9]">
                      {q.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#101D2A]/70 dark:text-[#F6F2E9]/70 leading-relaxed">
                      {q.details}
                    </p>
                    {q.editorialResponse && (
                      <div className="pt-3 border-t border-[#101D2A]/10 dark:border-[#F6F2E9]/10 space-y-1">
                        <p className="text-xs font-bold text-[#277A65] dark:text-[#C3A46A]">جواب هيئة البحث:</p>
                        <p className="text-sm text-[#101D2A]/88 dark:text-[#F6F2E9]/88 leading-relaxed">
                          {q.editorialResponse}
                        </p>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
