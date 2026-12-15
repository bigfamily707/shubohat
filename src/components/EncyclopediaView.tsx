import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Bookmark, BookmarkCheck, Search } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import { TOPICS } from '../data/knowledgeBase';
import type { DifficultyLevel } from '../types/shubuhat';

export const EncyclopediaView: React.FC = () => {
  const { articles, bookmarks, language, navigate, toggleBookmark, t } = usePlatform();
  const [query, setQuery] = useState('');
  const [topicFilter, setTopicFilter] = useState('all');
  const [difficultyFilter, setDifficultyFilter] = useState<'all' | DifficultyLevel>('all');

  const isRtl = language === 'ar';
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((a) => {
      if (topicFilter !== 'all' && a.topicId !== topicFilter) return false;
      if (difficultyFilter !== 'all' && a.difficulty !== difficultyFilter) return false;
      if (!q) return true;
      return (
        a.title.toLowerCase().includes(q) ||
        a.subtitle.toLowerCase().includes(q) ||
        a.summary.toLowerCase().includes(q)
      );
    });
  }, [articles, query, topicFilter, difficultyFilter]);

  const getTopicName = (id: string) => {
    const tp = TOPICS.find((x) => x.id === id);
    if (!tp) return id;
    return language === 'en' ? tp.titleEn : language === 'fr' ? tp.titleFr : tp.titleAr;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="border-b border-[#101D2A]/10 dark:border-[#F6F2E9]/10 pb-6 space-y-3">
        <p className="text-xs text-[#277A65] dark:text-[#C3A46A] font-medium">
          الموسوعة المعرفية المحكّمة · ١٣ محوراً منهجياً لكل دراسة
        </p>
        <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[#101D2A] dark:text-[#F6F2E9]">
          {t.nav.encyclopedia}
        </h1>
        <p className="text-sm text-[#101D2A]/72 dark:text-[#F6F2E9]/72 max-w-3xl leading-relaxed">
          تلتزم كل دراسة في الموسوعة بهيكل بحثي موحد يبدأ بتحرير محل النزاع وعرض أقوى صياغة للاعتراض، ويميز بصراحة بين الحقائق الثابتة والتفسيرات العلمية ومواطن الخلاف.
        </p>
      </div>

      {/* Filter Toolbar */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        <div className="md:col-span-6 relative">
          <Search className="w-4 h-4 text-[#89939C] absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ابحث في عناوين الشبهات أو المحاور أو الملخصات..."
            className="w-full ps-10 pe-4 py-2.5 text-sm rounded-md border border-[#101D2A]/15 dark:border-[#F6F2E9]/15 bg-white/80 dark:bg-[#17212B] text-[#101D2A] dark:text-[#F6F2E9]"
          />
        </div>

        <div className="md:col-span-4">
          <select
            value={topicFilter}
            onChange={(e) => setTopicFilter(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#101D2A]/15 dark:border-[#F6F2E9]/15 bg-white/80 dark:bg-[#17212B] text-[#101D2A] dark:text-[#F6F2E9]"
          >
            <option value="all">{t.search.allTopics}</option>
            {TOPICS.map((tp) => (
              <option key={tp.id} value={tp.id}>
                {getTopicName(tp.id)}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-2">
          <select
            value={difficultyFilter}
            onChange={(e) => setDifficultyFilter(e.target.value as 'all' | DifficultyLevel)}
            className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#101D2A]/15 dark:border-[#F6F2E9]/15 bg-white/80 dark:bg-[#17212B] text-[#101D2A] dark:text-[#F6F2E9]"
          >
            <option value="all">{t.search.allDifficulties}</option>
            <option value="مبتدئ">مبتدئ</option>
            <option value="متوسط">متوسط</option>
            <option value="متقدم">متقدم</option>
          </select>
        </div>
      </div>

      {/* Results List */}
      {filtered.length === 0 ? (
        <div className="p-10 text-center border border-[#101D2A]/10 dark:border-[#F6F2E9]/10 rounded-lg space-y-3">
          <p className="text-sm text-[#101D2A]/70 dark:text-[#F6F2E9]/70">
            لا توجد دراسات مطابقة لمعايير التصفية الحالية.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setTopicFilter('all');
              setDifficultyFilter('all');
            }}
            className="text-xs font-semibold text-[#277A65] dark:text-[#C3A46A]"
          >
            إعادة ضبط البحث
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((article) => {
            const isSaved = bookmarks.some((b) => b.articleId === article.id);
            return (
              <article
                key={article.id}
                className="p-6 rounded-lg border border-[#101D2A]/10 dark:border-[#F6F2E9]/10 bg-white/75 dark:bg-[#17212B] flex flex-col justify-between gap-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#89939C]">
                      <span>{getTopicName(article.topicId)}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.difficulty}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{article.readingTimeMinutes} {t.common.minutesRead}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleBookmark(article)}
                      className="p-1.5 rounded-md text-[#89939C] hover:text-[#277A65] dark:hover:text-[#C3A46A]"
                      aria-label={isSaved ? t.common.bookmarked : t.common.bookmark}
                    >
                      {isSaved ? <BookmarkCheck className="w-4 h-4 text-[#277A65] dark:text-[#C3A46A]" /> : <Bookmark className="w-4 h-4" />}
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => navigate('article', { articleId: article.id })}
                    className="text-start font-editorial text-xl font-bold text-[#101D2A] dark:text-[#F6F2E9] hover:text-[#277A65] dark:hover:text-[#C3A46A] transition-colors"
                  >
                    {article.title}
                  </button>
                  <p className="text-xs text-[#101D2A]/65 dark:text-[#F6F2E9]/65">{article.subtitle}</p>
                  <p className="text-sm text-[#101D2A]/78 dark:text-[#F6F2E9]/78 leading-relaxed">
                    {article.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#101D2A]/8 dark:border-[#F6F2E9]/8 flex items-center justify-between text-xs">
                  <span className="text-[#89939C] tabular-nums">
                    {article.references.length} {t.common.sourcesLabel} · الإصدار {article.version}
                  </span>
                  <button
                    type="button"
                    onClick={() => navigate('article', { articleId: article.id })}
                    className="inline-flex items-center gap-1 font-semibold text-[#277A65] dark:text-[#C3A46A]"
                  >
                    <span>{t.common.readMore}</span>
                    <ArrowIcon className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
