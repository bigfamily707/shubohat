import React from 'react';
import { BookMarked, Moon, Sun, UserCheck } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import type { LanguageCode, PageRoute } from '../types/shubuhat';

export const UtilityRibbon: React.FC = () => {
  const {
    route,
    navigate,
    language,
    setLanguage,
    theme,
    toggleTheme,
    fontScale,
    setFontScale,
    t,
    user,
    isAdmin,
    bookmarks,
    setUserDrawerOpen,
  } = usePlatform();

  const secondaryCenters: { route: PageRoute; label: string }[] = [
    { route: 'science', label: t.utility.scienceHub },
    { route: 'library', label: t.utility.library },
    { route: 'ask', label: t.utility.askCenter },
    ...(isAdmin ? [{ route: 'admin' as PageRoute, label: t.utility.adminStudio }] : []),
  ];

  return (
    <div className="border-b border-[#101D2A]/10 dark:border-[#F6F2E9]/10 bg-[#EFE9DC] dark:bg-[#17212B] text-xs no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-4">
        {/* Institutional Centers */}
        <div className="flex flex-wrap items-center gap-4 text-[#101D2A]/75 dark:text-[#F6F2E9]/75">
          {secondaryCenters.map((item, idx) => (
            <React.Fragment key={item.route}>
              {idx > 0 && (
                <span aria-hidden="true" className="text-[#89939C]/50">
                  ·
                </span>
              )}
              <button
                type="button"
                onClick={() => navigate(item.route)}
                className={`transition-colors whitespace-nowrap shrink-0 ${
                  route === item.route
                    ? 'text-[#277A65] dark:text-[#C3A46A] font-semibold'
                    : 'hover:text-[#101D2A] dark:hover:text-[#F6F2E9]'
                }`}
              >
                {item.label}
              </button>
            </React.Fragment>
          ))}
        </div>

        {/* Reading & Workspace Controls */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Font Scale */}
          <div
            className="hidden sm:flex items-center border border-[#101D2A]/15 dark:border-[#F6F2E9]/15 rounded-md overflow-hidden"
            role="group"
            aria-label="حجم الخط"
          >
            {(['sm', 'md', 'lg'] as const).map((scale, index) => (
              <button
                key={scale}
                type="button"
                onClick={() => setFontScale(scale)}
                className={`px-2 py-1 text-[11px] font-medium transition-colors whitespace-nowrap ${
                  fontScale === scale
                    ? 'bg-[#101D2A] text-[#F6F2E9] dark:bg-[#C3A46A] dark:text-[#101D2A]'
                    : 'text-[#101D2A]/70 dark:text-[#F6F2E9]/70 hover:bg-[#101D2A]/5 dark:hover:bg-[#F6F2E9]/5'
                }`}
              >
                {index === 0 ? 'أ-' : index === 1 ? 'أ' : 'أ+'}
              </button>
            ))}
          </div>

          {/* Language Switcher */}
          <div className="flex items-center border border-[#101D2A]/15 dark:border-[#F6F2E9]/15 rounded-md overflow-hidden">
            {(['ar', 'en', 'fr'] as LanguageCode[]).map((lang) => (
              <button
                key={lang}
                type="button"
                onClick={() => setLanguage(lang)}
                className={`px-2.5 py-1 text-[11px] font-medium transition-colors whitespace-nowrap ${
                  language === lang
                    ? 'bg-[#101D2A] text-[#F6F2E9] dark:bg-[#C3A46A] dark:text-[#101D2A]'
                    : 'text-[#101D2A]/70 dark:text-[#F6F2E9]/70 hover:bg-[#101D2A]/5 dark:hover:bg-[#F6F2E9]/5'
                }`}
              >
                {lang === 'ar' ? 'العربية' : lang.toUpperCase()}
              </button>
            ))}
          </div>

          {/* Theme Mode Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-[#101D2A]/15 dark:border-[#F6F2E9]/15 text-[#101D2A]/80 dark:text-[#F6F2E9]/85 hover:bg-[#101D2A]/5 dark:hover:bg-[#F6F2E9]/5 transition-colors whitespace-nowrap shrink-0"
            aria-label={theme === 'dark' ? t.utility.lightMode : t.utility.darkMode}
          >
            {theme === 'dark' ? <Sun className="w-3.5 h-3.5 text-[#C3A46A]" /> : <Moon className="w-3.5 h-3.5" />}
            <span className="hidden md:inline">{theme === 'dark' ? t.utility.lightMode : t.utility.darkMode}</span>
          </button>

          {/* My Research Space / Account */}
          <button
            type="button"
            onClick={() => setUserDrawerOpen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#277A65]/12 text-[#277A65] dark:bg-[#277A65]/25 dark:text-[#89D9C3] font-medium hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
          >
            {user ? <UserCheck className="w-3.5 h-3.5" /> : <BookMarked className="w-3.5 h-3.5" />}
            <span>{user ? t.utility.mySpace : t.utility.signIn}</span>
            {bookmarks.length > 0 && (
              <span className="tabular-nums opacity-80">({bookmarks.length})</span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
