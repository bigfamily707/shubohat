import React from 'react';
import { BookMarked, History, LogIn, LogOut, Shield, X } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';

export const UserSpaceModal: React.FC = () => {
  const {
    isUserDrawerOpen,
    setUserDrawerOpen,
    user,
    userProfile,
    isAdmin,
    loginWithGoogle,
    logout,
    bookmarks,
    readingHistory,
    navigate,
  } = usePlatform();

  if (!isUserDrawerOpen) return null;

  const openArticle = (id: string) => {
    setUserDrawerOpen(false);
    navigate('article', { articleId: id });
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex justify-end no-print"
      role="dialog"
      aria-modal="true"
      aria-label="مساحتي البحثية"
    >
      <div className="w-full max-w-md h-full bg-[#F6F2E9] dark:bg-[#101D2A] text-[#101D2A] dark:text-[#F6F2E9] border-s border-[#101D2A]/15 dark:border-[#F6F2E9]/15 p-6 overflow-y-auto flex flex-col justify-between gap-8">
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b border-[#101D2A]/10 dark:border-[#F6F2E9]/10 pb-4">
            <h2 className="font-editorial text-2xl font-bold">مساحتي البحثية</h2>
            <button
              type="button"
              onClick={() => setUserDrawerOpen(false)}
              className="p-1.5 rounded-md hover:bg-[#101D2A]/5 dark:hover:bg-[#F6F2E9]/10"
              aria-label="إغلاق"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Auth Card */}
          <div className="p-5 rounded-lg border border-[#101D2A]/12 dark:border-[#F6F2E9]/12 bg-white/75 dark:bg-[#17212B] space-y-3">
            {user ? (
              <>
                <div className="space-y-1">
                  <p className="text-sm font-bold">{userProfile?.displayName || user.displayName || 'باحث'}</p>
                  <p className="text-xs text-[#89939C]">{user.email}</p>
                </div>
                <div className="flex flex-wrap items-center gap-2 pt-2">
                  {isAdmin && (
                    <button
                      type="button"
                      onClick={() => {
                        setUserDrawerOpen(false);
                        navigate('admin');
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-[#277A65] text-white rounded-md"
                    >
                      <Shield className="w-3.5 h-3.5" />
                      <span>بوابة التحرير</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={logout}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-[#101D2A]/15 dark:border-[#F6F2E9]/15 rounded-md"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>تسجيل الخروج</span>
                  </button>
                </div>
              </>
            ) : (
              <div className="space-y-3">
                <p className="text-xs text-[#101D2A]/75 dark:text-[#F6F2E9]/75 leading-relaxed">
                  سجّل دخولك لمزامنة الدراسات المحفوظة، وسجل القراءة، وتقدمك في مسارات التعلّم عبر جميع أجهزتك.
                </p>
                <button
                  type="button"
                  onClick={loginWithGoogle}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold bg-[#101D2A] text-[#F6F2E9] dark:bg-[#C3A46A] dark:text-[#101D2A] rounded-md"
                >
                  <LogIn className="w-4 h-4" />
                  <span>تسجيل الدخول عبر Google</span>
                </button>
              </div>
            )}
          </div>

          {/* Bookmarks */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#277A65] dark:text-[#C3A46A]">
              <BookMarked className="w-4 h-4" />
              <span>الدراسات المحفوظة ({bookmarks.length})</span>
            </div>
            {bookmarks.length === 0 ? (
              <p className="text-xs text-[#89939C]">لم تقم بحفظ أي دراسة بعد.</p>
            ) : (
              <ul className="space-y-2">
                {bookmarks.map((bm) => (
                  <li key={bm.id}>
                    <button
                      type="button"
                      onClick={() => openArticle(bm.articleId)}
                      className="w-full text-start p-3 rounded-md border border-[#101D2A]/10 dark:border-[#F6F2E9]/10 bg-white/60 dark:bg-[#17212B] hover:border-[#C3A46A] text-xs font-semibold"
                    >
                      {bm.articleTitle}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Reading History */}
          {user && (
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#89939C]">
                <History className="w-4 h-4" />
                <span>سجل القراءة والتقدم</span>
              </div>
              {readingHistory.length === 0 ? (
                <p className="text-xs text-[#89939C]">يُحفظ تقدمك تلقائياً أثناء قراءة الدراسات.</p>
              ) : (
                <ul className="space-y-2">
                  {readingHistory.map((item) => (
                    <li
                      key={item.id}
                      className="p-3 rounded-md border border-[#101D2A]/10 dark:border-[#F6F2E9]/10 bg-white/60 dark:bg-[#17212B] flex items-center justify-between gap-3"
                    >
                      <button
                        type="button"
                        onClick={() => openArticle(item.itemId)}
                        className="text-start text-xs font-medium line-clamp-1 hover:text-[#277A65] dark:hover:text-[#C3A46A]"
                      >
                        {item.title}
                      </button>
                      <span className="font-mono-tabular text-[11px] text-[#277A65] dark:text-[#C3A46A] shrink-0">
                        {item.progressPercent}%
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
