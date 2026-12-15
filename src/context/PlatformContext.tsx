import React, { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import {
  auth,
  db,
  handleFirestoreError,
  OperationType,
  signInWithGoogle,
  signOutUser,
} from '../lib/firebase';
import { INITIAL_ARTICLES } from '../data/knowledgeBase';
import { INITIAL_LIBRARY_SOURCES, INITIAL_PUBLIC_QUESTIONS } from '../data/comparativeAndScience';
import { UI_STRINGS } from '../i18n/translations';
import type {
  Article,
  BookmarkRecord,
  FontScale,
  LanguageCode,
  LibrarySource,
  PageRoute,
  ReadingHistoryRecord,
  SubmittedQuestion,
  ThemeMode,
  UserProfile,
} from '../types/shubuhat';

interface PlatformContextValue {
  route: PageRoute;
  navigate: (route: PageRoute, opts?: { articleId?: string; topicId?: string }) => void;
  activeArticleId: string;
  activeTopicId: string;
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  theme: ThemeMode;
  toggleTheme: () => void;
  fontScale: FontScale;
  setFontScale: (scale: FontScale) => void;
  t: (typeof UI_STRINGS)['ar'];
  user: User | null;
  userProfile: UserProfile | null;
  isAdmin: boolean;
  authReady: boolean;
  loginWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
  articles: Article[];
  allAdminArticles: Article[];
  sources: LibrarySource[];
  publicQuestions: SubmittedQuestion[];
  myQuestions: SubmittedQuestion[];
  adminQuestions: SubmittedQuestion[];
  bookmarks: BookmarkRecord[];
  readingHistory: ReadingHistoryRecord[];
  completedPathSteps: Record<string, string[]>;
  isUserDrawerOpen: boolean;
  setUserDrawerOpen: (open: boolean) => void;
  toggleBookmark: (article: Article) => Promise<void>;
  recordReadingProgress: (itemId: string, itemType: 'article' | 'lesson', title: string, progressPercent: number) => Promise<void>;
  togglePathStep: (pathId: string, stepId: string, selectedTopic?: string) => Promise<void>;
  submitQuestion: (payload: {
    title: string;
    details: string;
    topicId: string;
    visibility: 'public' | 'private';
    isAnonymous: boolean;
  }) => Promise<void>;
  submitFeedback: (articleId: string, clarityRating: number, helpful: boolean, note?: string) => Promise<void>;
  saveAdminArticle: (article: Article, isNew: boolean) => Promise<void>;
  updateQuestionAdmin: (
    questionId: string,
    status: SubmittedQuestion['status'],
    editorialResponse: string,
    visibility: 'public' | 'private'
  ) => Promise<void>;
  addLibrarySourceAdmin: (source: Omit<LibrarySource, 'id'>) => Promise<void>;
  refreshData: () => Promise<void>;
}

const PlatformContext = createContext<PlatformContextValue | null>(null);

const LOCAL_BOOKMARKS_KEY = 'shubuhat_bookmarks_v1';
const LOCAL_PATH_PROGRESS_KEY = 'shubuhat_path_progress_v1';

export const PlatformProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [route, setRoute] = useState<PageRoute>('home');
  const [activeArticleId, setActiveArticleId] = useState<string>('problem-of-evil');
  const [activeTopicId, setActiveTopicId] = useState<string>('existence-of-god');
  const [language, setLanguageState] = useState<LanguageCode>('ar');
  const [theme, setTheme] = useState<ThemeMode>('light');
  const [fontScale, setFontScale] = useState<FontScale>('md');
  const [isUserDrawerOpen, setUserDrawerOpen] = useState(false);

  const [user, setUser] = useState<User | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [authReady, setAuthReady] = useState(false);

  const [firestoreArticles, setFirestoreArticles] = useState<Article[]>([]);
  const [allAdminArticles, setAllAdminArticles] = useState<Article[]>([]);
  const [firestoreSources, setFirestoreSources] = useState<LibrarySource[]>([]);
  const [publicQuestions, setPublicQuestions] = useState<SubmittedQuestion[]>(INITIAL_PUBLIC_QUESTIONS);
  const [myQuestions, setMyQuestions] = useState<SubmittedQuestion[]>([]);
  const [adminQuestions, setAdminQuestions] = useState<SubmittedQuestion[]>([]);
  const [bookmarks, setBookmarks] = useState<BookmarkRecord[]>([]);
  const [readingHistory, setReadingHistory] = useState<ReadingHistoryRecord[]>([]);
  const [completedPathSteps, setCompletedPathSteps] = useState<Record<string, string[]>>({});

  // Sync theme to documentElement
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  // Sync language & dir to documentElement
  useEffect(() => {
    const root = document.documentElement;
    root.lang = language;
    root.dir = language === 'ar' ? 'rtl' : 'ltr';
  }, [language]);

  const setLanguage = useCallback((lang: LanguageCode) => {
    setLanguageState(lang);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  const navigate = useCallback(
    (nextRoute: PageRoute, opts?: { articleId?: string; topicId?: string }) => {
      if (opts?.articleId) setActiveArticleId(opts.articleId);
      if (opts?.topicId) setActiveTopicId(opts.topicId);
      setRoute(nextRoute);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    []
  );

  // Auth listener
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      if (firebaseUser) {
        try {
          const userRef = doc(db, 'users', firebaseUser.uid);
          const snap = await getDoc(userRef);
          const adminDoc = await getDoc(doc(db, 'admins', firebaseUser.uid)).catch(() => null);
          const bootstrappedAdmin =
            firebaseUser.email === 'azizdaoudi1996@gmail.com' && firebaseUser.emailVerified;
          const adminFlag = bootstrappedAdmin || Boolean(adminDoc?.exists());
          setIsAdmin(adminFlag);

          if (snap.exists()) {
            const data = snap.data();
            setUserProfile({
              uid: firebaseUser.uid,
              displayName: String(data.displayName || firebaseUser.displayName || 'باحث'),
              email: data.email ? String(data.email) : firebaseUser.email ?? undefined,
              role: adminFlag ? 'admin' : (data.role as UserProfile['role']) || 'reader',
              preferredLanguage: (data.preferredLanguage as LanguageCode) || 'ar',
            });
          } else if (firebaseUser.emailVerified) {
            const newProfile = {
              uid: firebaseUser.uid,
              displayName: (firebaseUser.displayName || 'باحث في شُبُهات').slice(0, 120),
              email: firebaseUser.email || '',
              role: 'reader' as const,
              preferredLanguage: 'ar' as const,
              createdAt: serverTimestamp(),
              updatedAt: serverTimestamp(),
            };
            await setDoc(userRef, newProfile);
            setUserProfile({
              uid: firebaseUser.uid,
              displayName: newProfile.displayName,
              email: newProfile.email,
              role: adminFlag ? 'admin' : 'reader',
              preferredLanguage: 'ar',
            });
          }
        } catch (err) {
          console.warn('Profile sync notice:', err);
        }
      } else {
        setUserProfile(null);
        setIsAdmin(false);
        try {
          const savedBm = localStorage.getItem(LOCAL_BOOKMARKS_KEY);
          if (savedBm) setBookmarks(JSON.parse(savedBm));
          const savedPaths = localStorage.getItem(LOCAL_PATH_PROGRESS_KEY);
          if (savedPaths) setCompletedPathSteps(JSON.parse(savedPaths));
        } catch {
          // ignore localStorage parsing errors
        }
      }
      setAuthReady(true);
    });
    return () => unsub();
  }, []);

  const loadPublicAndUserData = useCallback(async () => {
    // 1. Published Articles from Firestore
    try {
      const qArticles = query(
        collection(db, 'articles'),
        where('status', '==', 'published'),
        limit(40)
      );
      const artSnap = await getDocs(qArticles);
      const loaded: Article[] = artSnap.docs.map((d) => {
        const data = d.data();
        return {
          id: d.id,
          slug: String(data.slug || d.id),
          title: String(data.title || ''),
          subtitle: String(data.subtitle || ''),
          topicId: String(data.topicId || 'existence-of-god'),
          difficulty: (data.difficulty as Article['difficulty']) || 'متوسط',
          readingTimeMinutes: Number(data.readingTimeMinutes || 10),
          status: (data.status as Article['status']) || 'published',
          authorUid: String(data.authorUid || ''),
          authorName: String(data.authorName || 'هيئة تحرير شُبُهات'),
          summary: String(data.summary || ''),
          epistemicHighlights: [],
          sections: {
            introduction: String(data.introduction || ''),
            disputePoint: String(data.disputePoint || ''),
            strongestObjection: String(data.strongestObjection || ''),
            historicalBackground: String(data.historicalBackground || ''),
            assumptionsAnalysis: String(data.assumptionsAnalysis || ''),
            logicalAnalysis: String(data.logicalAnalysis || ''),
            quranHadithEvidence: String(data.quranHadithEvidence || ''),
            scientificHistoricalEvidence: String(data.scientificHistoricalEvidence || ''),
            counterObjections: String(data.counterObjections || ''),
            conclusion: String(data.conclusion || ''),
          },
          references: [],
          relatedArticleIds: [],
          version: Number(data.version || 1),
          updatedAtLabel: 'محدّث عبر بوابة التحرير',
        };
      });
      setFirestoreArticles(loaded);
    } catch {
      // Keep curated articles available seamlessly
    }

    // 2. Digital Library Sources
    try {
      const srcSnap = await getDocs(query(collection(db, 'sources'), limit(80)));
      const loadedSrc: LibrarySource[] = srcSnap.docs.map((d) => {
        const data = d.data();
        return {
          id: d.id,
          title: String(data.title || ''),
          author: String(data.author || ''),
          category: (data.category as LibrarySource['category']) || 'أبحاث إسلامية معاصرة',
          sourceKind: (data.sourceKind as 'primary' | 'secondary') || 'secondary',
          language: String(data.language || 'العربية'),
          publicationInfo: String(data.publicationInfo || ''),
          description: String(data.description || ''),
          externalUrl: data.externalUrl ? String(data.externalUrl) : undefined,
        };
      });
      setFirestoreSources(loadedSrc);
    } catch {
      // ignore if empty
    }

    // 3. Public Answered Questions
    try {
      const qPub = query(
        collection(db, 'submitted_questions'),
        where('visibility', '==', 'public'),
        where('status', '==', 'answered'),
        limit(30)
      );
      const qSnap = await getDocs(qPub);
      const loadedQ: SubmittedQuestion[] = qSnap.docs.map((d) => {
        const data = d.data();
        return {
          id: d.id,
          authorUid: String(data.authorUid || ''),
          authorLabel: String(data.authorLabel || 'سائل'),
          title: String(data.title || ''),
          details: String(data.details || ''),
          topicId: String(data.topicId || 'existence-of-god'),
          visibility: 'public',
          isAnonymous: Boolean(data.isAnonymous),
          status: 'answered',
          editorialResponse: data.editorialResponse ? String(data.editorialResponse) : undefined,
          createdAtText: 'مؤرشف ومجاب',
        };
      });
      const merged = [...loadedQ, ...INITIAL_PUBLIC_QUESTIONS.filter((iq) => !loadedQ.some((lq) => lq.id === iq.id))];
      setPublicQuestions(merged);
    } catch {
      setPublicQuestions(INITIAL_PUBLIC_QUESTIONS);
    }

    // 4. User-scoped data when authenticated
    if (user) {
      try {
        const bmSnap = await getDocs(query(collection(db, 'users', user.uid, 'bookmarks'), limit(50)));
        setBookmarks(
          bmSnap.docs.map((d) => {
            const data = d.data();
            return {
              id: d.id,
              userId: String(data.userId),
              articleId: String(data.articleId),
              articleTitle: String(data.articleTitle),
              topicId: String(data.topicId),
            };
          })
        );

        const histSnap = await getDocs(query(collection(db, 'users', user.uid, 'history'), limit(50)));
        setReadingHistory(
          histSnap.docs.map((d) => {
            const data = d.data();
            return {
              id: d.id,
              userId: String(data.userId),
              itemId: String(data.itemId),
              itemType: (data.itemType as 'article' | 'lesson') || 'article',
              title: String(data.title),
              progressPercent: Number(data.progressPercent || 0),
            };
          })
        );

        const pathSnap = await getDocs(query(collection(db, 'users', user.uid, 'learning_paths'), limit(20)));
        const pathMap: Record<string, string[]> = {};
        pathSnap.docs.forEach((d) => {
          const data = d.data();
          if (Array.isArray(data.completedSteps)) {
            pathMap[String(data.pathId || d.id)] = data.completedSteps.map(String);
          }
        });
        setCompletedPathSteps(pathMap);

        const myQSnap = await getDocs(
          query(collection(db, 'submitted_questions'), where('authorUid', '==', user.uid), limit(30))
        );
        setMyQuestions(
          myQSnap.docs.map((d) => {
            const data = d.data();
            return {
              id: d.id,
              authorUid: String(data.authorUid),
              authorLabel: String(data.authorLabel),
              title: String(data.title),
              details: String(data.details),
              topicId: String(data.topicId),
              visibility: (data.visibility as 'public' | 'private') || 'private',
              isAnonymous: Boolean(data.isAnonymous),
              status: (data.status as SubmittedQuestion['status']) || 'pending_review',
              editorialResponse: data.editorialResponse ? String(data.editorialResponse) : undefined,
              createdAtText: 'سؤال مرسل',
            };
          })
        );
      } catch (err) {
        console.warn('User data fetch skipped:', err);
      }

      if (isAdmin) {
        try {
          const adminArtSnap = await getDocs(query(collection(db, 'articles'), limit(50)));
          setAllAdminArticles(
            adminArtSnap.docs.map((d) => {
              const data = d.data();
              return {
                id: d.id,
                slug: String(data.slug || d.id),
                title: String(data.title || ''),
                subtitle: String(data.subtitle || ''),
                topicId: String(data.topicId || 'existence-of-god'),
                difficulty: (data.difficulty as Article['difficulty']) || 'متوسط',
                readingTimeMinutes: Number(data.readingTimeMinutes || 10),
                status: (data.status as Article['status']) || 'draft',
                authorUid: String(data.authorUid || ''),
                authorName: String(data.authorName || ''),
                summary: String(data.summary || ''),
                epistemicHighlights: [],
                sections: {
                  introduction: String(data.introduction || ''),
                  disputePoint: String(data.disputePoint || ''),
                  strongestObjection: String(data.strongestObjection || ''),
                  historicalBackground: String(data.historicalBackground || ''),
                  assumptionsAnalysis: String(data.assumptionsAnalysis || ''),
                  logicalAnalysis: String(data.logicalAnalysis || ''),
                  quranHadithEvidence: String(data.quranHadithEvidence || ''),
                  scientificHistoricalEvidence: String(data.scientificHistoricalEvidence || ''),
                  counterObjections: String(data.counterObjections || ''),
                  conclusion: String(data.conclusion || ''),
                },
                references: [],
                relatedArticleIds: [],
                version: Number(data.version || 1),
                updatedAtLabel: 'مسودة / قيد المراجعة',
              };
            })
          );

          const adminQSnap = await getDocs(query(collection(db, 'submitted_questions'), limit(50)));
          setAdminQuestions(
            adminQSnap.docs.map((d) => {
              const data = d.data();
              return {
                id: d.id,
                authorUid: String(data.authorUid),
                authorLabel: String(data.authorLabel),
                title: String(data.title),
                details: String(data.details),
                topicId: String(data.topicId),
                visibility: (data.visibility as 'public' | 'private') || 'private',
                isAnonymous: Boolean(data.isAnonymous),
                status: (data.status as SubmittedQuestion['status']) || 'pending_review',
                editorialResponse: data.editorialResponse ? String(data.editorialResponse) : undefined,
              };
            })
          );
        } catch (err) {
          console.warn('Admin fetch warning:', err);
        }
      }
    }
  }, [user, isAdmin]);

  useEffect(() => {
    if (authReady) {
      loadPublicAndUserData();
    }
  }, [authReady, loadPublicAndUserData]);

  const articles = useMemo(() => {
    const map = new Map<string, Article>();
    INITIAL_ARTICLES.forEach((a) => map.set(a.id, a));
    firestoreArticles.forEach((a) => {
      const existing = map.get(a.id);
      map.set(a.id, existing ? { ...existing, ...a } : a);
    });
    return Array.from(map.values());
  }, [firestoreArticles]);

  const sources = useMemo(() => {
    const map = new Map<string, LibrarySource>();
    INITIAL_LIBRARY_SOURCES.forEach((s) => map.set(s.id, s));
    firestoreSources.forEach((s) => map.set(s.id, s));
    return Array.from(map.values());
  }, [firestoreSources]);

  const loginWithGoogle = useCallback(async () => {
    await signInWithGoogle();
  }, []);

  const logout = useCallback(async () => {
    await signOutUser();
    setBookmarks([]);
    setReadingHistory([]);
    setMyQuestions([]);
    setAdminQuestions([]);
    setAllAdminArticles([]);
  }, []);

  const toggleBookmark = useCallback(
    async (article: Article) => {
      const exists = bookmarks.some((b) => b.articleId === article.id);
      if (user && user.emailVerified) {
        const path = `users/${user.uid}/bookmarks`;
        try {
          const docRef = doc(db, path, article.id);
          if (exists) {
            await deleteDoc(docRef);
            setBookmarks((prev) => prev.filter((b) => b.articleId !== article.id));
          } else {
            await setDoc(docRef, {
              userId: user.uid,
              articleId: article.id,
              articleTitle: article.title.slice(0, 240),
              topicId: article.topicId,
              createdAt: serverTimestamp(),
            });
            setBookmarks((prev) => [
              ...prev,
              {
                id: article.id,
                userId: user.uid,
                articleId: article.id,
                articleTitle: article.title,
                topicId: article.topicId,
              },
            ]);
          }
        } catch (err) {
          handleFirestoreError(err, exists ? OperationType.DELETE : OperationType.WRITE, path);
        }
      } else {
        const next = exists
          ? bookmarks.filter((b) => b.articleId !== article.id)
          : [
              ...bookmarks,
              {
                id: article.id,
                userId: 'local',
                articleId: article.id,
                articleTitle: article.title,
                topicId: article.topicId,
              },
            ];
        setBookmarks(next);
        localStorage.setItem(LOCAL_BOOKMARKS_KEY, JSON.stringify(next));
      }
    },
    [bookmarks, user]
  );

  const recordReadingProgress = useCallback(
    async (itemId: string, itemType: 'article' | 'lesson', title: string, progressPercent: number) => {
      const clamped = Math.min(100, Math.max(0, Math.round(progressPercent)));
      if (!user || !user.emailVerified) return;
      const safeId = itemId.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 120);
      const path = `users/${user.uid}/history`;
      try {
        const docRef = doc(db, path, safeId);
        const snap = await getDoc(docRef);
        if (snap.exists()) {
          await updateDoc(docRef, {
            progressPercent: clamped,
            title: title.slice(0, 240),
            updatedAt: serverTimestamp(),
          });
        } else {
          await setDoc(docRef, {
            userId: user.uid,
            itemId: safeId,
            itemType,
            title: title.slice(0, 240),
            progressPercent: clamped,
            updatedAt: serverTimestamp(),
          });
        }
        setReadingHistory((prev) => {
          const filtered = prev.filter((r) => r.itemId !== safeId);
          return [{ id: safeId, userId: user.uid, itemId: safeId, itemType, title, progressPercent: clamped }, ...filtered];
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, path);
      }
    },
    [user]
  );

  const togglePathStep = useCallback(
    async (pathId: string, stepId: string, selectedTopic?: string) => {
      const current = completedPathSteps[pathId] || [];
      const nextSteps = current.includes(stepId)
        ? current.filter((s) => s !== stepId)
        : [...current, stepId];
      const nextMap = { ...completedPathSteps, [pathId]: nextSteps };
      setCompletedPathSteps(nextMap);

      if (user && user.emailVerified) {
        const safePathId = pathId.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 120);
        const path = `users/${user.uid}/learning_paths`;
        try {
          const docRef = doc(db, path, safePathId);
          const snap = await getDoc(docRef);
          if (snap.exists()) {
            await updateDoc(docRef, {
              completedSteps: nextSteps.slice(0, 50),
              ...(selectedTopic ? { selectedTopic: selectedTopic.slice(0, 120) } : {}),
              updatedAt: serverTimestamp(),
            });
          } else {
            await setDoc(docRef, {
              userId: user.uid,
              pathId: safePathId,
              ...(selectedTopic ? { selectedTopic: selectedTopic.slice(0, 120) } : {}),
              completedSteps: nextSteps.slice(0, 50),
              updatedAt: serverTimestamp(),
            });
          }
        } catch (err) {
          handleFirestoreError(err, OperationType.WRITE, path);
        }
      } else {
        localStorage.setItem(LOCAL_PATH_PROGRESS_KEY, JSON.stringify(nextMap));
      }
    },
    [completedPathSteps, user]
  );

  const submitQuestion = useCallback(
    async (payload: {
      title: string;
      details: string;
      topicId: string;
      visibility: 'public' | 'private';
      isAnonymous: boolean;
    }) => {
      const qId = `q_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
      const path = 'submitted_questions';
      const isSignedVerified = Boolean(user && user.emailVerified);
      const authorUid = isSignedVerified ? user!.uid : 'guest';
      const isAnonymous = isSignedVerified ? payload.isAnonymous : true;
      const authorLabel = isAnonymous
        ? 'سائل مجهول الهوية'
        : (user?.displayName || 'باحث مشارك').slice(0, 120);

      try {
        await setDoc(doc(db, path, qId), {
          authorUid,
          authorLabel,
          title: payload.title.trim().slice(0, 280),
          details: payload.details.trim().slice(0, 3000),
          topicId: payload.topicId,
          visibility: payload.visibility,
          isAnonymous,
          status: 'pending_review',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        await loadPublicAndUserData();
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, path);
      }
    },
    [user, loadPublicAndUserData]
  );

  const submitFeedback = useCallback(
    async (articleId: string, clarityRating: number, helpful: boolean, note?: string) => {
      if (!user || !user.emailVerified) {
        throw new Error('يرجى تسجيل الدخول لإرسال تقييمك.');
      }
      const fbId = `fb_${user.uid.slice(0, 16)}_${articleId.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 60)}`;
      const path = 'question_feedback';
      try {
        await setDoc(doc(db, path, fbId), {
          userId: user.uid,
          articleId: articleId.slice(0, 128),
          clarityRating: Math.min(5, Math.max(1, Math.round(clarityRating))),
          helpful,
          ...(note?.trim() ? { note: note.trim().slice(0, 600) } : {}),
          createdAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, path);
      }
    },
    [user]
  );

  const saveAdminArticle = useCallback(
    async (article: Article, isNew: boolean) => {
      if (!user || !isAdmin) throw new Error('صلاحيات التحرير محصورة في المشرفين.');
      const docId = article.id.replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 120);
      const path = 'articles';
      try {
        const ref = doc(db, path, docId);
        const payload = {
          slug: (article.slug || docId).slice(0, 160),
          title: article.title.slice(0, 240),
          subtitle: (article.subtitle || '').slice(0, 400),
          topicId: article.topicId.slice(0, 80),
          difficulty: article.difficulty,
          readingTimeMinutes: Math.max(1, Math.min(180, Math.round(article.readingTimeMinutes))),
          status: article.status,
          authorName: (article.authorName || userProfile?.displayName || 'هيئة تحرير شُبُهات').slice(0, 120),
          summary: article.summary.slice(0, 1500),
          introduction: article.sections.introduction.slice(0, 6000),
          disputePoint: article.sections.disputePoint.slice(0, 6000),
          strongestObjection: article.sections.strongestObjection.slice(0, 6000),
          historicalBackground: article.sections.historicalBackground.slice(0, 6000),
          assumptionsAnalysis: article.sections.assumptionsAnalysis.slice(0, 6000),
          logicalAnalysis: article.sections.logicalAnalysis.slice(0, 8000),
          quranHadithEvidence: article.sections.quranHadithEvidence.slice(0, 8000),
          scientificHistoricalEvidence: article.sections.scientificHistoricalEvidence.slice(0, 8000),
          counterObjections: article.sections.counterObjections.slice(0, 8000),
          conclusion: article.sections.conclusion.slice(0, 5000),
          sourcesCount: article.references.length,
          version: Math.max(1, article.version),
          updatedAt: serverTimestamp(),
        };
        if (isNew) {
          await setDoc(ref, {
            ...payload,
            authorUid: user.uid,
            createdAt: serverTimestamp(),
          });
        } else {
          const snap = await getDoc(ref);
          if (snap.exists()) {
            await updateDoc(ref, payload);
          } else {
            await setDoc(ref, {
              ...payload,
              authorUid: user.uid,
              createdAt: serverTimestamp(),
            });
          }
        }
        await loadPublicAndUserData();
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, path);
      }
    },
    [user, isAdmin, userProfile, loadPublicAndUserData]
  );

  const updateQuestionAdmin = useCallback(
    async (
      questionId: string,
      status: SubmittedQuestion['status'],
      editorialResponse: string,
      visibility: 'public' | 'private'
    ) => {
      if (!isAdmin) throw new Error('صلاحيات الإدارة مطلوبة.');
      const path = 'submitted_questions';
      try {
        await updateDoc(doc(db, path, questionId), {
          status,
          editorialResponse: editorialResponse.slice(0, 6000),
          visibility,
          updatedAt: serverTimestamp(),
        });
        await loadPublicAndUserData();
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, path);
      }
    },
    [isAdmin, loadPublicAndUserData]
  );

  const addLibrarySourceAdmin = useCallback(
    async (source: Omit<LibrarySource, 'id'>) => {
      if (!isAdmin) throw new Error('صلاحيات الإدارة مطلوبة.');
      const srcId = `src_${Date.now()}`;
      const path = 'sources';
      try {
        await setDoc(doc(db, path, srcId), {
          title: source.title.slice(0, 240),
          author: source.author.slice(0, 160),
          category: source.category.slice(0, 80),
          sourceKind: source.sourceKind,
          language: source.language.slice(0, 40),
          publicationInfo: source.publicationInfo.slice(0, 240),
          description: source.description.slice(0, 1200),
          ...(source.externalUrl ? { externalUrl: source.externalUrl.slice(0, 500) } : {}),
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        await loadPublicAndUserData();
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, path);
      }
    },
    [isAdmin, loadPublicAndUserData]
  );

  const t = UI_STRINGS[language];

  return (
    <PlatformContext.Provider
      value={{
        route,
        navigate,
        activeArticleId,
        activeTopicId,
        language,
        setLanguage,
        theme,
        toggleTheme,
        fontScale,
        setFontScale,
        t,
        user,
        userProfile,
        isAdmin,
        authReady,
        loginWithGoogle,
        logout,
        articles,
        allAdminArticles,
        sources,
        publicQuestions,
        myQuestions,
        adminQuestions,
        bookmarks,
        readingHistory,
        completedPathSteps,
        isUserDrawerOpen,
        setUserDrawerOpen,
        toggleBookmark,
        recordReadingProgress,
        togglePathStep,
        submitQuestion,
        submitFeedback,
        saveAdminArticle,
        updateQuestionAdmin,
        addLibrarySourceAdmin,
        refreshData: loadPublicAndUserData,
      }}
    >
      {children}
    </PlatformContext.Provider>
  );
};

export function usePlatform(): PlatformContextValue {
  const ctx = useContext(PlatformContext);
  if (!ctx) throw new Error('usePlatform must be used within PlatformProvider');
  return ctx;
}
