import React, { useMemo, useState } from 'react';
import { ChevronDown, ChevronLeft, ChevronRight, GitBranch, Network, Scale } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import { EPISTEMIC_LABELS } from '../i18n/translations';
import type { ArgumentNode, KnowledgeGraphNode } from '../types/shubuhat';

const ROLE_LABELS: Record<ArgumentNode['role'], string> = {
  claim: 'الدعوى الأصلية',
  assumption: 'الافتراضات الضمنية',
  version: 'صيغة الاستدلال',
  response: 'المعالجة والرد المنهجي',
  evaluation: 'التقييم النقدي',
  source: 'التوثيق والمصدر',
};

const NODE_TYPE_COLORS: Record<KnowledgeGraphNode['type'], { bg: string; label: string }> = {
  doubt: { bg: '#9A3412', label: 'الإشكال / الشبهة' },
  argument: { bg: '#C3A46A', label: 'الحجة الفلسفية' },
  response: { bg: '#277A65', label: 'الجواب والتفكيك' },
  scholar: { bg: '#3B6E8C', label: 'عالم / فيلسوف' },
  source: { bg: '#64748B', label: 'مصدر مرجعي' },
};

export const ArgumentExplorerView: React.FC = () => {
  const { activeArticleId, articles, language, navigate } = usePlatform();
  const articlesWithTrees = useMemo(() => articles.filter((a) => a.argumentTree), [articles]);
  const [selectedId, setSelectedId] = useState<string>(
    articlesWithTrees.some((a) => a.id === activeArticleId)
      ? activeArticleId
      : articlesWithTrees[0]?.id || 'problem-of-evil'
  );
  const [activeTab, setActiveTab] = useState<'tree' | 'graph' | 'scale'>('tree');
  const [expandedNodes, setExpandedNodes] = useState<Record<string, boolean>>({
    'pe-root': true,
    'pe-logical': true,
    'pe-evidential': true,
    'rc-root': true,
    'rc-v2': true,
    'qs-root': true,
  });
  const [selectedNode, setSelectedNode] = useState<ArgumentNode | null>(null);
  const [selectedGraphNode, setSelectedGraphNode] = useState<KnowledgeGraphNode | null>(null);

  const article = useMemo(
    () => articles.find((a) => a.id === selectedId) || articlesWithTrees[0] || articles[0],
    [articles, articlesWithTrees, selectedId]
  );

  const activeTree = article.argumentTree;
  const activeInspector = selectedNode || activeTree || null;

  const fallbackGraph = useMemo(() => {
    if (article.knowledgeGraph) return article.knowledgeGraph;
    return {
      nodes: [
        { id: 'g1', label: article.title.slice(0, 26), type: 'doubt' as const, summary: article.summary, x: 50, y: 18 },
        { id: 'g2', label: 'أقوى صياغة للاعتراض', type: 'argument' as const, summary: article.sections.strongestObjection.slice(0, 180), x: 22, y: 50 },
        { id: 'g3', label: 'التحليل العقلي والنقلي', type: 'response' as const, summary: article.sections.logicalAnalysis.slice(0, 180), x: 78, y: 50 },
        { id: 'g4', label: article.references[0]?.author || 'المصدر الأولي', type: 'scholar' as const, summary: article.references[0]?.title || 'مرجع موثق', x: 50, y: 82 },
      ],
      edges: [
        { from: 'g1', to: 'g2', relation: 'يُصاغ في' },
        { from: 'g1', to: 'g3', relation: 'يُعالج عبر' },
        { from: 'g3', to: 'g4', relation: 'يستند إلى' },
      ],
    };
  }, [article]);

  const activeScaleItems = useMemo(() => {
    if (article.evidenceScale && article.evidenceScale.length > 0) return article.evidenceScale;
    return [
      {
        id: 'default-scale-1',
        claim: article.title,
        supportingEvidence: [article.sections.quranHadithEvidence.slice(0, 180)],
        counterArguments: [article.sections.strongestObjection.slice(0, 180)],
        sourceQuality: 'موثق مع تعدد القراءات' as const,
        certaintyDegree: 'راجح عقلاً ونقلاً' as const,
        epistemicNote: article.sections.conclusion.slice(0, 200),
      },
    ];
  }, [article]);

  const toggleNode = (id: string) => {
    setExpandedNodes((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const renderTree = (node: ArgumentNode, depth = 0) => {
    const hasChildren = Boolean(node.children && node.children.length > 0);
    const isExpanded = expandedNodes[node.id] ?? depth === 0;
    const isSelected = activeInspector?.id === node.id;
    const ExpandChevron = language === 'ar' ? ChevronLeft : ChevronRight;

    return (
      <div key={node.id} className="space-y-2">
        <div
          className={`p-4 rounded-lg border transition-colors ${
            isSelected
              ? 'border-[#277A65] dark:border-[#C3A46A] bg-[#277A65]/8 dark:bg-[#C3A46A]/10'
              : 'border-[#101D2A]/12 dark:border-[#F6F2E9]/12 bg-white/75 dark:bg-[#17212B]'
          }`}
        >
          <div className="flex items-start justify-between gap-3">
            <button
              type="button"
              onClick={() => setSelectedNode(node)}
              className="text-start flex-1 space-y-1"
            >
              <div className="flex flex-wrap items-center gap-2 text-[11px] text-[#89939C]">
                <span className="font-semibold text-[#277A65] dark:text-[#C3A46A]">
                  {ROLE_LABELS[node.role]}
                </span>
                <span aria-hidden="true">·</span>
                <span>{EPISTEMIC_LABELS[node.epistemicTag].ar}</span>
              </div>
              <p className="font-editorial text-base sm:text-lg font-bold text-[#101D2A] dark:text-[#F6F2E9]">
                {node.label}
              </p>
              <p className="text-xs text-[#101D2A]/72 dark:text-[#F6F2E9]/72 leading-relaxed">
                {node.summary}
              </p>
            </button>

            {hasChildren && (
              <button
                type="button"
                onClick={() => toggleNode(node.id)}
                className="p-1.5 rounded-md border border-[#101D2A]/12 dark:border-[#F6F2E9]/12 text-[#89939C] hover:text-[#101D2A] dark:hover:text-[#F6F2E9]"
                aria-label={isExpanded ? 'طي الفرع' : 'توسيع الفرع'}
              >
                {isExpanded ? <ChevronDown className="w-4 h-4" /> : <ExpandChevron className="w-4 h-4" />}
              </button>
            )}
          </div>
        </div>

        {hasChildren && isExpanded && (
          <div className="ms-5 sm:ms-8 ps-4 border-s border-[#101D2A]/12 dark:border-[#F6F2E9]/12 space-y-2.5">
            {node.children!.map((child) => renderTree(child, depth + 1))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <header className="border-b border-[#101D2A]/12 dark:border-[#F6F2E9]/12 pb-6 space-y-4">
        <p className="text-xs font-medium text-[#277A65] dark:text-[#C3A46A]">
          مستكشف الحجج · خريطة الشبهة · ميزان الدليل
        </p>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2">
            <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[#101D2A] dark:text-[#F6F2E9]">
              مستكشف الحجج الفلسفية وميزان الدليل
            </h1>
            <p className="text-sm text-[#101D2A]/75 dark:text-[#F6F2E9]/75 max-w-2xl leading-relaxed">
              تفكيك تفاعلي للشبهة عبر شجرة المقدمات والنتائج، وخريطة العلاقات المعرفية، وميزان جودة الأدلة دون اختزال القضايا الفلسفية في إجابات سطحية.
            </p>
          </div>

          <div className="w-full lg:w-80 space-y-1.5">
            <label htmlFor="explorer-article-select" className="text-xs font-medium text-[#89939C] block">
              اختر القضية قيد الفحص:
            </label>
            <select
              id="explorer-article-select"
              value={article.id}
              onChange={(e) => {
                setSelectedId(e.target.value);
                setSelectedNode(null);
                setSelectedGraphNode(null);
              }}
              className="w-full px-3.5 py-2.5 text-sm rounded-md border border-[#101D2A]/15 dark:border-[#F6F2E9]/15 bg-white dark:bg-[#17212B] text-[#101D2A] dark:text-[#F6F2E9]"
            >
              {articles.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.title}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Mode Segmented Tabs */}
        <div className="flex flex-wrap items-center gap-2 pt-2">
          <button
            type="button"
            onClick={() => setActiveTab('tree')}
            className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
              activeTab === 'tree'
                ? 'bg-[#101D2A] text-[#F6F2E9] dark:bg-[#C3A46A] dark:text-[#101D2A]'
                : 'border border-[#101D2A]/15 dark:border-[#F6F2E9]/15 text-[#101D2A]/80 dark:text-[#F6F2E9]/80'
            }`}
          >
            <GitBranch className="w-3.5 h-3.5" />
            <span>شجرة تفكيك الحجة</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('graph')}
            className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
              activeTab === 'graph'
                ? 'bg-[#101D2A] text-[#F6F2E9] dark:bg-[#C3A46A] dark:text-[#101D2A]'
                : 'border border-[#101D2A]/15 dark:border-[#F6F2E9]/15 text-[#101D2A]/80 dark:text-[#F6F2E9]/80'
            }`}
          >
            <Network className="w-3.5 h-3.5" />
            <span>خريطة الشبهة التفاعلية</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('scale')}
            className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
              activeTab === 'scale'
                ? 'bg-[#101D2A] text-[#F6F2E9] dark:bg-[#C3A46A] dark:text-[#101D2A]'
                : 'border border-[#101D2A]/15 dark:border-[#F6F2E9]/15 text-[#101D2A]/80 dark:text-[#F6F2E9]/80'
            }`}
          >
            <Scale className="w-3.5 h-3.5" />
            <span>ميزان الدليل</span>
          </button>
        </div>
      </header>

      {/* TAB 1: ARGUMENT TREE */}
      {activeTab === 'tree' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-4">
            {activeTree ? (
              renderTree(activeTree)
            ) : (
              <div className="p-8 rounded-lg border border-[#101D2A]/12 dark:border-[#F6F2E9]/12 bg-white/75 dark:bg-[#17212B] space-y-4">
                <h3 className="font-editorial text-xl font-bold text-[#101D2A] dark:text-[#F6F2E9]">
                  بنية الحجة المختصرة
                </h3>
                <p className="text-sm text-[#101D2A]/78 dark:text-[#F6F2E9]/78 leading-relaxed">
                  <strong>أقوى صياغة للاعتراض:</strong> {article.sections.strongestObjection}
                </p>
                <p className="text-sm text-[#101D2A]/78 dark:text-[#F6F2E9]/78 leading-relaxed">
                  <strong>التحليل العقلي والمنطقي:</strong> {article.sections.logicalAnalysis}
                </p>
              </div>
            )}
          </div>

          <aside className="lg:col-span-5 sticky top-24">
            <div className="p-6 rounded-lg border border-[#101D2A]/12 dark:border-[#F6F2E9]/12 bg-white/80 dark:bg-[#17212B] space-y-5">
              {activeInspector ? (
                <>
                  <div className="space-y-1">
                    <p className="text-xs font-semibold text-[#277A65] dark:text-[#C3A46A]">
                      {ROLE_LABELS[activeInspector.role]} · {EPISTEMIC_LABELS[activeInspector.epistemicTag].ar}
                    </p>
                    <h3 className="font-editorial text-2xl font-bold text-[#101D2A] dark:text-[#F6F2E9]">
                      {activeInspector.label}
                    </h3>
                  </div>
                  <p className="text-sm text-[#101D2A]/85 dark:text-[#F6F2E9]/85 leading-relaxed">
                    {activeInspector.details}
                  </p>
                  <div className="pt-4 border-t border-[#101D2A]/10 dark:border-[#F6F2E9]/10 text-xs text-[#89939C] space-y-2">
                    <p>التصنيف المعرفي: {EPISTEMIC_LABELS[activeInspector.epistemicTag].desc}</p>
                    <button
                      type="button"
                      onClick={() => navigate('article', { articleId: article.id })}
                      className="font-semibold text-[#277A65] dark:text-[#C3A46A] hover:underline"
                    >
                      اقرأ الدراسة الكاملة المكونة من ١٣ قسماً ←
                    </button>
                  </div>
                </>
              ) : (
                <div className="space-y-3">
                  <h3 className="font-editorial text-xl font-bold">{article.title}</h3>
                  <p className="text-sm text-[#101D2A]/75 dark:text-[#F6F2E9]/75 leading-relaxed">
                    {article.sections.conclusion}
                  </p>
                  <button
                    type="button"
                    onClick={() => navigate('article', { articleId: article.id })}
                    className="text-xs font-semibold text-[#277A65] dark:text-[#C3A46A]"
                  >
                    اقرأ الدراسة الكاملة
                  </button>
                </div>
              )}
            </div>
          </aside>
        </div>
      )}

      {/* TAB 2: KNOWLEDGE GRAPH (خريطة الشبهة) */}
      {activeTab === 'graph' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-8 rounded-lg border border-[#101D2A]/12 dark:border-[#F6F2E9]/12 bg-[#101D2A] text-[#F6F2E9] p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#F6F2E9]/12 pb-3">
              <h2 className="font-editorial text-xl font-bold">خريطة العلاقات المعرفية والمصادر</h2>
              <div className="flex flex-wrap items-center gap-3 text-[11px] text-[#F6F2E9]/75">
                {Object.entries(NODE_TYPE_COLORS).map(([k, v]) => (
                  <span key={k} className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-sm inline-block" style={{ backgroundColor: v.bg }} />
                    <span>{v.label}</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="relative w-full aspect-[16/10] rounded-md bg-[#0C1620] border border-[#F6F2E9]/10 overflow-hidden">
              <svg viewBox="0 0 100 100" className="w-full h-full">
                {fallbackGraph.edges.map((edge, idx) => {
                  const fromNode = fallbackGraph.nodes.find((n) => n.id === edge.from);
                  const toNode = fallbackGraph.nodes.find((n) => n.id === edge.to);
                  if (!fromNode || !toNode) return null;
                  const midX = (fromNode.x + toNode.x) / 2;
                  const midY = (fromNode.y + toNode.y) / 2;
                  return (
                    <g key={idx}>
                      <line
                        x1={fromNode.x}
                        y1={fromNode.y}
                        x2={toNode.x}
                        y2={toNode.y}
                        stroke="#C3A46A"
                        strokeOpacity="0.45"
                        strokeWidth="0.45"
                      />
                      <text
                        x={midX}
                        y={midY - 1.2}
                        textAnchor="middle"
                        fill="#89939C"
                        fontSize="2.3"
                      >
                        {edge.relation}
                      </text>
                    </g>
                  );
                })}
              </svg>

              {fallbackGraph.nodes.map((node) => {
                const isActive = (selectedGraphNode?.id || fallbackGraph.nodes[0]?.id) === node.id;
                const cfg = NODE_TYPE_COLORS[node.type];
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setSelectedGraphNode(node)}
                    style={{
                      left: `${node.x}%`,
                      top: `${node.y}%`,
                      transform: 'translate(-50%, -50%)',
                    }}
                    className={`absolute px-3 py-2 rounded-md text-xs font-semibold transition-transform border ${
                      isActive
                        ? 'scale-105 border-[#F6F2E9] shadow-lg'
                        : 'border-[#F6F2E9]/25 hover:scale-105'
                    }`}
                  >
                    <span
                      className="block rounded px-2 py-0.5 text-[11px] text-white"
                      style={{ backgroundColor: cfg.bg }}
                    >
                      {node.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-4 rounded-lg border border-[#101D2A]/12 dark:border-[#F6F2E9]/12 bg-white/80 dark:bg-[#17212B] p-6 flex flex-col justify-between gap-6">
            {(() => {
              const active = selectedGraphNode || fallbackGraph.nodes[0];
              if (!active) return null;
              return (
                <div className="space-y-4">
                  <p className="text-xs font-semibold text-[#277A65] dark:text-[#C3A46A]">
                    {NODE_TYPE_COLORS[active.type].label}
                  </p>
                  <h3 className="font-editorial text-2xl font-bold text-[#101D2A] dark:text-[#F6F2E9]">
                    {active.label}
                  </h3>
                  <p className="text-sm text-[#101D2A]/80 dark:text-[#F6F2E9]/80 leading-relaxed">
                    {active.summary}
                  </p>
                </div>
              );
            })()}

            <div className="pt-4 border-t border-[#101D2A]/10 dark:border-[#F6F2E9]/10 space-y-2">
              <p className="text-xs text-[#89939C]">انقر على أي عقدة في الخريطة لعرض تفاصيل الحجة أو المصدر المرتبط بها.</p>
              <button
                type="button"
                onClick={() => navigate('article', { articleId: article.id })}
                className="text-xs font-semibold text-[#277A65] dark:text-[#C3A46A]"
              >
                الانتقال إلى النص التحقيقي الكامل
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: EVIDENCE SCALE (ميزان الدليل) */}
      {activeTab === 'scale' && (
        <div className="space-y-6">
          {activeScaleItems.map((item) => (
            <div
              key={item.id}
              className="rounded-lg border border-[#101D2A]/12 dark:border-[#F6F2E9]/12 bg-white/80 dark:bg-[#17212B] p-6 sm:p-8 space-y-6"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#101D2A]/10 dark:border-[#F6F2E9]/10 pb-4">
                <div className="space-y-1">
                  <p className="text-xs text-[#89939C]">الدعوى قيد الوزن المنهجي</p>
                  <h3 className="font-editorial text-xl sm:text-2xl font-bold text-[#101D2A] dark:text-[#F6F2E9]">
                    {item.claim}
                  </h3>
                </div>
                <div className="flex flex-wrap items-center gap-3 text-xs">
                  <span className="font-semibold text-[#277A65] dark:text-[#C3A46A]">
                    جودة التوثيق: {item.sourceQuality}
                  </span>
                  <span aria-hidden="true" className="text-[#89939C]">·</span>
                  <span className="font-semibold text-[#101D2A] dark:text-[#F6F2E9]">
                    درجة اليقين: {item.certaintyDegree}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2.5">
                  <h4 className="text-xs font-bold text-[#277A65] dark:text-[#C3A46A]">
                    كفة الأدلة والشواهد الداعمة
                  </h4>
                  <ul className="space-y-2 text-sm text-[#101D2A]/82 dark:text-[#F6F2E9]/82">
                    {item.supportingEvidence.map((ev, i) => (
                      <li key={i} className="p-3 rounded bg-[#EFE9DC]/60 dark:bg-[#101D2A]/70 leading-relaxed">
                        {ev}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2.5">
                  <h4 className="text-xs font-bold text-[#9A3412] dark:text-[#E5A98D]">
                    كفة الاعتراضات والتحديات المقابلة
                  </h4>
                  <ul className="space-y-2 text-sm text-[#101D2A]/82 dark:text-[#F6F2E9]/82">
                    {item.counterArguments.map((ca, i) => (
                      <li key={i} className="p-3 rounded bg-[#EFE9DC]/60 dark:bg-[#101D2A]/70 leading-relaxed">
                        {ca}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-[#101D2A]/75 dark:text-[#F6F2E9]/75 pt-4 border-t border-[#101D2A]/10 dark:border-[#F6F2E9]/10 leading-relaxed">
                <strong>الخلاصة الميزانية:</strong> {item.epistemicNote}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
