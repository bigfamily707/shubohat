import React, { useMemo, useState } from 'react';
import { ExternalLink, Library, Search } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import { GENERATED_IMAGES } from '../data/knowledgeBase';
import type { LibrarySource } from '../types/shubuhat';

const CATEGORIES: LibrarySource['category'][] = [
  'كتب إسلامية كلاسيكية',
  'أبحاث إسلامية معاصرة',
  'الفلسفة',
  'مقارنة الأديان',
  'أوراق أكاديمية',
  'وثائق تاريخية',
  'نصوص دينية أصلية',
  'معاجم وموسوعات',
  'مؤسسات بحثية',
];

export const LibrarySourcesView: React.FC = () => {
  const { sources, t } = usePlatform();
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [kindFilter, setKindFilter] = useState<'all' | 'primary' | 'secondary'>('all');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return sources.filter((s) => {
      if (selectedCategory !== 'all' && s.category !== selectedCategory) return false;
      if (kindFilter !== 'all' && s.sourceKind !== kindFilter) return false;
      if (!q) return true;
      return (
        s.title.toLowerCase().includes(q) ||
        s.author.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q)
      );
    });
  }, [sources, query, selectedCategory, kindFilter]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <header className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch border-b border-[#101D2A]/12 dark:border-[#F6F2E9]/12 pb-10">
        <div className="lg:col-span-7 flex flex-col justify-center space-y-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#277A65] dark:text-[#C3A46A]">
            <Library className="w-4 h-4" />
            <span>مركز المصادر والمكتبة الرقمية</span>
          </div>
          <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[#101D2A] dark:text-[#F6F2E9]">
            المكتبة المرجعية والمصادر الأصلية المحقّقة
          </h1>
          <p className="text-sm sm:text-base text-[#101D2A]/75 dark:text-[#F6F2E9]/75 leading-relaxed">
            فهرس علمي منظم يضم أمهات الكتب الإسلامية الكلاسيكية، والأبحاث الفلسفية المعاصرة، والوثائق التاريخية، مع الفصل الصريح بين المصادر الأولية والدراسات الثانوية.
          </p>
        </div>

        <div className="lg:col-span-5">
          <div className="h-60 lg:h-full rounded-lg overflow-hidden border border-[#101D2A]/12 dark:border-[#F6F2E9]/12">
            <img
              src={GENERATED_IMAGES.libraryStudy}
              alt="مكتبة شُبُهات المرجعية"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </header>

      {/* Search & Filters */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        <div className="md:col-span-5 relative">
          <Search className="w-4 h-4 text-[#89939C] absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ابحث باسم الكتاب أو المؤلف أو الموضوع..."
            className="w-full ps-10 pe-4 py-2.5 text-sm rounded-md border border-[#101D2A]/15 dark:border-[#F6F2E9]/15 bg-white/80 dark:bg-[#17212B]"
          />
        </div>

        <div className="md:col-span-4">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#101D2A]/15 dark:border-[#F6F2E9]/15 bg-white/80 dark:bg-[#17212B]"
          >
            <option value="all">كل التصنيفات التسعة</option>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-3 flex items-center gap-1.5">
          {(
            [
              { id: 'all', label: 'الكل' },
              { id: 'primary', label: 'مصادر أصلية' },
              { id: 'secondary', label: 'دراسات ثانوية' },
            ] as const
          ).map((k) => (
            <button
              key={k.id}
              type="button"
              onClick={() => setKindFilter(k.id)}
              className={`flex-1 py-2.5 px-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                kindFilter === k.id
                  ? 'bg-[#101D2A] text-[#F6F2E9] dark:bg-[#C3A46A] dark:text-[#101D2A]'
                  : 'border border-[#101D2A]/15 dark:border-[#F6F2E9]/15'
              }`}
            >
              {k.label}
            </button>
          ))}
        </div>
      </div>

      {/* Sources Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map((src) => (
          <article
            key={src.id}
            className="p-6 rounded-lg border border-[#101D2A]/12 dark:border-[#F6F2E9]/12 bg-white/80 dark:bg-[#17212B] flex flex-col justify-between gap-4"
          >
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#89939C]">
                <span className="font-semibold text-[#277A65] dark:text-[#C3A46A]">
                  {src.sourceKind === 'primary' ? t.common.primarySource : t.common.secondarySource}
                </span>
                <span aria-hidden="true">·</span>
                <span>{src.category}</span>
                <span aria-hidden="true">·</span>
                <span>{src.language}</span>
              </div>
              <h2 className="font-editorial text-xl font-bold text-[#101D2A] dark:text-[#F6F2E9]">
                {src.title}
              </h2>
              <p className="text-xs font-medium text-[#101D2A]/70 dark:text-[#F6F2E9]/70">
                المؤلف / الجهة: {src.author} · {src.publicationInfo}
              </p>
              <p className="text-sm text-[#101D2A]/80 dark:text-[#F6F2E9]/80 leading-relaxed">
                {src.description}
              </p>
            </div>

            {src.externalUrl && (
              <div className="pt-3 border-t border-[#101D2A]/8 dark:border-[#F6F2E9]/8">
                <a
                  href={src.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#277A65] dark:text-[#C3A46A] hover:underline"
                >
                  <span>الاطلاع على المصدر الرسمي</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            )}
          </article>
        ))}
      </div>
    </div>
  );
};
