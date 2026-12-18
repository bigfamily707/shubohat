import React, { useMemo, useState } from 'react';
import { ArrowLeft, BookOpen, Compass } from 'lucide-react';
import { COMPARATIVE_TOPICS, ISLAM_CORE_DISTINCTIONS } from '../data/comparativeAndScience';
import { GENERATED_IMAGES } from '../data/knowledgeBase';
import { usePlatform } from '../context/PlatformContext';

type TraditionColumnKey = 'islam' | 'christianity' | 'judaism' | 'eastern' | 'secular';

const TRADITION_COLUMN_LABELS: Record<TraditionColumnKey, string> = {
  islam: 'التصور الإسلامي',
  christianity: 'التصور المسيحي الكنسي',
  judaism: 'التصور اليهودي',
  eastern: 'الأديان الشرقية',
  secular: 'الإلحاد / اللادينية',
};

export const ComparativeReligionView: React.FC = () => {
  const { navigate } = usePlatform();
  const [selectedTopicId, setSelectedTopicId] = useState(COMPARATIVE_TOPICS[0].id);

  const active = COMPARATIVE_TOPICS.find((t) => t.id === selectedTopicId) || COMPARATIVE_TOPICS[0];

  const activeColumns = useMemo<TraditionColumnKey[]>(() => {
    const candidates: TraditionColumnKey[] = ['islam', 'christianity', 'judaism', 'eastern', 'secular'];
    return candidates.filter((key) =>
      key === 'islam' ? true : active.traditions.some((row) => Boolean(row[key])),
    );
  }, [active]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <header className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch border-b border-[#101D2A]/12 dark:border-[#F6F2E9]/12 pb-10">
        <div className="lg:col-span-7 flex flex-col justify-center space-y-4">
          <p className="text-xs font-medium text-[#277A65] dark:text-[#C3A46A]">
            مركز مقارنة الأديان والدراسات النصية
          </p>
          <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[#101D2A] dark:text-[#F6F2E9]">
            دراسة مقارنة تبرز الفرق الجوهري بين الإسلام وغيره
          </h1>
          <p className="text-sm sm:text-base text-[#101D2A]/78 dark:text-[#F6F2E9]/78 leading-relaxed">
            يعرض هذا المركز الفروق العقدية والنصية والأخلاقية بين الإسلام وسائر التقاليد الدينية والفلسفية — المسيحية واليهودية والأديان الشرقية والإلحاد واللادينية — بإنصاف منهجي وفق مصادرها المعتمدة دون تبسيط أو اقتباس مبتور.
          </p>
          <div className="pt-2 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => navigate('article', { articleId: 'jesus-and-revelation-comparative' })}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold bg-[#101D2A] text-[#F6F2E9] dark:bg-[#C3A46A] dark:text-[#101D2A] rounded-md"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>اقرأ الدراسة المفصلة حول المسيح والوحي</span>
            </button>
            <a
              href="#core-distinctions"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold border border-[#101D2A]/20 dark:border-[#F6F2E9]/20 text-[#101D2A] dark:text-[#F6F2E9] rounded-md hover:border-[#C3A46A] transition-colors"
            >
              <Compass className="w-3.5 h-3.5 text-[#277A65] dark:text-[#C3A46A]" />
              <span>الركائز الست للفرق الجوهري</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="h-64 lg:h-full rounded-lg overflow-hidden border border-[#101D2A]/12 dark:border-[#F6F2E9]/12">
            <img
              src={GENERATED_IMAGES.comparativeManuscripts}
              alt="مخطوطات تاريخية في دراسة مقارنة الأديان"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </header>

      {/* Topic Selector Tabs */}
      <div className="space-y-3">
        <p className="text-xs font-semibold text-[#89939C]">اختر محور المقارنة:</p>
        <div className="flex flex-wrap gap-2">
          {COMPARATIVE_TOPICS.map((topic) => (
            <button
              key={topic.id}
              type="button"
              onClick={() => setSelectedTopicId(topic.id)}
              className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                selectedTopicId === topic.id
                  ? 'bg-[#277A65] text-white'
                  : 'border border-[#101D2A]/15 dark:border-[#F6F2E9]/15 text-[#101D2A]/80 dark:text-[#F6F2E9]/80 hover:border-[#C3A46A]'
              }`}
            >
              {topic.title}
            </button>
          ))}
        </div>
      </div>

      {/* Active Comparative Matrix */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#101D2A] dark:text-[#F6F2E9]">
              {active.title}
            </h2>
            <p className="text-sm text-[#101D2A]/72 dark:text-[#F6F2E9]/72">{active.subtitle}</p>
          </div>
          {active.relatedArticleId && (
            <button
              type="button"
              onClick={() => navigate('article', { articleId: active.relatedArticleId })}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#277A65] dark:text-[#C3A46A] hover:underline whitespace-nowrap"
            >
              <span>اقرأ الدراسة الكاملة لهذا المحور</span>
              <ArrowLeft className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-7 p-5 rounded-lg border border-[#101D2A]/12 dark:border-[#F6F2E9]/12 bg-[#EFE9DC]/60 dark:bg-[#17212B] space-y-1.5">
            <p className="text-xs font-semibold text-[#277A65] dark:text-[#C3A46A]">السياق التاريخي واللاهوتي</p>
            <p className="text-sm text-[#101D2A]/85 dark:text-[#F6F2E9]/85 leading-relaxed">
              {active.historicalContext}
            </p>
          </div>

          {active.coreDistinction && (
            <div className="lg:col-span-5 p-5 rounded-lg border-s-4 border-[#277A65] dark:border-[#C3A46A] bg-[#277A65]/[0.06] dark:bg-[#C3A46A]/[0.08] space-y-1.5">
              <p className="text-xs font-semibold text-[#277A65] dark:text-[#C3A46A]">
                خلاصة الفرق الجوهري للإسلام
              </p>
              <p className="text-sm text-[#101D2A]/90 dark:text-[#F6F2E9]/90 leading-relaxed font-medium">
                {active.coreDistinction}
              </p>
            </div>
          )}
        </div>

        {/* Comparison Table */}
        <div className="overflow-x-auto rounded-lg border border-[#101D2A]/12 dark:border-[#F6F2E9]/12 bg-white/80 dark:bg-[#17212B]">
          <table className="w-full text-start border-collapse">
            <thead>
              <tr className="border-b border-[#101D2A]/12 dark:border-[#F6F2E9]/12 text-xs font-semibold text-[#89939C]">
                <th className="p-4 text-start min-w-[155px]">محور المقارنة</th>
                {activeColumns.map((colKey) => (
                  <th
                    key={colKey}
                    className={`p-4 text-start min-w-[210px] ${
                      colKey === 'islam'
                        ? 'text-[#277A65] dark:text-[#C3A46A] bg-[#277A65]/[0.04] dark:bg-[#C3A46A]/[0.06]'
                        : ''
                    }`}
                  >
                    {TRADITION_COLUMN_LABELS[colKey]}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#101D2A]/10 dark:divide-[#F6F2E9]/10 text-sm">
              {active.traditions.map((row, idx) => (
                <React.Fragment key={idx}>
                  <tr className="align-top">
                    <td className="p-4 font-bold text-[#101D2A] dark:text-[#F6F2E9]">{row.aspect}</td>
                    {activeColumns.map((colKey) => (
                      <td
                        key={colKey}
                        className={`p-4 leading-relaxed ${
                          colKey === 'islam'
                            ? 'text-[#101D2A] dark:text-[#F6F2E9] bg-[#277A65]/[0.03] dark:bg-[#C3A46A]/[0.04] font-medium'
                            : 'text-[#101D2A]/82 dark:text-[#F6F2E9]/82'
                        }`}
                      >
                        {row[colKey] || '—'}
                      </td>
                    ))}
                  </tr>
                  <tr className="bg-[#F6F2E9]/60 dark:bg-[#101D2A]/50 text-xs text-[#89939C]">
                    <td colSpan={activeColumns.length + 1} className="px-4 py-2.5">
                      <span className="font-semibold text-[#277A65] dark:text-[#C3A46A] me-2">المراجع النصية:</span>
                      {row.references}
                    </td>
                  </tr>
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-xs text-[#89939C] leading-relaxed">
          <strong>تنويه منهجي:</strong> {active.methodologicalNote}
        </p>
      </section>

      {/* Six Pillars Highlighting What Fundamentally Distinguishes Islam */}
      <section
        id="core-distinctions"
        className="pt-10 border-t border-[#101D2A]/12 dark:border-[#F6F2E9]/12 space-y-6"
      >
        <div className="space-y-2 max-w-3xl">
          <p className="text-xs font-medium text-[#277A65] dark:text-[#C3A46A]">
            خلاصة المقارنة الكبرى
          </p>
          <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#101D2A] dark:text-[#F6F2E9]">
            الركائز الست للفرق الجوهري بين الإسلام وغيره
          </h2>
          <p className="text-sm text-[#101D2A]/75 dark:text-[#F6F2E9]/75 leading-relaxed">
            خلف التشابهات الأخلاقية المشتركة مع الفطرة الإنسانية، ينفرد الإسلام بستّ ركائز عقدية ونصية وحضارية تميّزه تمييزاً جذرياً عن سائر الأديان والفلسفات المادية.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {ISLAM_CORE_DISTINCTIONS.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between p-6 rounded-lg border border-[#101D2A]/12 dark:border-[#F6F2E9]/12 bg-white/75 dark:bg-[#17212B] space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-editorial text-2xl font-bold text-[#C3A46A]">
                    {item.numeral}
                  </span>
                  {item.verseRef && (
                    <span className="text-[11px] font-medium text-[#89939C]">
                      {item.verseRef}
                    </span>
                  )}
                </div>
                <h3 className="font-editorial text-lg font-bold text-[#101D2A] dark:text-[#F6F2E9] leading-snug">
                  {item.title}
                </h3>
                <p className="text-sm text-[#101D2A]/88 dark:text-[#F6F2E9]/88 leading-relaxed">
                  {item.islamPosition}
                </p>
                <p className="text-xs text-[#101D2A]/68 dark:text-[#F6F2E9]/68 leading-relaxed border-t border-[#101D2A]/10 dark:border-[#F6F2E9]/10 pt-3">
                  {item.contrastSummary}
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('article', { articleId: item.articleId })}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#277A65] dark:text-[#C3A46A] hover:underline self-start"
              >
                <span>ادرس الأدلة بالتفصيل</span>
                <ArrowLeft className="w-3.5 h-3.5" />
              </button>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
