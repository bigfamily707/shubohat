import React, { useMemo, useState } from 'react';
import { CheckCircle2, Circle, Compass, ArrowLeft, ArrowRight } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import { LEARNING_PATHS } from '../data/knowledgeBase';

const CONCERN_OPTIONS = [
  { id: 'existence', label: 'أبحث في براهين وجود الله والشكوك الفلسفية', pathId: 'proofs-of-god' },
  { id: 'evil', label: 'يشغلني سؤال الشر والمعاناة والقدر', pathId: 'atheism-to-faith' },
  { id: 'quran', label: 'أريد التحقق من مصدر القرآن الكريم والنبوة', pathId: 'understanding-quran' },
  { id: 'comparative', label: 'أدرس الفروق بين الإسلام والمسيحية والأديان', pathId: 'christianity-islam' },
  { id: 'history', label: 'لدي تساؤلات تاريخية واجتماعية (التاريخ والمرأة)', pathId: 'truth-seeker' },
  { id: 'thinking', label: 'أرغب في أدوات التفكير النقدي وتفكيك الشبهات', pathId: 'critical-thinking' },
];

export const QuestionJourneyView: React.FC = () => {
  const { completedPathSteps, language, navigate, togglePathStep } = usePlatform();
  const [selectedConcern, setSelectedConcern] = useState(CONCERN_OPTIONS[0].id);
  const [customConcern, setCustomConcern] = useState('');
  const [epistemicApproach, setEpistemicApproach] = useState<'rational' | 'historical' | 'existential'>('rational');
  const [activePathId, setActivePathId] = useState<string>(LEARNING_PATHS[0].id);

  const isRtl = language === 'ar';
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const activePath = useMemo(
    () => LEARNING_PATHS.find((p) => p.id === activePathId) || LEARNING_PATHS[0],
    [activePathId]
  );

  const completedInPath = completedPathSteps[activePath.id] || [];
  const progressPct = Math.round((completedInPath.length / activePath.steps.length) * 100);

  const handleSelectConcern = (concern: (typeof CONCERN_OPTIONS)[number]) => {
    setSelectedConcern(concern.id);
    setActivePathId(concern.pathId);
  };

  const handleCustomGuide = (e: React.FormEvent) => {
    e.preventDefault();
    const q = customConcern.toLowerCase();
    if (q.includes('قرآن') || q.includes('وحي') || q.includes('محمد')) {
      setActivePathId('understanding-quran');
    } else if (q.includes('عيسى') || q.includes('مسيح') || q.includes('أديان')) {
      setActivePathId('christianity-islam');
    } else if (q.includes('شر') || q.includes('إلحاد') || q.includes('تطور')) {
      setActivePathId('atheism-to-faith');
    } else if (q.includes('الله') || q.includes('قدر') || q.includes('خالق')) {
      setActivePathId('proofs-of-god');
    } else {
      setActivePathId('truth-seeker');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <header className="border-b border-[#101D2A]/12 dark:border-[#F6F2E9]/12 pb-6 space-y-3">
        <div className="flex items-center gap-2 text-xs font-semibold text-[#277A65] dark:text-[#C3A46A]">
          <Compass className="w-4 h-4" />
          <span>رحلة السؤال · تجربة توجيه معرفي متدرجة</span>
        </div>
        <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[#101D2A] dark:text-[#F6F2E9]">
          ما الذي يشغلك أكثر؟
        </h1>
        <p className="text-sm sm:text-base text-[#101D2A]/75 dark:text-[#F6F2E9]/75 max-w-3xl leading-relaxed">
          اختر مجال تساؤلك أو اكتب ما يدور في ذهنك لنقترح عليك مسار قراءة هادئاً ومتدرجاً، مع خريطة متابعة تحفظ محطاتك المنجزة.
        </p>
      </header>

      {/* Step 1 & 2: Guided Diagnostic */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-6">
          <div className="p-6 rounded-lg border border-[#101D2A]/12 dark:border-[#F6F2E9]/12 bg-white/80 dark:bg-[#17212B] space-y-4">
            <h2 className="font-editorial text-xl font-bold text-[#101D2A] dark:text-[#F6F2E9]">
              ١. حدّد نقطة البداية الأقرب لتساؤلك
            </h2>
            <div className="space-y-2">
              {CONCERN_OPTIONS.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => handleSelectConcern(c)}
                  className={`w-full text-start p-3.5 rounded-md border text-xs sm:text-sm transition-colors ${
                    selectedConcern === c.id
                      ? 'border-[#277A65] bg-[#277A65]/10 text-[#101D2A] dark:text-[#F6F2E9] font-semibold'
                      : 'border-[#101D2A]/12 dark:border-[#F6F2E9]/12 text-[#101D2A]/80 dark:text-[#F6F2E9]/80 hover:border-[#C3A46A]'
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>

            <form onSubmit={handleCustomGuide} className="pt-3 border-t border-[#101D2A]/10 dark:border-[#F6F2E9]/10 space-y-2.5">
              <label className="text-xs text-[#89939C] block">أو اكتب تساؤلك الخاص لاقتراح المسار الأنسب:</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={customConcern}
                  onChange={(e) => setCustomConcern(e.target.value)}
                  placeholder="مثال: أتساءل عن التطور وخلق الإنسان..."
                  className="flex-1 px-3 py-2 text-xs rounded-md border border-[#101D2A]/15 dark:border-[#F6F2E9]/15 bg-[#F6F2E9]/60 dark:bg-[#101D2A]"
                />
                <button
                  type="submit"
                  className="px-3.5 py-2 text-xs font-semibold bg-[#101D2A] text-[#F6F2E9] dark:bg-[#C3A46A] dark:text-[#101D2A] rounded-md"
                >
                  وجّهني
                </button>
              </div>
            </form>

            <div className="pt-3 border-t border-[#101D2A]/10 dark:border-[#F6F2E9]/10 space-y-2">
              <p className="text-xs text-[#89939C]">أي مدخل معرفي تفضله في البحث؟</p>
              <div className="grid grid-cols-3 gap-2 text-xs">
                {(
                  [
                    { id: 'rational', label: 'البرهان العقلي' },
                    { id: 'historical', label: 'التحقيق التاريخي' },
                    { id: 'existential', label: 'السؤال الوجودي' },
                  ] as const
                ).map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setEpistemicApproach(m.id)}
                    className={`py-2 px-2 rounded-md border text-center ${
                      epistemicApproach === m.id
                        ? 'bg-[#277A65] text-white border-[#277A65]'
                        : 'border-[#101D2A]/15 dark:border-[#F6F2E9]/15'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* All 6 Paths Quick Switcher */}
          <div className="p-5 rounded-lg border border-[#101D2A]/12 dark:border-[#F6F2E9]/12 bg-white/65 dark:bg-[#17212B]/75 space-y-3">
            <p className="text-xs font-semibold text-[#89939C]">تبديل مباشر بين جميع المسارات الستة:</p>
            <div className="flex flex-wrap gap-2">
              {LEARNING_PATHS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setActivePathId(p.id)}
                  className={`px-3 py-1.5 text-xs rounded-md transition-colors ${
                    activePathId === p.id
                      ? 'bg-[#101D2A] text-[#F6F2E9] dark:bg-[#C3A46A] dark:text-[#101D2A] font-semibold'
                      : 'border border-[#101D2A]/15 dark:border-[#F6F2E9]/15'
                  }`}
                >
                  {p.title}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Visual Journey Progress Map */}
        <div className="lg:col-span-7 rounded-lg border border-[#101D2A]/12 dark:border-[#F6F2E9]/12 bg-white/85 dark:bg-[#17212B] p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#101D2A]/10 dark:border-[#F6F2E9]/10 pb-5">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-[#277A65] dark:text-[#C3A46A]">
                {activePath.audience} · {activePath.estimatedHours} ساعات مقدّرة
              </p>
              <h2 className="font-editorial text-2xl font-bold text-[#101D2A] dark:text-[#F6F2E9]">
                {activePath.title}
              </h2>
              <p className="text-xs sm:text-sm text-[#101D2A]/72 dark:text-[#F6F2E9]/72">
                {activePath.description}
              </p>
            </div>
            <div className="shrink-0 text-center px-4 py-2 rounded-md bg-[#EFE9DC] dark:bg-[#101D2A]">
              <p className="font-mono-tabular text-xl font-bold text-[#277A65] dark:text-[#C3A46A]">
                {progressPct}%
              </p>
              <p className="text-[11px] text-[#89939C]">إنجاز المسار</p>
            </div>
          </div>

          {/* Progress Rail */}
          <div className="w-full h-1.5 rounded-full bg-[#101D2A]/10 dark:bg-[#F6F2E9]/10 overflow-hidden">
            <div
              className="h-full bg-[#277A65] dark:bg-[#C3A46A] transition-all"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          <div className="space-y-4">
            {activePath.steps.map((step, index) => {
              const isDone = completedInPath.includes(step.id);
              return (
                <div
                  key={step.id}
                  className={`p-5 rounded-lg border transition-colors ${
                    isDone
                      ? 'border-[#277A65]/40 bg-[#277A65]/6 dark:bg-[#277A65]/12'
                      : 'border-[#101D2A]/10 dark:border-[#F6F2E9]/10 bg-[#F6F2E9]/45 dark:bg-[#101D2A]/50'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-xs text-[#89939C] tabular-nums">
                        <span>المحطة ٠{index + 1}</span>
                        <span aria-hidden="true">·</span>
                        <span>{isDone ? 'مكتملة' : 'قيد الدراسة'}</span>
                      </div>
                      <h3 className="font-editorial text-lg font-bold text-[#101D2A] dark:text-[#F6F2E9]">
                        {step.title}
                      </h3>
                      <p className="text-sm text-[#101D2A]/78 dark:text-[#F6F2E9]/78 leading-relaxed">
                        {step.summary}
                      </p>
                      <p className="text-xs text-[#277A65] dark:text-[#C3A46A] pt-1">
                        سؤال للتأمل الشخصي: {step.reflectionPrompt}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => togglePathStep(activePath.id, step.id, selectedConcern)}
                      className="shrink-0 p-1.5 rounded-md text-[#277A65] dark:text-[#C3A46A] hover:bg-[#101D2A]/5 dark:hover:bg-[#F6F2E9]/5"
                      aria-label={isDone ? 'إلغاء إتمام المحطة' : 'تحديد المحطة كمكتملة'}
                    >
                      {isDone ? <CheckCircle2 className="w-6 h-6" /> : <Circle className="w-6 h-6 text-[#89939C]" />}
                    </button>
                  </div>

                  {step.articleId && (
                    <div className="mt-4 pt-3 border-t border-[#101D2A]/8 dark:border-[#F6F2E9]/8 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => navigate('article', { articleId: step.articleId })}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#101D2A] dark:text-[#F6F2E9] hover:text-[#277A65] dark:hover:text-[#C3A46A]"
                      >
                        <span>افتح الدراسة المرجعية لهذه المحطة</span>
                        <ArrowIcon className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
