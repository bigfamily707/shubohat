import React, { useState } from 'react';
import { FileEdit, Inbox, LibraryBig, Plus, ShieldAlert } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import { TOPICS } from '../data/knowledgeBase';
import type { Article, LibrarySource, SubmittedQuestion, WorkflowStatus } from '../types/shubuhat';

const WORKFLOW_STATES: { id: WorkflowStatus; label: string }[] = [
  { id: 'draft', label: 'مسودة (Draft)' },
  { id: 'research_review', label: 'مراجعة علمية (Research Review)' },
  { id: 'editorial_review', label: 'تدقيق تحريري (Editorial Review)' },
  { id: 'approved', label: 'معتمد (Approved)' },
  { id: 'published', label: 'منشور (Published)' },
];

export const AdminDashboardView: React.FC = () => {
  const {
    user,
    isAdmin,
    articles,
    allAdminArticles,
    sources,
    adminQuestions,
    saveAdminArticle,
    updateQuestionAdmin,
    addLibrarySourceAdmin,
    loginWithGoogle,
  } = usePlatform();

  const [tab, setTab] = useState<'articles' | 'questions' | 'sources'>('articles');
  const [statusMsg, setStatusMsg] = useState('');

  // Article Editor State
  const [editingId, setEditingId] = useState('');
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [topicId, setTopicId] = useState(TOPICS[0].id);
  const [difficulty, setDifficulty] = useState<Article['difficulty']>('متوسط');
  const [readingTime, setReadingTime] = useState(10);
  const [workflowStatus, setWorkflowStatus] = useState<WorkflowStatus>('draft');
  const [summary, setSummary] = useState('');
  const [introduction, setIntroduction] = useState('');
  const [disputePoint, setDisputePoint] = useState('');
  const [strongestObjection, setStrongestObjection] = useState('');
  const [logicalAnalysis, setLogicalAnalysis] = useState('');
  const [quranHadithEvidence, setQuranHadithEvidence] = useState('');
  const [conclusion, setConclusion] = useState('');
  const [version, setVersion] = useState(1);

  // Question Moderation State
  const [selectedQ, setSelectedQ] = useState<SubmittedQuestion | null>(null);
  const [qStatus, setQStatus] = useState<SubmittedQuestion['status']>('answered');
  const [qVisibility, setQVisibility] = useState<'public' | 'private'>('public');
  const [qResponse, setQResponse] = useState('');

  // Source Creation State
  const [srcTitle, setSrcTitle] = useState('');
  const [srcAuthor, setSrcAuthor] = useState('');
  const [srcCategory, setSrcCategory] = useState<LibrarySource['category']>('أبحاث إسلامية معاصرة');
  const [srcKind, setSrcKind] = useState<'primary' | 'secondary'>('secondary');
  const [srcLang, setSrcLang] = useState('العربية');
  const [srcPub, setSrcPub] = useState('');
  const [srcDesc, setSrcDesc] = useState('');
  const [srcUrl, setSrcUrl] = useState('');

  if (!user) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center space-y-4">
        <h1 className="font-editorial text-3xl font-bold">بوابة التحرير والإدارة البحثية</h1>
        <p className="text-sm text-[#89939C]">يرجى تسجيل الدخول بحساب المشرف للوصول إلى لوحة إدارة المحتوى.</p>
        <button
          type="button"
          onClick={loginWithGoogle}
          className="px-6 py-2.5 text-sm font-semibold bg-[#101D2A] text-[#F6F2E9] dark:bg-[#C3A46A] dark:text-[#101D2A] rounded-md"
        >
          تسجيل الدخول عبر Google
        </button>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center space-y-4">
        <ShieldAlert className="w-10 h-10 text-[#C3A46A] mx-auto" />
        <h1 className="font-editorial text-2xl font-bold">صلاحيات التحرير مقيدة</h1>
        <p className="text-sm text-[#101D2A]/75 dark:text-[#F6F2E9]/75">
          حسابك الحالي مسجل بصفة قارئ/باحث. بوابة النشر والتعديل محصورة في هيئة التحرير المعتمدة.
        </p>
      </div>
    );
  }

  const combinedAdminArticles = [
    ...allAdminArticles,
    ...articles.filter((a) => !allAdminArticles.some((ad) => ad.id === a.id)),
  ];

  const loadArticleToEditor = (a: Article) => {
    setEditingId(a.id);
    setTitle(a.title);
    setSubtitle(a.subtitle);
    setTopicId(a.topicId);
    setDifficulty(a.difficulty);
    setReadingTime(a.readingTimeMinutes);
    setWorkflowStatus(a.status);
    setSummary(a.summary);
    setIntroduction(a.sections.introduction);
    setDisputePoint(a.sections.disputePoint);
    setStrongestObjection(a.sections.strongestObjection);
    setLogicalAnalysis(a.sections.logicalAnalysis);
    setQuranHadithEvidence(a.sections.quranHadithEvidence);
    setConclusion(a.sections.conclusion);
    setVersion(a.version + 1);
    setStatusMsg('');
  };

  const handleSaveArticle = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMsg('');
    const isNew = !editingId.trim();
    const id = editingId.trim() || `study-${Date.now()}`;
    const payload: Article = {
      id,
      slug: id,
      title,
      subtitle,
      topicId,
      difficulty,
      readingTimeMinutes: readingTime,
      status: workflowStatus,
      authorUid: user.uid,
      authorName: user.displayName || 'هيئة تحرير شُبُهات',
      summary,
      epistemicHighlights: [],
      sections: {
        introduction,
        disputePoint,
        strongestObjection,
        historicalBackground: '',
        assumptionsAnalysis: '',
        logicalAnalysis,
        quranHadithEvidence,
        scientificHistoricalEvidence: '',
        counterObjections: '',
        conclusion,
      },
      references: [],
      relatedArticleIds: [],
      version,
      updatedAtLabel: 'محدّث الآن',
    };
    await saveAdminArticle(payload, isNew);
    setStatusMsg('تم حفظ الدراسة وتحديث حالة سير العمل التحريري بنجاح.');
  };

  const handleModerateQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedQ) return;
    await updateQuestionAdmin(selectedQ.id, qStatus, qResponse, qVisibility);
    setStatusMsg('تم تحديث حالة السؤال والرد التحريري.');
    setSelectedQ(null);
  };

  const handleAddSource = async (e: React.FormEvent) => {
    e.preventDefault();
    await addLibrarySourceAdmin({
      title: srcTitle,
      author: srcAuthor,
      category: srcCategory,
      sourceKind: srcKind,
      language: srcLang,
      publicationInfo: srcPub,
      description: srcDesc,
      externalUrl: srcUrl || undefined,
    });
    setSrcTitle('');
    setSrcAuthor('');
    setSrcPub('');
    setSrcDesc('');
    setSrcUrl('');
    setStatusMsg('تمت إضافة المرجع الموثق إلى المكتبة الرقمية.');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <header className="border-b border-[#101D2A]/12 dark:border-[#F6F2E9]/12 pb-6 space-y-4">
        <p className="text-xs font-semibold text-[#277A65] dark:text-[#C3A46A]">
          لوحة الإدارة والتحرير العلمي · سير العمل الموثّق
        </p>
        <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[#101D2A] dark:text-[#F6F2E9]">
          بوابة التحرير وإدارة المحتوى المعرفي
        </h1>

        {/* Real Inventory Totals */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
          <div className="p-4 rounded-lg border border-[#101D2A]/10 dark:border-[#F6F2E9]/10 bg-white/75 dark:bg-[#17212B]">
            <p className="font-mono-tabular text-2xl font-bold">{combinedAdminArticles.length}</p>
            <p className="text-xs text-[#89939C]">إجمالي الدراسات</p>
          </div>
          <div className="p-4 rounded-lg border border-[#101D2A]/10 dark:border-[#F6F2E9]/10 bg-white/75 dark:bg-[#17212B]">
            <p className="font-mono-tabular text-2xl font-bold">{adminQuestions.length}</p>
            <p className="text-xs text-[#89939C]">الأسئلة الواردة</p>
          </div>
          <div className="p-4 rounded-lg border border-[#101D2A]/10 dark:border-[#F6F2E9]/10 bg-white/75 dark:bg-[#17212B]">
            <p className="font-mono-tabular text-2xl font-bold">
              {adminQuestions.filter((q) => q.status === 'pending_review').length}
            </p>
            <p className="text-xs text-[#89939C]">بانتظار المراجعة</p>
          </div>
          <div className="p-4 rounded-lg border border-[#101D2A]/10 dark:border-[#F6F2E9]/10 bg-white/75 dark:bg-[#17212B]">
            <p className="font-mono-tabular text-2xl font-bold">{sources.length}</p>
            <p className="text-xs text-[#89939C]">المصادر الموثقة</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 pt-2">
          <button
            type="button"
            onClick={() => setTab('articles')}
            className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-md ${
              tab === 'articles'
                ? 'bg-[#101D2A] text-[#F6F2E9] dark:bg-[#C3A46A] dark:text-[#101D2A]'
                : 'border border-[#101D2A]/15 dark:border-[#F6F2E9]/15'
            }`}
          >
            <FileEdit className="w-3.5 h-3.5" />
            <span>إدارة الدراسات وسير العمل</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('questions')}
            className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-md ${
              tab === 'questions'
                ? 'bg-[#101D2A] text-[#F6F2E9] dark:bg-[#C3A46A] dark:text-[#101D2A]'
                : 'border border-[#101D2A]/15 dark:border-[#F6F2E9]/15'
            }`}
          >
            <Inbox className="w-3.5 h-3.5" />
            <span>مراجعة الأسئلة الواردة</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('sources')}
            className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-md ${
              tab === 'sources'
                ? 'bg-[#101D2A] text-[#F6F2E9] dark:bg-[#C3A46A] dark:text-[#101D2A]'
                : 'border border-[#101D2A]/15 dark:border-[#F6F2E9]/15'
            }`}
          >
            <LibraryBig className="w-3.5 h-3.5" />
            <span>إضافة مصادر للمكتبة</span>
          </button>
        </div>
      </header>

      {statusMsg && (
        <div className="p-4 rounded-md bg-[#277A65]/12 text-[#277A65] dark:text-[#89D9C3] text-xs font-semibold">
          {statusMsg}
        </div>
      )}

      {/* TAB 1: ARTICLES WORKFLOW */}
      {tab === 'articles' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-editorial text-xl font-bold">قائمة الدراسات</h2>
              <button
                type="button"
                onClick={() => {
                  setEditingId('');
                  setTitle('');
                  setSubtitle('');
                  setSummary('');
                  setIntroduction('');
                  setDisputePoint('');
                  setStrongestObjection('');
                  setLogicalAnalysis('');
                  setQuranHadithEvidence('');
                  setConclusion('');
                  setWorkflowStatus('draft');
                  setVersion(1);
                }}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#277A65] dark:text-[#C3A46A]"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>دراسة جديدة</span>
              </button>
            </div>
            <div className="space-y-2">
              {combinedAdminArticles.map((a) => (
                <button
                  key={a.id}
                  type="button"
                  onClick={() => loadArticleToEditor(a)}
                  className="w-full text-start p-3.5 rounded-md border border-[#101D2A]/12 dark:border-[#F6F2E9]/12 bg-white/75 dark:bg-[#17212B] hover:border-[#C3A46A] space-y-1"
                >
                  <p className="text-[11px] text-[#89939C]">
                    {a.status} · الإصدار {a.version}
                  </p>
                  <p className="text-sm font-bold line-clamp-1">{a.title}</p>
                </button>
              ))}
            </div>
          </div>

          <form
            onSubmit={handleSaveArticle}
            className="lg:col-span-8 p-6 rounded-lg border border-[#101D2A]/12 dark:border-[#F6F2E9]/12 bg-white/85 dark:bg-[#17212B] space-y-4"
          >
            <h2 className="font-editorial text-xl font-bold">
              {editingId ? `تعديل الدراسة (الإصدار ${version})` : 'إنشاء دراسة بحثية جديدة'}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                required
                minLength={4}
                maxLength={240}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="عنوان الشبهة أو السؤال..."
                className="px-3.5 py-2.5 text-sm rounded-md border border-[#101D2A]/15 dark:border-[#F6F2E9]/15 bg-[#F6F2E9]/40 dark:bg-[#101D2A]"
              />
              <select
                value={workflowStatus}
                onChange={(e) => setWorkflowStatus(e.target.value as WorkflowStatus)}
                className="px-3.5 py-2.5 text-sm rounded-md border border-[#101D2A]/15 dark:border-[#F6F2E9]/15 bg-[#F6F2E9]/40 dark:bg-[#101D2A]"
              >
                {WORKFLOW_STATES.map((st) => (
                  <option key={st.id} value={st.id}>
                    {st.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <select
                value={topicId}
                onChange={(e) => setTopicId(e.target.value)}
                className="px-3.5 py-2 text-sm rounded-md border border-[#101D2A]/15 dark:border-[#F6F2E9]/15 bg-[#F6F2E9]/40 dark:bg-[#101D2A]"
              >
                {TOPICS.map((tp) => (
                  <option key={tp.id} value={tp.id}>
                    {tp.titleAr}
                  </option>
                ))}
              </select>
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value as Article['difficulty'])}
                className="px-3.5 py-2 text-sm rounded-md border border-[#101D2A]/15 dark:border-[#F6F2E9]/15 bg-[#F6F2E9]/40 dark:bg-[#101D2A]"
              >
                <option value="مبتدئ">مبتدئ</option>
                <option value="متوسط">متوسط</option>
                <option value="متقدم">متقدم</option>
              </select>
              <input
                type="number"
                min={1}
                max={120}
                value={readingTime}
                onChange={(e) => setReadingTime(Number(e.target.value))}
                placeholder="دقائق القراءة"
                className="px-3.5 py-2 text-sm rounded-md border border-[#101D2A]/15 dark:border-[#F6F2E9]/15 bg-[#F6F2E9]/40 dark:bg-[#101D2A]"
              />
            </div>

            <input
              type="text"
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
              placeholder="العنوان الفرعي التوضيحي..."
              className="w-full px-3.5 py-2 text-sm rounded-md border border-[#101D2A]/15 dark:border-[#F6F2E9]/15 bg-[#F6F2E9]/40 dark:bg-[#101D2A]"
            />
            <textarea
              rows={2}
              required
              minLength={10}
              maxLength={1500}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="ملخص محايد وموجز للدراسة..."
              className="w-full p-3 text-sm rounded-md border border-[#101D2A]/15 dark:border-[#F6F2E9]/15 bg-[#F6F2E9]/40 dark:bg-[#101D2A]"
            />
            <textarea
              rows={3}
              value={disputePoint}
              onChange={(e) => setDisputePoint(e.target.value)}
              placeholder="تحرير محل النزاع: ما الذي يدعيه الاعتراض تحديداً؟"
              className="w-full p-3 text-sm rounded-md border border-[#101D2A]/15 dark:border-[#F6F2E9]/15 bg-[#F6F2E9]/40 dark:bg-[#101D2A]"
            />
            <textarea
              rows={3}
              value={strongestObjection}
              onChange={(e) => setStrongestObjection(e.target.value)}
              placeholder="عرض أقوى صياغة ممكنة للاعتراض..."
              className="w-full p-3 text-sm rounded-md border border-[#101D2A]/15 dark:border-[#F6F2E9]/15 bg-[#F6F2E9]/40 dark:bg-[#101D2A]"
            />
            <textarea
              rows={4}
              value={logicalAnalysis}
              onChange={(e) => setLogicalAnalysis(e.target.value)}
              placeholder="التحليل العقلي والمنطقي وتفكيك الافتراضات..."
              className="w-full p-3 text-sm rounded-md border border-[#101D2A]/15 dark:border-[#F6F2E9]/15 bg-[#F6F2E9]/40 dark:bg-[#101D2A]"
            />
            <textarea
              rows={3}
              value={quranHadithEvidence}
              onChange={(e) => setQuranHadithEvidence(e.target.value)}
              placeholder="الأدلة القرآنية والحديثية الموثقة..."
              className="w-full p-3 text-sm rounded-md border border-[#101D2A]/15 dark:border-[#F6F2E9]/15 bg-[#F6F2E9]/40 dark:bg-[#101D2A]"
            />
            <textarea
              rows={3}
              value={conclusion}
              onChange={(e) => setConclusion(e.target.value)}
              placeholder="الخلاصة والنتيجة..."
              className="w-full p-3 text-sm rounded-md border border-[#101D2A]/15 dark:border-[#F6F2E9]/15 bg-[#F6F2E9]/40 dark:bg-[#101D2A]"
            />

            <button
              type="submit"
              className="px-6 py-2.5 text-sm font-semibold bg-[#277A65] text-white rounded-md hover:opacity-90"
            >
              حفظ وتحديث حالة الدراسة
            </button>
          </form>
        </div>
      )}

      {/* TAB 2: QUESTION MODERATION */}
      {tab === 'questions' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-3">
            <h2 className="font-editorial text-xl font-bold">الأسئلة الواردة للمراجعة</h2>
            {adminQuestions.length === 0 ? (
              <p className="text-sm text-[#89939C]">لا توجد أسئلة واردة في قاعدة البيانات بعد.</p>
            ) : (
              adminQuestions.map((q) => (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => {
                    setSelectedQ(q);
                    setQStatus(q.status);
                    setQVisibility(q.visibility);
                    setQResponse(q.editorialResponse || '');
                  }}
                  className="w-full text-start p-4 rounded-md border border-[#101D2A]/12 dark:border-[#F6F2E9]/12 bg-white/80 dark:bg-[#17212B] space-y-1"
                >
                  <p className="text-[11px] text-[#277A65] dark:text-[#C3A46A]">
                    {q.status} · {q.visibility}
                  </p>
                  <p className="text-sm font-bold">{q.title}</p>
                  <p className="text-xs text-[#89939C]">{q.authorLabel}</p>
                </button>
              ))
            )}
          </div>

          <div className="lg:col-span-7">
            {selectedQ ? (
              <form
                onSubmit={handleModerateQuestion}
                className="p-6 rounded-lg border border-[#101D2A]/12 dark:border-[#F6F2E9]/12 bg-white/85 dark:bg-[#17212B] space-y-4"
              >
                <h3 className="font-editorial text-xl font-bold">{selectedQ.title}</h3>
                <p className="text-sm text-[#101D2A]/75 dark:text-[#F6F2E9]/75 leading-relaxed">
                  {selectedQ.details}
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <select
                    value={qStatus}
                    onChange={(e) => setQStatus(e.target.value as SubmittedQuestion['status'])}
                    className="px-3 py-2 text-sm rounded-md border border-[#101D2A]/15 dark:border-[#F6F2E9]/15 bg-[#F6F2E9]/40 dark:bg-[#101D2A]"
                  >
                    <option value="pending_review">بانتظار المراجعة</option>
                    <option value="in_research">قيد البحث</option>
                    <option value="answered">تمت الإجابة</option>
                    <option value="archived">مؤرشف</option>
                  </select>
                  <select
                    value={qVisibility}
                    onChange={(e) => setQVisibility(e.target.value as 'public' | 'private')}
                    className="px-3 py-2 text-sm rounded-md border border-[#101D2A]/15 dark:border-[#F6F2E9]/15 bg-[#F6F2E9]/40 dark:bg-[#101D2A]"
                  >
                    <option value="public">نشر عام (إذا أُجيب)</option>
                    <option value="private">مراسلة خاصة فقط</option>
                  </select>
                </div>
                <textarea
                  rows={5}
                  value={qResponse}
                  onChange={(e) => setQResponse(e.target.value)}
                  placeholder="اكتب الرد التحريري الموثق..."
                  className="w-full p-3 text-sm rounded-md border border-[#101D2A]/15 dark:border-[#F6F2E9]/15 bg-[#F6F2E9]/40 dark:bg-[#101D2A]"
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 text-sm font-semibold bg-[#277A65] text-white rounded-md"
                >
                  اعتماد الرد وتحديث الحالة
                </button>
              </form>
            ) : (
              <div className="p-8 rounded-lg border border-[#101D2A]/10 dark:border-[#F6F2E9]/10 text-sm text-[#89939C]">
                اختر سؤالاً من القائمة الجانبية لمراجعته والرد عليه.
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 3: ADD LIBRARY SOURCE */}
      {tab === 'sources' && (
        <form
          onSubmit={handleAddSource}
          className="max-w-2xl p-6 rounded-lg border border-[#101D2A]/12 dark:border-[#F6F2E9]/12 bg-white/85 dark:bg-[#17212B] space-y-4"
        >
          <h2 className="font-editorial text-xl font-bold">إضافة مصدر جديد إلى المكتبة المرجعية</h2>
          <input
            type="text"
            required
            value={srcTitle}
            onChange={(e) => setSrcTitle(e.target.value)}
            placeholder="عنوان الكتاب أو الورقة البحثية..."
            className="w-full px-3.5 py-2 text-sm rounded-md border border-[#101D2A]/15 dark:border-[#F6F2E9]/15 bg-[#F6F2E9]/40 dark:bg-[#101D2A]"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="text"
              required
              value={srcAuthor}
              onChange={(e) => setSrcAuthor(e.target.value)}
              placeholder="المؤلف أو المؤسسة..."
              className="px-3.5 py-2 text-sm rounded-md border border-[#101D2A]/15 dark:border-[#F6F2E9]/15 bg-[#F6F2E9]/40 dark:bg-[#101D2A]"
            />
            <select
              value={srcKind}
              onChange={(e) => setSrcKind(e.target.value as 'primary' | 'secondary')}
              className="px-3.5 py-2 text-sm rounded-md border border-[#101D2A]/15 dark:border-[#F6F2E9]/15 bg-[#F6F2E9]/40 dark:bg-[#101D2A]"
            >
              <option value="primary">مصدر أصلي أولي</option>
              <option value="secondary">دراسة ثانوية</option>
            </select>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="text"
              value={srcLang}
              onChange={(e) => setSrcLang(e.target.value)}
              placeholder="اللغة"
              className="px-3.5 py-2 text-sm rounded-md border border-[#101D2A]/15 dark:border-[#F6F2E9]/15 bg-[#F6F2E9]/40 dark:bg-[#101D2A]"
            />
            <input
              type="text"
              value={srcPub}
              onChange={(e) => setSrcPub(e.target.value)}
              placeholder="بيانات النشر / التحقيق"
              className="px-3.5 py-2 text-sm rounded-md border border-[#101D2A]/15 dark:border-[#F6F2E9]/15 bg-[#F6F2E9]/40 dark:bg-[#101D2A]"
            />
          </div>
          <select
            value={srcCategory}
            onChange={(e) => setSrcCategory(e.target.value as LibrarySource['category'])}
            className="w-full px-3.5 py-2 text-sm rounded-md border border-[#101D2A]/15 dark:border-[#F6F2E9]/15 bg-[#F6F2E9]/40 dark:bg-[#101D2A]"
          >
            <option value="كتب إسلامية كلاسيكية">كتب إسلامية كلاسيكية</option>
            <option value="أبحاث إسلامية معاصرة">أبحاث إسلامية معاصرة</option>
            <option value="الفلسفة">الفلسفة</option>
            <option value="مقارنة الأديان">مقارنة الأديان</option>
            <option value="أوراق أكاديمية">أوراق أكاديمية</option>
            <option value="وثائق تاريخية">وثائق تاريخية</option>
            <option value="نصوص دينية أصلية">نصوص دينية أصلية</option>
            <option value="معاجم وموسوعات">معاجم وموسوعات</option>
            <option value="مؤسسات بحثية">مؤسسات بحثية</option>
          </select>
          <textarea
            rows={3}
            required
            value={srcDesc}
            onChange={(e) => setSrcDesc(e.target.value)}
            placeholder="وصف علمي موجز للمصدر..."
            className="w-full p-3 text-sm rounded-md border border-[#101D2A]/15 dark:border-[#F6F2E9]/15 bg-[#F6F2E9]/40 dark:bg-[#101D2A]"
          />
          <input
            type="url"
            value={srcUrl}
            onChange={(e) => setSrcUrl(e.target.value)}
            placeholder="رابط خارجي موثوق (اختياري)"
            className="w-full px-3.5 py-2 text-sm rounded-md border border-[#101D2A]/15 dark:border-[#F6F2E9]/15 bg-[#F6F2E9]/40 dark:bg-[#101D2A]"
          />
          <button
            type="submit"
            className="px-5 py-2.5 text-sm font-semibold bg-[#277A65] text-white rounded-md"
          >
            إضافة المرجع للمكتبة
          </button>
        </form>
      )}
    </div>
  );
};
