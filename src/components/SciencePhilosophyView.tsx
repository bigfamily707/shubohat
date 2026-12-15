import React, { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { SCIENCE_PHILOSOPHY_MODULES } from '../data/comparativeAndScience';
import { usePlatform } from '../context/PlatformContext';

export const SciencePhilosophyView: React.FC = () => {
  const { language, navigate } = usePlatform();
  const [filter, setFilter] = useState<'all' | 'science' | 'philosophy'>('all');
  const isRtl = language === 'ar';
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const visibleModules = SCIENCE_PHILOSOPHY_MODULES.filter((m) =>
    filter === 'all' ? true : m.domain === filter
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <header className="border-b border-[#101D2A]/12 dark:border-[#F6F2E9]/12 pb-6 space-y-4">
        <p className="text-xs font-medium text-[#277A65] dark:text-[#C3A46A]">
          مركز العلم والفلسفة والإيمان
        </p>
        <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[#101D2A] dark:text-[#F6F2E9]">
          حدود التفسير العلمي وبراهين الكون والوعي والأخلاق
        </h1>
        <p className="text-sm sm:text-base text-[#101D2A]/75 dark:text-[#F6F2E9]/75 max-w-3xl leading-relaxed">
          يفصل هذا المركز بصرامة بين المعطيات التجريبية المختبرية وبين التفسيرات الفلسفية الميتافيزيقية لتلك المعطيات، ويتجنب توظيف الإعجاز العلمي المتكلف أو تقديم الفرضيات الخلافية كحقائق قطعية.
        </p>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <div className="flex items-center gap-2">
            {(
              [
                { id: 'all', label: 'جميع المحاور' },
                { id: 'science', label: 'الفيزياء والأحياء والمنهج العلمي' },
                { id: 'philosophy', label: 'الوعي والأخلاق وفلسفة العقل' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                  filter === tab.id
                    ? 'bg-[#101D2A] text-[#F6F2E9] dark:bg-[#C3A46A] dark:text-[#101D2A]'
                    : 'border border-[#101D2A]/15 dark:border-[#F6F2E9]/15 text-[#101D2A]/80 dark:text-[#F6F2E9]/80'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => navigate('article', { articleId: 'evolution-and-islamic-creation' })}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#277A65] dark:text-[#C3A46A]"
          >
            <span>دراسة التطور والخلق في الفكر الإسلامي</span>
            <ArrowIcon className="w-3.5 h-3.5" />
          </button>
        </div>
      </header>

      <div className="space-y-6">
        {visibleModules.map((mod, idx) => (
          <section
            key={mod.id}
            className="rounded-lg border border-[#101D2A]/12 dark:border-[#F6F2E9]/12 bg-white/80 dark:bg-[#17212B] p-6 sm:p-8 space-y-5"
          >
            <div className="space-y-1.5 border-b border-[#101D2A]/10 dark:border-[#F6F2E9]/10 pb-4">
              <div className="flex items-center gap-2 text-xs text-[#89939C]">
                <span className="tabular-nums">٠{idx + 1}.</span>
                <span>{mod.domain === 'science' ? 'العلوم الطبيعية والمنهج التجريبي' : 'فلسفة العقل والأخلاق'}</span>
              </div>
              <h2 className="font-editorial text-2xl font-bold text-[#101D2A] dark:text-[#F6F2E9]">
                {mod.title}
              </h2>
              <p className="text-sm text-[#101D2A]/75 dark:text-[#F6F2E9]/75">{mod.summary}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm leading-relaxed">
              <div className="space-y-2">
                <h3 className="text-xs font-bold text-[#277A65] dark:text-[#C3A46A]">
                  أولاً: المعطيات العلمية والرصدية
                </h3>
                <p className="text-[#101D2A]/85 dark:text-[#F6F2E9]/85">{mod.scientificFindings}</p>
              </div>
              <div className="space-y-2">
                <h3 className="text-xs font-bold text-[#277A65] dark:text-[#C3A46A]">
                  ثانياً: التفسيرات الفلسفية المتنافسة
                </h3>
                <p className="text-[#101D2A]/85 dark:text-[#F6F2E9]/85">{mod.philosophicalInterpretations}</p>
              </div>
              <div className="space-y-2">
                <h3 className="text-xs font-bold text-[#101D2A] dark:text-[#F6F2E9]">
                  ثالثاً: الإطار المعرفي الإسلامي
                </h3>
                <p className="text-[#101D2A]/85 dark:text-[#F6F2E9]/85">{mod.islamicFramework}</p>
              </div>
              <div className="space-y-2">
                <h3 className="text-xs font-bold text-[#89939C]">
                  رابعاً: المسائل المفتوحة للبحث
                </h3>
                <p className="text-[#101D2A]/75 dark:text-[#F6F2E9]/75">{mod.openQuestions}</p>
              </div>
            </div>

            <div className="pt-3 border-t border-[#101D2A]/8 dark:border-[#F6F2E9]/8 text-xs text-[#89939C]">
              <span className="font-semibold me-2">مراجع مقترحة:</span>
              {mod.references.join(' · ')}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};
