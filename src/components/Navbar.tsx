import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import { BrandLogo } from './BrandLogo';
import type { PageRoute } from '../types/shubuhat';

export const Navbar: React.FC = () => {
  const { route, navigate, t } = usePlatform();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: { route: PageRoute; label: string }[] = [
    { route: 'encyclopedia', label: t.nav.encyclopedia },
    { route: 'explorer', label: t.nav.explorer },
    { route: 'comparative', label: t.nav.comparative },
    { route: 'journey', label: t.nav.journey },
    { route: 'assistant', label: t.nav.assistant },
  ];

  const handleNav = (r: PageRoute) => {
    navigate(r);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#101D2A]/10 dark:border-[#F6F2E9]/10 bg-[#F6F2E9]/95 dark:bg-[#101D2A]/95 backdrop-blur-sm no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="text-[#101D2A] dark:text-[#F6F2E9] hover:opacity-85 transition-opacity whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#C3A46A]"
          aria-label={t.brandName}
        >
          <BrandLogo label={t.brandName} />
        </button>

        {/* Zone 2: 5 clean single-line navigation links */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#101D2A]/75 dark:text-[#F6F2E9]/80">
          {navItems.map((item) => {
            const active = route === item.route;
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => handleNav(item.route)}
                className={`py-1.5 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'border-[#C3A46A] text-[#101D2A] dark:text-[#F6F2E9] font-semibold'
                    : 'border-transparent hover:border-[#C3A46A]/50 hover:text-[#101D2A] dark:hover:text-[#F6F2E9]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNav('ask')}
            className="hidden sm:inline-flex px-4 py-2 text-xs font-semibold bg-[#101D2A] text-[#F6F2E9] dark:bg-[#C3A46A] dark:text-[#101D2A] rounded-md hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
          >
            {t.nav.askBtn}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-md text-[#101D2A] dark:text-[#F6F2E9] hover:bg-[#101D2A]/5 dark:hover:bg-[#F6F2E9]/10"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#101D2A]/10 dark:border-[#F6F2E9]/10 bg-[#F6F2E9] dark:bg-[#101D2A] px-4 py-4 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.route}
              type="button"
              onClick={() => handleNav(item.route)}
              className={`block w-full text-start px-3 py-2.5 rounded-md text-sm font-medium ${
                route === item.route
                  ? 'bg-[#101D2A]/8 dark:bg-[#F6F2E9]/10 text-[#101D2A] dark:text-[#F6F2E9]'
                  : 'text-[#101D2A]/75 dark:text-[#F6F2E9]/75'
              }`}
            >
              {item.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => handleNav('ask')}
            className="w-full mt-2 px-4 py-2.5 text-sm font-semibold bg-[#101D2A] text-[#F6F2E9] dark:bg-[#C3A46A] dark:text-[#101D2A] rounded-md"
          >
            {t.nav.askBtn}
          </button>
        </div>
      )}
    </header>
  );
};
