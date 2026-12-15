import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Compass, Search, Sparkles } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import { GENERATED_IMAGES, LEARNING_PATHS, SEARCH_EXAMPLES, TOPICS } from '../data/knowledgeBase';

export const HomeView: React.FC = () => {
  const { articles, language, navigate, t } = usePlatform();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTopicFilter, setSelectedTopicFilter] = useState('all');
  const [semanticIds, setSemanticIds] = useState<string[] | null>(null);
  const [semanticInsight, setSemanticInsight] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  const isRtl = language === 'ar';
  const DirectionArrow = isRtl ? ArrowLeft : ArrowRight;

  const evidenceOfWeek = useMemo(
    () => articles.find((a) => a.isEvidenceOfWeek) || articles[0],
    [articles]
  );

  const discussedArticles = useMemo(() => articles.slice(0, 6), [articles]);

  const filteredResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    let base = articles.filter((a) =>
      selectedTopicFilter === 'all' ? true : a.topicId === selectedTopicFilter
    );
    if (!q && !semanticIds) return [];
    if (semanticIds && semanticIds.length > 0) {
      const rankMap = new Map(semanticIds.map((id, i) => [id, i]));
      const ranked = base
        .filter((a) => rankMap.has(a.id))
        .sort((a, b) => (rankMap.get(a.id) ?? 99) - (rankMap.get(b.id) ?? 99));
      if (ranked.length > 0) return ranked;
    }
    return base.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.summary.toLowerCase().includes(q) ||
        a.subtitle.toLowerCase().includes(q)
    );
  }, [articles, searchQuery, selectedTopicFilter, semanticIds]);

  const runSearch = async (queryOverride?: string) => {
    const activeQ = (queryOverride ?? searchQuery).trim();
    if (queryOverride !== undefined) setSearchQuery(queryOverride);
    if (!activeQ) {
      setSemanticIds(null);
      setSemanticInsight('');
      return;
    }
    setIsSearching(true);
    try {
      const res = await fetch('/api/search/semantic', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          queryText: activeQ,
          candidates: articles.map((a) => ({
            id: a.id,
            title: a.title,
            topic: a.topicId,
            summary: a.summary,
          })),
        }),
      });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data.rankedIds) && data.rankedIds.length > 0) {
          setSemanticIds(data.rankedIds);
        } else {
          setSemanticIds(null);
        }
        setSemanticInsight(data.insight || '');
      }
    } catch {
      setSemanticIds(null);
    } finally {
      setIsSearching(false);
    }
  };

  const getTopicTitle = (topicId: string) => {
    const found = TOPICS.find((tp) => tp.id === topicId);
    if (!found) return topicId;
    return language === 'en' ? found.titleEn : language === 'fr' ? found.titleFr : found.titleAr;
  };

  return (
    <div className="space-y-20 pb-12">
      {/* HERO SECTION */}
      <section className="border-b border-[#101D2A]/10 dark:border-[#F6F2E9]/10 bg-[#F6F2E9] dark:bg-[#101D2A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Editorial Copy Column */}
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <p className="text-xs font-medium tracking-wide text-[#277A65] dark:text-[#C3A46A]">
                {t.brandName} · {t.tagline}
              </p>
              <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[3.25rem] font-bold leading-[1.22] text-[#101D2A] dark:text-[#F6F2E9]">
                {t.hero.headline}
              </h1>
              <p className="text-base sm:text-lg text-[#101D2A]/78 dark:text-[#F6F2E9]/80 leading-relaxed max-w-xl">
                {t.hero.support}
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => navigate('journey')}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold bg-[#101D2A] text-[#F6F2E9] dark:bg-[#C3A46A] dark:text-[#101D2A] rounded-md hover:opacity-90 transition-opacity whitespace-nowrap"
                >
                  <Compass className="w-4 h-4" />
                  <span>{t.hero.primaryCta}</span>
                </button>
                <button
                  type="button"
                  onClick={() => navigate('encyclopedia')}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold border border-[#101D2A]/20 dark:border-[#F6F2E9]/20 text-[#101D2A] dark:text-[#F6F2E9] rounded-md hover:bg-[#101D2A]/5 dark:hover:bg-[#F6F2E9]/5 transition-colors whitespace-nowrap"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>{t.hero.secondaryCta}</span>
                </button>
              </div>
              <p className="text-xs text-[#89939C] pt-2">{t.secondarySlogan}</p>
            </div>

            {/* Visual Column */}
            <div className="lg:col-span-6 flex flex-col">
              <div className="relative flex-1 min-h-[280px] lg:min-h-[380px] rounded-lg overflow-hidden border border-[#101D2A]/12 dark:border-[#F6F2E9]/12 bg-[#101D2A]">
                <img
                  src={GENERATED_IMAGES.heroClarity}
                  alt={t.hero.caption}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#101D2A]/90 via-[#101D2A]/45 to-transparent p-5">
                  <p className="text-xs text-[#F6F2E9]/90 leading-relaxed">{t.hero.caption}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* A. QUESTION SEARCH ENGINE */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border border-[#101D2A]/12 dark:border-[#F6F2E9]/12 bg-white/75 dark:bg-[#17212B] rounded-lg p-6 sm:p-10 space-y-6">
          <div className="space-y-2 text-center">
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#101D2A] dark:text-[#F6F2E9]">
              {t.search.title}
            </h2>
            <p className="text-sm text-[#101D2A]/65 dark:text-[#F6F2E9]/70">
              بحث دلالي وموضوعي عبر الدراسات الموثقة والمناقشات الفلسفية والتاريخية
            </p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              runSearch();
            }}
            className="flex flex-col sm:flex-row gap-3"
          >
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#89939C] absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (!e.target.value.trim()) {
                    setSemanticIds(null);
                    setSemanticInsight('');
                  }
                }}
                placeholder={t.search.placeholder}
                className="w-full ps-10 pe-4 py-3 text-sm rounded-md border border-[#101D2A]/15 dark:border-[#F6F2E9]/15 bg-[#F6F2E9]/50 dark:bg-[#101D2A] text-[#101D2A] dark:text-[#F6F2E9] focus:outline-none focus:ring-2 focus:ring-[#277A65]"
              />
            </div>

            <select
              value={selectedTopicFilter}
              onChange={(e) => setSelectedTopicFilter(e.target.value)}
              className="px-3.5 py-3 text-sm rounded-md border border-[#101D2A]/15 dark:border-[#F6F2E9]/15 bg-[#F6F2E9]/50 dark:bg-[#101D2A] text-[#101D2A] dark:text-[#F6F2E9]"
              aria-label={t.search.allTopics}
            >
              <option value="all">{t.search.allTopics}</option>
              {TOPICS.map((tp) => (
                <option key={tp.id} value={tp.id}>
                  {language === 'en' ? tp.titleEn : language === 'fr' ? tp.titleFr : tp.titleAr}
                </option>
              ))}
            </select>

            <button
              type="submit"
              disabled={isSearching}
              className="px-6 py-3 text-sm font-semibold bg-[#277A65] text-white rounded-md hover:opacity-90 transition-opacity whitespace-nowrap disabled:opacity-60"
            >
              {isSearching ? 'جاري التحليل...' : t.search.button}
            </button>
          </form>

          {/* Clickable Example Queries */}
          <div className="space-y-2">
            <p className="text-xs text-[#89939C]">أسئلة شائعة للاستكشاف السريع:</p>
            <div className="flex flex-wrap gap-2">
              {SEARCH_EXAMPLES.map((ex) => (
                <button
                  key={ex}
                  type="button"
                  onClick={() => runSearch(ex)}
                  className="text-xs px-3 py-1.5 rounded-md border border-[#101D2A]/12 dark:border-[#F6F2E9]/12 text-[#101D2A]/80 dark:text-[#F6F2E9]/85 hover:border-[#277A65] hover:text-[#277A65] dark:hover:text-[#C3A46A] transition-colors"
                >
                  {ex}
                </button>
              ))}
            </div>
          </div>

          {/* Search Results */}
          {(searchQuery.trim() || semanticIds) && (
            <div className="pt-5 border-t border-[#101D2A]/10 dark:border-[#F6F2E9]/10 space-y-4">
              {semanticInsight && (
                <p className="text-xs text-[#277A65] dark:text-[#C3A46A] leading-relaxed">
                  {t.search.aiInsightPrefix} {semanticInsight}
                </p>
              )}
              {filteredResults.length === 0 ? (
                <div className="py-6 text-center space-y-3">
                  <p className="text-sm text-[#101D2A]/70 dark:text-[#F6F2E9]/70">
                    لم نجد دراسة مطابقة تماماً لهذا الاستعلام بعد. يمكنك استشارة «مُحاور شُبُهات» أو إرسال السؤال لهيئة البحث.
                  </p>
                  <div className="flex items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => navigate('assistant')}
                      className="text-xs font-semibold px-4 py-2 rounded-md bg-[#101D2A] text-[#F6F2E9] dark:bg-[#C3A46A] dark:text-[#101D2A]"
                    >
                      اسأل مُحاور شُبُهات
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate('ask')}
                      className="text-xs font-semibold px-4 py-2 rounded-md border border-[#101D2A]/20 dark:border-[#F6F2E9]/20"
                    >
                      أرسل السؤال للهيئة
                    </button>
                  </div>
                </div>
              ) : (
                <div className="divide-y divide-[#101D2A]/10 dark:divide-[#F6F2E9]/10">
                  {filteredResults.map((art) => (
                    <div
                      key={art.id}
                      className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#89939C]">
                          <span>{getTopicTitle(art.topicId)}</span>
                          <span aria-hidden="true">·</span>
                          <span>{art.difficulty}</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{art.readingTimeMinutes} {t.common.minutesRead}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => navigate('article', { articleId: art.id })}
                          className="text-start font-editorial text-lg font-bold text-[#101D2A] dark:text-[#F6F2E9] hover:text-[#277A65] dark:hover:text-[#C3A46A] transition-colors"
                        >
                          {art.title}
                        </button>
                        <p className="text-xs text-[#101D2A]/70 dark:text-[#F6F2E9]/70 line-clamp-2 max-w-2xl">
                          {art.summary}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => navigate('article', { articleId: art.id })}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#277A65] dark:text-[#C3A46A] whitespace-nowrap shrink-0"
                      >
                        <span>{t.common.readMore}</span>
                        <DirectionArrow className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* B. EXPLORE BY TOPIC (14 TOPICS) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#101D2A]/10 dark:border-[#F6F2E9]/10 pb-4">
          <div className="space-y-1.5">
            <h2 className="font-editorial text-3xl font-bold text-[#101D2A] dark:text-[#F6F2E9]">
              {t.sections.topicsTitle}
            </h2>
            <p className="text-sm text-[#101D2A]/70 dark:text-[#F6F2E9]/70">{t.sections.topicsSubtitle}</p>
          </div>
          <button
            type="button"
            onClick={() => navigate('encyclopedia')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#277A65] dark:text-[#C3A46A] whitespace-nowrap shrink-0"
          >
            <span>عرض الموسوعة كاملة</span>
            <DirectionArrow className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {TOPICS.map((topic) => {
            const count = articles.filter((a) => a.topicId === topic.id).length;
            const title =
              language === 'en' ? topic.titleEn : language === 'fr' ? topic.titleFr : topic.titleAr;
            const desc =
              language === 'en'
                ? topic.descriptionEn
                : language === 'fr'
                ? topic.descriptionFr
                : topic.descriptionAr;
            return (
              <button
                key={topic.id}
                type="button"
                onClick={() => navigate('topic', { topicId: topic.id })}
                className="group text-start p-5 rounded-lg border border-[#101D2A]/10 dark:border-[#F6F2E9]/10 bg-white/65 dark:bg-[#17212B]/80 hover:border-[#C3A46A] transition-colors flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-xs text-[#89939C] tabular-nums">
                    <span>{String(topic.order).padStart(2, '0')}.</span>
                    <span>{count > 0 ? `${count} دراسة` : 'محور بحثي'}</span>
                  </div>
                  <h3 className="font-editorial text-lg font-bold text-[#101D2A] dark:text-[#F6F2E9] group-hover:text-[#277A65] dark:group-hover:text-[#C3A46A] transition-colors">
                    {title}
                  </h3>
                  <p className="text-xs text-[#101D2A]/70 dark:text-[#F6F2E9]/70 leading-relaxed line-clamp-3">
                    {desc}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-[#277A65] dark:text-[#C3A46A]">
                  <span>افتح المحور</span>
                  <DirectionArrow className="w-3.5 h-3.5" />
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* C & D. EVIDENCE OF THE WEEK + MOST DISCUSSED QUESTIONS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* D. Evidence of the Week */}
          <div className="lg:col-span-5 rounded-lg border border-[#C3A46A]/40 bg-[#101D2A] text-[#F6F2E9] p-7 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs text-[#C3A46A]">
                <span>{t.sections.evidenceWeekTitle}</span>
                <span className="tabular-nums">{evidenceOfWeek.updatedAtLabel}</span>
              </div>
              <div className="aspect-[4/3] rounded-md overflow-hidden border border-[#F6F2E9]/10">
                <img
                  src={GENERATED_IMAGES.philosophyPrism}
                  alt={evidenceOfWeek.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="font-editorial text-2xl font-bold leading-snug">{evidenceOfWeek.title}</h3>
              <p className="text-sm text-[#F6F2E9]/78 leading-relaxed">{evidenceOfWeek.summary}</p>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#F6F2E9]/12">
              <button
                type="button"
                onClick={() => navigate('article', { articleId: evidenceOfWeek.id })}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold bg-[#C3A46A] text-[#101D2A] rounded-md hover:opacity-90 transition-opacity"
              >
                <span>{t.common.readMore}</span>
                <DirectionArrow className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => navigate('explorer', { articleId: evidenceOfWeek.id })}
                className="text-xs font-medium text-[#F6F2E9]/85 hover:text-[#C3A46A] underline underline-offset-4"
              >
                استكشف خريطة الحجة
              </button>
            </div>
          </div>

          {/* C. Most Discussed Questions */}
          <div className="lg:col-span-7 space-y-5">
            <div className="flex items-end justify-between border-b border-[#101D2A]/10 dark:border-[#F6F2E9]/10 pb-3">
              <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#101D2A] dark:text-[#F6F2E9]">
                {t.sections.discussedTitle}
              </h2>
              <button
                type="button"
                onClick={() => navigate('encyclopedia')}
                className="text-xs font-semibold text-[#277A65] dark:text-[#C3A46A]"
              >
                كل الدراسات
              </button>
            </div>

            <div className="divide-y divide-[#101D2A]/10 dark:divide-[#F6F2E9]/10">
              {discussedArticles.map((art) => (
                <article key={art.id} className="py-4 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#89939C]">
                      <span>{getTopicTitle(art.topicId)}</span>
                      <span aria-hidden="true">·</span>
                      <span>{art.difficulty}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{art.readingTimeMinutes} {t.common.minutesRead}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{art.references.length} {t.common.sourcesLabel}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => navigate('article', { articleId: art.id })}
                      className="text-start font-editorial text-lg font-bold text-[#101D2A] dark:text-[#F6F2E9] hover:text-[#277A65] dark:hover:text-[#C3A46A] transition-colors"
                    >
                      {art.title}
                    </button>
                    <p className="text-xs sm:text-sm text-[#101D2A]/72 dark:text-[#F6F2E9]/72 leading-relaxed line-clamp-2">
                      {art.summary}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate('article', { articleId: art.id })}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#277A65] dark:text-[#C3A46A] whitespace-nowrap shrink-0 mt-1"
                  >
                    <span>الإجابة</span>
                    <DirectionArrow className="w-3.5 h-3.5" />
                  </button>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* E. LEARNING PATHS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="border-b border-[#101D2A]/10 dark:border-[#F6F2E9]/10 pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1">
            <h2 className="font-editorial text-3xl font-bold text-[#101D2A] dark:text-[#F6F2E9]">
              {t.sections.pathsTitle}
            </h2>
            <p className="text-sm text-[#101D2A]/70 dark:text-[#F6F2E9]/70">
              رحلات معرفية متدرجة مصممة لمختلف الخلفيات الفكرية والاهتمامات البحثية.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('journey')}
            className="text-xs font-semibold text-[#277A65] dark:text-[#C3A46A]"
          >
            افتح رحلة السؤال التفاعلية
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {LEARNING_PATHS.map((path, idx) => (
            <div
              key={path.id}
              className="p-6 rounded-lg border border-[#101D2A]/10 dark:border-[#F6F2E9]/10 bg-white/70 dark:bg-[#17212B]/80 flex flex-col justify-between gap-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs text-[#89939C]">
                  <span className="tabular-nums">٠{idx + 1}. {path.audience}</span>
                  <span className="tabular-nums">{path.estimatedHours} ساعات</span>
                </div>
                <h3 className="font-editorial text-xl font-bold text-[#101D2A] dark:text-[#F6F2E9]">
                  {path.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#101D2A]/72 dark:text-[#F6F2E9]/72 leading-relaxed">
                  {path.description}
                </p>
              </div>
              <div className="pt-4 border-t border-[#101D2A]/8 dark:border-[#F6F2E9]/8 flex items-center justify-between text-xs">
                <span className="text-[#89939C] tabular-nums">{path.steps.length} محطات دراسية</span>
                <button
                  type="button"
                  onClick={() => navigate('journey')}
                  className="font-semibold text-[#277A65] dark:text-[#C3A46A] hover:underline"
                >
                  ابدأ المسار
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* F. EDITORIAL RESEARCH & CENTERS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="border-b border-[#101D2A]/10 dark:border-[#F6F2E9]/10 pb-4">
          <h2 className="font-editorial text-3xl font-bold text-[#101D2A] dark:text-[#F6F2E9]">
            {t.sections.latestTitle}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="rounded-lg border border-[#101D2A]/10 dark:border-[#F6F2E9]/10 bg-white/75 dark:bg-[#17212B] overflow-hidden flex flex-col sm:flex-row items-stretch">
            <div className="sm:w-2/5 min-h-[200px] bg-[#101D2A]">
              <img
                src={GENERATED_IMAGES.comparativeManuscripts}
                alt="مركز مقارنة الأديان ونقد النصوص"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="sm:w-3/5 p-6 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <p className="text-xs text-[#89939C]">مركز مقارنة الأديان · دراسة نصية</p>
                <h3 className="font-editorial text-xl font-bold text-[#101D2A] dark:text-[#F6F2E9]">
                  شخصية عيسى عليه السلام ومفهوم الوحي بين الإسلام والمسيحية
                </h3>
                <p className="text-xs sm:text-sm text-[#101D2A]/72 dark:text-[#F6F2E9]/72 leading-relaxed">
                  قراءة مقارنة محايدة بين المجامع المسيحية والأناجيل الإزائية والتصور القرآني، مع جداول مقارنة موثقة.
                </p>
              </div>
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => navigate('article', { articleId: 'jesus-and-revelation-comparative' })}
                  className="text-xs font-semibold text-[#277A65] dark:text-[#C3A46A]"
                >
                  اقرأ الدراسة
                </button>
                <button
                  type="button"
                  onClick={() => navigate('comparative')}
                  className="text-xs font-medium text-[#101D2A]/70 dark:text-[#F6F2E9]/70 hover:underline"
                >
                  افتح مركز مقارنة الأديان
                </button>
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-[#101D2A]/10 dark:border-[#F6F2E9]/10 bg-white/75 dark:bg-[#17212B] overflow-hidden flex flex-col sm:flex-row items-stretch">
            <div className="sm:w-2/5 min-h-[200px] bg-[#101D2A]">
              <img
                src={GENERATED_IMAGES.libraryStudy}
                alt="مكتبة المصادر ومركز العلم والفلسفة"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="sm:w-3/5 p-6 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <p className="text-xs text-[#89939C]">مكتبة المصادر الرقمية · مراجع أصلية</p>
                <h3 className="font-editorial text-xl font-bold text-[#101D2A] dark:text-[#F6F2E9]">
                  أرشيف المصادر الكلاسيكية والأوراق الأكاديمية المعاصرة
                </h3>
                <p className="text-xs sm:text-sm text-[#101D2A]/72 dark:text-[#F6F2E9]/72 leading-relaxed">
                  فهرس موثق يميّز بين المصادر الأولية والدراسات الثانوية في الفلسفة والتاريخ والعلوم الشرعية.
                </p>
              </div>
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => navigate('library')}
                  className="text-xs font-semibold text-[#277A65] dark:text-[#C3A46A]"
                >
                  تصفح مكتبة المصادر
                </button>
                <button
                  type="button"
                  onClick={() => navigate('science')}
                  className="text-xs font-medium text-[#101D2A]/70 dark:text-[#F6F2E9]/70 hover:underline"
                >
                  مركز العلم والفلسفة
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* G. ASK SHUBUHAT INVITATION */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-lg border border-[#101D2A]/15 dark:border-[#F6F2E9]/15 bg-[#EFE9DC] dark:bg-[#17212B] p-8 sm:p-12 text-center space-y-5">
          <h2 className="font-editorial text-3xl font-bold text-[#101D2A] dark:text-[#F6F2E9]">
            {t.sections.askBannerTitle}
          </h2>
          <p className="text-sm sm:text-base text-[#101D2A]/75 dark:text-[#F6F2E9]/78 max-w-2xl mx-auto leading-relaxed">
            {t.sections.askBannerSupport}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <button
              type="button"
              onClick={() => navigate('ask')}
              className="px-6 py-3 text-sm font-semibold bg-[#101D2A] text-[#F6F2E9] dark:bg-[#C3A46A] dark:text-[#101D2A] rounded-md hover:opacity-90 transition-opacity"
            >
              {t.sections.askBannerCta}
            </button>
            <button
              type="button"
              onClick={() => navigate('assistant')}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold border border-[#101D2A]/20 dark:border-[#F6F2E9]/20 rounded-md hover:bg-[#101D2A]/5 dark:hover:bg-[#F6F2E9]/5 transition-colors"
            >
              <Sparkles className="w-4 h-4 text-[#277A65] dark:text-[#C3A46A]" />
              <span>حاور «مُحاور شُبُهات» الآن</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
