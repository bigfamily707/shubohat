import React, { useState } from 'react';
import { BookOpen } from 'lucide-react';
import { COMPARATIVE_TOPICS } from '../data/comparativeAndScience';
import { GENERATED_IMAGES } from '../data/knowledgeBase';
import { usePlatform } from '../context/PlatformContext';

export const ComparativeReligionView: React.FC = () => {
  const { navigate } = usePlatform();
  const [selectedTopicId, setSelectedTopicId] = useState(COMPARATIVE_TOPICS[0].id);

  const active = COMPARATIVE_TOPICS.find((t) => t.id === selectedTopicId) || COMPARATIVE_TOPICS[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <header className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch border-b border-[#101D2A]/12 dark:border-[#F6F2E9]/12 pb-10">
        <div className="lg:col-span-7 flex flex-col justify-center space-y-4">
          <p className="text-xs font-medium text-[#277A65] dark:text-[#C3A46A]">
            مركز مقارنة الأديان والدراسات النصية
          </p>
          <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[#101D2A] dark:text-[#F6F2E9]">
            دراسة مقارنة للألوهية والوحي والنبوة وتاريخ النصوص
          </h1>
          <p className="text-sm sm:text-base text-[#101D2A]/78 dark:text-[#F6F2E9]/78 leading-relaxed">
            يعرض هذا المركز المواقف الدينية في الإسلام والمسيحية واليهودية بإنصاف منهجي وفق مصادرها المعتمدة، مع اجتناب الاقتباس المبتور أو التعميم الجدلي.
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => navigate('article', { articleId: 'jesus-and-revelation-comparative' })}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold bg-[#101D2A] text-[#F6F2E9] dark:bg-[#C3A46A] dark:text-[#101D2A] rounded-md"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>اقرأ الدراسة المفصلة حول المسيح والوحي</span>
            </button>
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

      {/* Active Comparative Matrix */}
      <section className="space-y-6">
        <div className="space-y-2">
          <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#101D2A] dark:text-[#F6F2E9]">
            {active.title}
          </h2>
          <p className="text-sm text-[#101D2A]/72 dark:text-[#F6F2E9]/72">{active.subtitle}</p>
        </div>

        <div className="p-5 rounded-lg border border-[#101D2A]/12 dark:border-[#F6F2E9]/12 bg-[#EFE9DC]/60 dark:bg-[#17212B] space-y-1.5">
          <p className="text-xs font-semibold text-[#277A65] dark:text-[#C3A46A]">السياق التاريخي واللاهوتي</p>
          <p className="text-sm text-[#101D2A]/85 dark:text-[#F6F2E9]/85 leading-relaxed">
            {active.historicalContext}
          </p>
        </div>

        {/* Comparison Table */}
        <div className="overflow-x-auto rounded-lg border border-[#101D2A]/12 dark:border-[#F6F2E9]/12 bg-white/80 dark:bg-[#17212B]">
          <table className="w-full text-start border-collapse">
            <thead>
              <tr className="border-b border-[#101D2A]/12 dark:border-[#F6F2E9]/12 text-xs font-semibold text-[#89939C]">
                <th className="p-4 text-start min-w-[160px]">محور المقارنة</th>
                <th className="p-4 text-start min-w-[220px]">التصور الإسلامي</th>
                <th className="p-4 text-start min-w-[220px]">التصور المسيحي الكنسي</th>
                <th className="p-4 text-start min-w-[220px]">التصور اليهودي</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#101D2A]/10 dark:divide-[#F6F2E9]/10 text-sm">
              {active.traditions.map((row, idx) => (
                <React.Fragment key={idx}>
                  <tr className="align-top">
                    <td className="p-4 font-bold text-[#101D2A] dark:text-[#F6F2E9]">{row.aspect}</td>
                    <td className="p-4 text-[#101D2A]/85 dark:text-[#F6F2E9]/85 leading-relaxed">{row.islam}</td>
                    <td className="p-4 text-[#101D2A]/85 dark:text-[#F6F2E9]/85 leading-relaxed">
                      {row.christianity || '—'}
                    </td>
                    <td className="p-4 text-[#101D2A]/85 dark:text-[#F6F2E9]/85 leading-relaxed">
                      {row.judaism || '—'}
                    </td>
                  </tr>
                  <tr className="bg-[#F6F2E9]/60 dark:bg-[#101D2A]/50 text-xs text-[#89939C]">
                    <td colSpan={4} className="px-4 py-2.5">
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
    </div>
  );
};
