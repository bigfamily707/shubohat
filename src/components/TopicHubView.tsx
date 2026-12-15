import React from 'react';
import { ArrowLeft, ArrowRight, Compass } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import { LEARNING_PATHS, TOPICS } from '../data/knowledgeBase';

export const TopicHubView: React.FC = () => {
  const { activeTopicId, articles, sources, language, navigate, t } = usePlatform();
  const topic = TOPICS.find((tp) => tp.id === activeTopicId) || TOPICS[0];
  const topicArticles = articles.filter((a) => a.topicId === topic.id);
  const recommendedPath = LEARNING_PATHS.find((p) => p.id === topic.recommendedPathId);

  const isRtl = language === 'ar';
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;
  const BackArrow = isRtl ? ArrowRight : ArrowLeft;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <button
        type="button"
        onClick={() => navigate('home')}
        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#89939C] hover:text-[#101D2A] dark:hover:text-[#F6F2E9]"
      >
        <BackArrow className="w-3.5 h-3.5" />
        <span>{t.common.backHome}</span>
      </button>

      <header className="border-b border-[#101D2A]/12 dark:border-[#F6F2E9]/12 pb-8 space-y-3">
        <p className="text-xs text-[#277A65] dark:text-[#C3A46A] font-medium tabular-nums">
          المحور رقم {String(topic.order).padStart(2, '0')} · بوابة التخصص المعرفي
        </p>
        <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[#101D2A] dark:text-[#F6F2E9]">
          {language === 'en' ? topic.titleEn : language === 'fr' ? topic.titleFr : topic.titleAr}
        </h1>
        <p className="text-base text-[#101D2A]/75 dark:text-[#F6F2E9]/78 max-w-3xl leading-relaxed">
          {language === 'en' ? topic.descriptionEn : language === 'fr' ? topic.descriptionFr : topic.descriptionAr}
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8 space-y-8">
          <section className="space-y-4">
            <h2 className="font-editorial text-2xl font-bold text-[#101D2A] dark:text-[#F6F2E9]">
              الدراسات المحكّمة في هذا المحور
            </h2>
            {topicArticles.length === 0 ? (
              <div className="p-6 rounded-lg border border-[#101D2A]/10 dark:border-[#F6F2E9]/10 bg-white/60 dark:bg-[#17212B] space-y-3">
                <p className="text-sm text-[#101D2A]/75 dark:text-[#F6F2E9]/75">
                  يعمل فريق البحث على استكمال التحقيق التوثيقي لدراسات هذا المحور. يمكنك طرح سؤالك المباشر عبر «مُحاور شُبُهات» أو صندوق الأسئلة.
                </p>
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => navigate('assistant')}
                    className="px-4 py-2 text-xs font-semibold bg-[#277A65] text-white rounded-md"
                  >
                    اسأل مُحاور شُبُهات
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('ask')}
                    className="px-4 py-2 text-xs font-semibold border border-[#101D2A]/20 dark:border-[#F6F2E9]/20 rounded-md"
                  >
                    أرسل سؤالاً للتحرير
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {topicArticles.map((art) => (
                  <article
                    key={art.id}
                    className="p-6 rounded-lg border border-[#101D2A]/10 dark:border-[#F6F2E9]/10 bg-white/75 dark:bg-[#17212B] space-y-3"
                  >
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#89939C]">
                      <span>{art.difficulty}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{art.readingTimeMinutes} {t.common.minutesRead}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{art.references.length} {t.common.sourcesLabel}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => navigate('article', { articleId: art.id })}
                      className="text-start font-editorial text-xl font-bold text-[#101D2A] dark:text-[#F6F2E9] hover:text-[#277A65] dark:hover:text-[#C3A46A]"
                    >
                      {art.title}
                    </button>
                    <p className="text-sm text-[#101D2A]/75 dark:text-[#F6F2E9]/75 leading-relaxed">{art.summary}</p>
                    <button
                      type="button"
                      onClick={() => navigate('article', { articleId: art.id })}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#277A65] dark:text-[#C3A46A]"
                    >
                      <span>{t.common.readMore}</span>
                      <ArrowIcon className="w-3.5 h-3.5" />
                    </button>
                  </article>
                ))}
              </div>
            )}
          </section>

          <section className="space-y-3 pt-4 border-t border-[#101D2A]/10 dark:border-[#F6F2E9]/10">
            <h3 className="font-editorial text-xl font-bold text-[#101D2A] dark:text-[#F6F2E9]">
              الأسئلة المركزية في هذا المحور
            </h3>
            <ul className="space-y-2 text-sm text-[#101D2A]/80 dark:text-[#F6F2E9]/80">
              {topic.keyQuestions.map((q) => (
                <li key={q} className="flex items-start gap-2">
                  <span className="text-[#C3A46A]">•</span>
                  <span>{q}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="lg:col-span-4 space-y-6">
          {recommendedPath && (
            <div className="p-6 rounded-lg border border-[#C3A46A]/35 bg-[#EFE9DC]/70 dark:bg-[#17212B] space-y-3">
              <p className="text-xs font-semibold text-[#277A65] dark:text-[#C3A46A]">المسار التعليمي المقترح</p>
              <h3 className="font-editorial text-xl font-bold text-[#101D2A] dark:text-[#F6F2E9]">
                {recommendedPath.title}
              </h3>
              <p className="text-xs text-[#101D2A]/75 dark:text-[#F6F2E9]/75 leading-relaxed">
                {recommendedPath.description}
              </p>
              <button
                type="button"
                onClick={() => navigate('journey')}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold bg-[#101D2A] text-[#F6F2E9] dark:bg-[#C3A46A] dark:text-[#101D2A] rounded-md"
              >
                <Compass className="w-3.5 h-3.5" />
                <span>ابدأ المسار</span>
              </button>
            </div>
          )}

          <div className="p-6 rounded-lg border border-[#101D2A]/10 dark:border-[#F6F2E9]/10 bg-white/70 dark:bg-[#17212B] space-y-3">
            <h3 className="font-editorial text-lg font-bold text-[#101D2A] dark:text-[#F6F2E9]">
              مصادر مرجعية موصى بها
            </h3>
            <ul className="space-y-3 text-xs">
              {sources.slice(0, 4).map((s) => (
                <li key={s.id} className="pb-2 border-b last:border-b-0 border-[#101D2A]/8 dark:border-[#F6F2E9]/8">
                  <p className="font-semibold text-[#101D2A] dark:text-[#F6F2E9]">{s.title}</p>
                  <p className="text-[#89939C]">{s.author}</p>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => navigate('library')}
              className="text-xs font-semibold text-[#277A65] dark:text-[#C3A46A]"
            >
              تصفح المكتبة الكاملة
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
};
