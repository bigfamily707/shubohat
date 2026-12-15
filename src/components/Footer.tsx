import React from 'react';
import { usePlatform } from '../context/PlatformContext';
import { BrandLogo } from './BrandLogo';

export const Footer: React.FC = () => {
  const { navigate, t } = usePlatform();

  return (
    <footer className="border-t border-[#101D2A]/10 dark:border-[#F6F2E9]/10 bg-[#EFE9DC]/60 dark:bg-[#0D1722] mt-20 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-2 space-y-4">
            <BrandLogo label={t.brandName} />
            <p className="text-sm font-medium text-[#277A65] dark:text-[#C3A46A]">{t.tagline}</p>
            <p className="text-sm text-[#101D2A]/75 dark:text-[#F6F2E9]/75 max-w-md leading-relaxed">
              {t.secondarySlogan} — مؤسسة بحثية معرفية مستقلة مكرسة لمعالجة الإشكالات الفكرية والعقدية والتاريخية والعلمية بالمنهج الأكاديمي الرصين واحترام كرامة الإنسان.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-[#101D2A] dark:text-[#F6F2E9]">الأقسام المعرفية</h3>
            <ul className="space-y-2 text-sm text-[#101D2A]/70 dark:text-[#F6F2E9]/70">
              <li>
                <button type="button" onClick={() => navigate('encyclopedia')} className="hover:text-[#101D2A] dark:hover:text-[#F6F2E9]">
                  {t.nav.encyclopedia}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('explorer')} className="hover:text-[#101D2A] dark:hover:text-[#F6F2E9]">
                  {t.nav.explorer}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('comparative')} className="hover:text-[#101D2A] dark:hover:text-[#F6F2E9]">
                  {t.nav.comparative}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('science')} className="hover:text-[#101D2A] dark:hover:text-[#F6F2E9]">
                  {t.utility.scienceHub}
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-[#101D2A] dark:text-[#F6F2E9]">المشاركة والمصادر</h3>
            <ul className="space-y-2 text-sm text-[#101D2A]/70 dark:text-[#F6F2E9]/70">
              <li>
                <button type="button" onClick={() => navigate('journey')} className="hover:text-[#101D2A] dark:hover:text-[#F6F2E9]">
                  {t.nav.journey}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('assistant')} className="hover:text-[#101D2A] dark:hover:text-[#F6F2E9]">
                  {t.nav.assistant}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('library')} className="hover:text-[#101D2A] dark:hover:text-[#F6F2E9]">
                  {t.utility.library}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('ask')} className="hover:text-[#101D2A] dark:hover:text-[#F6F2E9]">
                  {t.utility.askCenter}
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#101D2A]/10 dark:border-[#F6F2E9]/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#89939C]">
          <span>© ١٤٤٨ هـ / ٢٠٢٦ م — منصة شُبُهات | SHUBUHAT</span>
          <span>النقد موجّه للحجج والأفكار بالبرهان والسياق، لا للأشخاص أو كرامتهم.</span>
        </div>
      </div>
    </footer>
  );
};
