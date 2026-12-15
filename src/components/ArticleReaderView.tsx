import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  Check,
  Copy,
  GitBranch,
  Printer,
  Sparkles,
} from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import { TOPICS } from '../data/knowledgeBase';
import { EPISTEMIC_LABELS } from '../i18n/translations';

export const ArticleReaderView: React.FC = () => {
  const {
    activeArticleId,
    articles,
    bookmarks,
    fontScale,
    language,
    navigate,
    recordReadingProgress,
    submitFeedback,
    toggleBookmark,
    user,
    t,
  } = usePlatform();

  const [scrollProgress, setScrollProgress] = useState(0);
  const [copied, setCopied] = useState(false);
  const [rating, setRating] = useState(5);
  const [helpful, setHelpful] = useState(true);
  const [feedbackNote, setFeedbackNote] = useState('');
  const [feedbackSent, setFeedbackSent] = useState(false);
  const [feedbackError, setFeedbackError] = useState('');

  const article = useMemo(
    () => articles.find((a) => a.id === activeArticleId) || articles[0],
    [articles, activeArticleId]
  );

  const isSaved = bookmarks.some((b) => b.articleId === article.id);
  const topic = TOPICS.find((tp) => tp.id === article.topicId);
  const isRtl = language === 'ar';
  const BackArrow = isRtl ? ArrowRight : ArrowLeft;

  const fontSizeClass =
    fontScale === 'lg' ? 'text-lg leading-[1.95]' : fontScale === 'sm' ? 'text-sm leading-[1.8]' : 'text-base leading-[1.85]';

  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(100);
        return;
      }
      const pct = Math.min(100, Math.max(0, Math.round((window.scrollY / docHeight) * 100)));
      setScrollProgress(pct);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [article.id]);

  useEffect(() => {
    if (user && scrollProgress >= 25) {
      const timer = setTimeout(() => {
        recordReadingProgress(article.id, 'article', article.title, scrollProgress);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [user, article.id, article.title, scrollProgress, recordReadingProgress]);

  const sectionsList = [
    { id: 'sec-intro', num: '٠١', title: 'مقدمة توضح الإشكال دون تحريفه', body: article.sections.introduction },
    { id: 'sec-dispute', num: '٠٢', title: 'تحرير محل النزاع', body: article.sections.disputePoint },
    { id: 'sec-strongest', num: '٠٣', title: 'عرض أقوى صياغة ممكنة للاعتراض', body: article.sections.strongestObjection },
    { id: 'sec-history', num: '٠٤', title: 'الخلفية التاريخية والفكرية', body: article.sections.historicalBackground },
    { id: 'sec-assumptions', num: '٠٥', title: 'تفكيك الافتراضات والمقدمات', body: article.sections.assumptionsAnalysis },
    { id: 'sec-logic', num: '٠٦', title: 'التحليل العقلي والمنطقي', body: article.sections.logicalAnalysis },
    { id: 'sec-textual', num: '٠٧', title: 'الأدلة القرآنية والحديثية ذات الصلة', body: article.sections.quranHadithEvidence },
    { id: 'sec-empirical', num: '٠٨', title: 'الأدلة التاريخية والعلمية', body: article.sections.scientificHistoricalEvidence },
    { id: 'sec-counter', num: '٠٩', title: 'مناقشة الاعتراضات المحتملة على الجواب', body: article.sections.counterObjections },
    { id: 'sec-conclusion', num: '١٠', title: 'الخلاصة والنتيجة', body: article.sections.conclusion },
  ];

  const relatedArticles = articles.filter((a) => article.relatedArticleIds.includes(a.id));

  const handleCopyShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleFeedbackSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedbackError('');
    try {
      await submitFeedback(article.id, rating, helpful, feedbackNote);
      setFeedbackSent(true);
    } catch (err) {
      setFeedbackError(err instanceof Error ? err.message : 'يرجى تسجيل الدخول أولاً.');
    }
  };

  return (
    <div className="relative pb-16">
      {/* Hairline Reading Progress Bar */}
      <div className="fixed top-0 inset-x-0 z-50 h-0.5 bg-transparent no-print" aria-hidden="true">
        <div
          className="h-full bg-[#277A65] dark:bg-[#C3A46A] transition-transform origin-right"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-[#89939C] mb-6 no-print">
          <button
            type="button"
            onClick={() => navigate('encyclopedia')}
            className="inline-flex items-center gap-1 hover:text-[#101D2A] dark:hover:text-[#F6F2E9]"
          >
            <BackArrow className="w-3.5 h-3.5" />
            <span>{t.nav.encyclopedia}</span>
          </button>
          <span aria-hidden="true">/</span>
          {topic && (
            <>
              <button
                type="button"
                onClick={() => navigate('topic', { topicId: topic.id })}
                className="hover:text-[#101D2A] dark:hover:text-[#F6F2E9]"
              >
                {topic.titleAr}
              </button>
              <span aria-hidden="true">/</span>
            </>
          )}
          <span className="text-[#101D2A] dark:text-[#F6F2E9] truncate max-w-xs">{article.title}</span>
        </nav>

        {/* Asymmetric 70/30 Editorial Canvas */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Main Prose Column */}
          <article className="lg:col-span-8 print-article space-y-10">
            <header className="space-y-4 border-b border-[#101D2A]/12 dark:border-[#F6F2E9]/12 pb-8">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#89939C]">
                <span>{topic?.titleAr || article.topicId}</span>
                <span aria-hidden="true">·</span>
                <span>المستوى: {article.difficulty}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{article.readingTimeMinutes} {t.common.minutesRead}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{article.references.length} {t.common.sourcesLabel}</span>
                <span aria-hidden="true">·</span>
                <span>الإصدار {article.version}</span>
              </div>

              <h1 className="font-editorial text-3xl sm:text-4xl lg:text-[2.6rem] font-bold leading-snug text-[#101D2A] dark:text-[#F6F2E9]">
                {article.title}
              </h1>
              <p className="text-base text-[#101D2A]/75 dark:text-[#F6F2E9]/78 leading-relaxed">
                {article.subtitle}
              </p>
              <p className="text-xs text-[#89939C]">
                إعداد: {article.authorName} · آخر مراجعة: {article.updatedAtLabel}
              </p>
            </header>

            {/* Epistemic Distinction Panel (Zero thick left borders; clean hairline enclosure) */}
            {article.epistemicHighlights.length > 0 && (
              <section className="rounded-lg border border-[#101D2A]/12 dark:border-[#F6F2E9]/12 bg-[#EFE9DC]/60 dark:bg-[#17212B] p-6 space-y-4">
                <h2 className="font-editorial text-lg font-bold text-[#101D2A] dark:text-[#F6F2E9]">
                  خريطة التمييز المعرفي في هذه الدراسة
                </h2>
                <div className="space-y-3">
                  {article.epistemicHighlights.map((item, i) => (
                    <div key={i} className="pt-3 first:pt-0 border-t first:border-t-0 border-[#101D2A]/8 dark:border-[#F6F2E9]/8 space-y-1">
                      <p className="text-xs font-semibold text-[#277A65] dark:text-[#C3A46A]">
                        {EPISTEMIC_LABELS[item.category].ar} · {item.label}
                      </p>
                      <p className="text-sm text-[#101D2A]/85 dark:text-[#F6F2E9]/85 leading-relaxed">
                        {item.statement}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* 10 Core Prose Sections (sections 2..11 of the 13-part blueprint) */}
            <div className={`max-w-prose space-y-10 ${fontSizeClass} text-[#101D2A]/90 dark:text-[#F6F2E9]/90`}>
              {sectionsList.map((sec) => (
                <section key={sec.id} id={sec.id} className="space-y-3 scroll-mt-24">
                  <h2 className="font-editorial text-2xl font-bold text-[#101D2A] dark:text-[#F6F2E9]">
                    <span className="text-[#C3A46A] me-2 font-mono-tabular text-lg">{sec.num}.</span>
                    {sec.title}
                  </h2>
                  <div className="whitespace-pre-line">
                    {sec.body.trim() ? (
                      sec.body
                    ) : (
                      <span className="text-sm text-[#89939C]">هذا المحور قيد الاستكمال والتحقيق من لجنة البحث.</span>
                    )}
                  </div>
                </section>
              ))}
            </div>

            {/* Section 12: Primary & Secondary Verified References */}
            <section id="sec-sources" className="pt-8 border-t border-[#101D2A]/12 dark:border-[#F6F2E9]/12 space-y-4 scroll-mt-24">
              <h2 className="font-editorial text-2xl font-bold text-[#101D2A] dark:text-[#F6F2E9]">
                <span className="text-[#C3A46A] me-2 font-mono-tabular text-lg">١١.</span>
                المصادر والمراجع الأصلية
              </h2>
              {article.references.length === 0 ? (
                <p className="text-sm text-[#89939C]">المراجع قيد التحديث من لجنة التوثيق.</p>
              ) : (
                <ul className="divide-y divide-[#101D2A]/10 dark:divide-[#F6F2E9]/10">
                  {article.references.map((ref) => (
                    <li key={ref.id} className="py-3.5 space-y-1">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#89939C]">
                        <span className="font-semibold text-[#277A65] dark:text-[#C3A46A]">
                          {ref.kind === 'primary' ? t.common.primarySource : t.common.secondarySource}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{ref.author}</span>
                        <span aria-hidden="true">·</span>
                        <span>{ref.work}</span>
                      </div>
                      <p className="text-sm font-semibold text-[#101D2A] dark:text-[#F6F2E9]">{ref.title}</p>
                      <p className="text-xs text-[#101D2A]/70 dark:text-[#F6F2E9]/70">{ref.details}</p>
                    </li>
                  ))}
                </ul>
              )}
            </section>

            {/* Section 13: Related Questions */}
            {relatedArticles.length > 0 && (
              <section id="sec-related" className="pt-8 border-t border-[#101D2A]/12 dark:border-[#F6F2E9]/12 space-y-4 no-print">
                <h2 className="font-editorial text-2xl font-bold text-[#101D2A] dark:text-[#F6F2E9]">
                  <span className="text-[#C3A46A] me-2 font-mono-tabular text-lg">١٢.</span>
                  أسئلة ذات صلة لمزيد من البحث
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {relatedArticles.map((rel) => (
                    <button
                      key={rel.id}
                      type="button"
                      onClick={() => navigate('article', { articleId: rel.id })}
                      className="text-start p-4 rounded-lg border border-[#101D2A]/10 dark:border-[#F6F2E9]/10 hover:border-[#C3A46A] transition-colors space-y-1"
                    >
                      <p className="font-editorial text-base font-bold text-[#101D2A] dark:text-[#F6F2E9]">
                        {rel.title}
                      </p>
                      <p className="text-xs text-[#89939C] line-clamp-2">{rel.summary}</p>
                    </button>
                  ))}
                </div>
              </section>
            )}

            {/* Reader Clarity Feedback */}
            <section className="rounded-lg border border-[#101D2A]/12 dark:border-[#F6F2E9]/12 bg-white/70 dark:bg-[#17212B] p-6 space-y-4 no-print">
              <h3 className="font-editorial text-lg font-bold text-[#101D2A] dark:text-[#F6F2E9]">
                تقييم وضوح الإجابة وفائدتها البحثية
              </h3>
              {feedbackSent ? (
                <p className="text-sm text-[#277A65] dark:text-[#C3A46A]">
                  شكراً لمساهمتك؛ تم تسجيل تقييمك لتحسين جودة المحتوى العلمي.
                </p>
              ) : (
                <form onSubmit={handleFeedbackSubmit} className="space-y-4">
                  <div className="flex flex-wrap items-center gap-6 text-xs">
                    <label className="flex items-center gap-2">
                      <span>درجة الوضوح المنهجي:</span>
                      <select
                        value={rating}
                        onChange={(e) => setRating(Number(e.target.value))}
                        className="px-2.5 py-1.5 rounded border border-[#101D2A]/15 dark:border-[#F6F2E9]/15 bg-[#F6F2E9] dark:bg-[#101D2A]"
                      >
                        {[5, 4, 3, 2, 1].map((v) => (
                          <option key={v} value={v}>
                            {v} / 5
                          </option>
                        ))}
                      </select>
                    </label>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setHelpful(true)}
                        className={`px-3 py-1.5 rounded border ${
                          helpful
                            ? 'bg-[#277A65] text-white border-[#277A65]'
                            : 'border-[#101D2A]/15 dark:border-[#F6F2E9]/15'
                        }`}
                      >
                        أجابت عن الإشكال
                      </button>
                      <button
                        type="button"
                        onClick={() => setHelpful(false)}
                        className={`px-3 py-1.5 rounded border ${
                          !helpful
                            ? 'bg-[#101D2A] text-white border-[#101D2A]'
                            : 'border-[#101D2A]/15 dark:border-[#F6F2E9]/15'
                        }`}
                      >
                        تحتاج لتوضيح إضافي
                      </button>
                    </div>
                  </div>
                  <textarea
                    rows={2}
                    value={feedbackNote}
                    onChange={(e) => setFeedbackNote(e.target.value)}
                    placeholder="ملاحظة أو سؤال متفرع لمراجعة هيئة التحرير (اختياري)..."
                    className="w-full p-3 text-sm rounded-md border border-[#101D2A]/15 dark:border-[#F6F2E9]/15 bg-[#F6F2E9]/50 dark:bg-[#101D2A]"
                  />
                  {feedbackError && <p className="text-xs text-red-600 dark:text-red-400">{feedbackError}</p>}
                  <button
                    type="submit"
                    className="px-4 py-2 text-xs font-semibold bg-[#101D2A] text-[#F6F2E9] dark:bg-[#C3A46A] dark:text-[#101D2A] rounded-md"
                  >
                    إرسال التقييم
                  </button>
                </form>
              )}
            </section>
          </article>

          {/* Sticky 30% Margin Sidebar */}
          <aside className="lg:col-span-4 no-print">
            <div className="sticky top-24 space-y-6">
              {/* Action Controls */}
              <div className="p-5 rounded-lg border border-[#101D2A]/12 dark:border-[#F6F2E9]/12 bg-white/75 dark:bg-[#17212B] space-y-3">
                <button
                  type="button"
                  onClick={() => toggleBookmark(article)}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-md border border-[#101D2A]/15 dark:border-[#F6F2E9]/15 hover:bg-[#101D2A]/5 dark:hover:bg-[#F6F2E9]/5"
                >
                  {isSaved ? <BookmarkCheck className="w-4 h-4 text-[#277A65] dark:text-[#C3A46A]" /> : <Bookmark className="w-4 h-4" />}
                  <span>{isSaved ? t.common.bookmarked : t.common.bookmark}</span>
                </button>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="flex items-center justify-center gap-1.5 px-3 py-2 text-xs rounded-md border border-[#101D2A]/15 dark:border-[#F6F2E9]/15 hover:bg-[#101D2A]/5 dark:hover:bg-[#F6F2E9]/5"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>{t.common.printArticle}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyShare}
                    className="flex items-center justify-center gap-1.5 px-3 py-2 text-xs rounded-md border border-[#101D2A]/15 dark:border-[#F6F2E9]/15 hover:bg-[#101D2A]/5 dark:hover:bg-[#F6F2E9]/5"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-[#277A65]" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? t.common.copiedLink : t.common.shareArticle}</span>
                  </button>
                </div>

                {article.argumentTree && (
                  <button
                    type="button"
                    onClick={() => navigate('explorer', { articleId: article.id })}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold bg-[#277A65] text-white rounded-md hover:opacity-90"
                  >
                    <GitBranch className="w-4 h-4" />
                    <span>افتح في مستكشف الحجج وميزان الدليل</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => navigate('assistant')}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold bg-[#101D2A] text-[#F6F2E9] dark:bg-[#C3A46A] dark:text-[#101D2A] rounded-md hover:opacity-90"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>ناقش الدراسة مع مُحاور شُبُهات</span>
                </button>
              </div>

              {/* Table of Contents */}
              <div className="p-5 rounded-lg border border-[#101D2A]/12 dark:border-[#F6F2E9]/12 bg-white/75 dark:bg-[#17212B] space-y-3">
                <div className="flex items-center justify-between text-xs text-[#89939C]">
                  <span className="font-semibold text-[#101D2A] dark:text-[#F6F2E9]">فهرس الدراسة</span>
                  <span className="tabular-nums">{scrollProgress}%</span>
                </div>
                <ul className="space-y-1.5 text-xs">
                  {sectionsList.map((sec) => (
                    <li key={sec.id}>
                      <a
                        href={`#${sec.id}`}
                        className="block py-1 text-[#101D2A]/72 dark:text-[#F6F2E9]/72 hover:text-[#277A65] dark:hover:text-[#C3A46A] transition-colors"
                      >
                        <span className="font-mono-tabular text-[#89939C] me-1.5">{sec.num}</span>
                        {sec.title}
                      </a>
                    </li>
                  ))}
                  <li>
                    <a
                      href="#sec-sources"
                      className="block py-1 text-[#101D2A]/72 dark:text-[#F6F2E9]/72 hover:text-[#277A65] dark:hover:text-[#C3A46A]"
                    >
                      <span className="font-mono-tabular text-[#89939C] me-1.5">١١</span>
                      المصادر والمراجع الأصلية
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};
