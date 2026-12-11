'use client';

import React from 'react';
import { useTranslation } from 'react-i18next';
import { cn } from '@/shared/lib/utils';
import { flushSync } from 'react-dom';

interface LanguageSwitcherProps {
  className?: string;
  emphasis?: boolean;
}

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({ className, emphasis = false }) => {
  const { i18n } = useTranslation();

  const currentLang = i18n.language || 'ar';
  const isArabic = currentLang.startsWith('ar');

  const setLanguage = (lang: string) => {
    if (i18n.language !== lang) {
      if (!document.startViewTransition) {
        i18n.changeLanguage(lang);
      } else {
        document.startViewTransition(() => {
          flushSync(() => {
            i18n.changeLanguage(lang);
          });
        });
      }
    }
  };

  return (
    <div className={cn("relative flex items-center backdrop-blur-md rounded-md p-1", emphasis ? "bg-white/40" : "bg-white/20", className)}>
      <button
        onClick={() => setLanguage('en')}
        style={emphasis && isArabic ? { textShadow: '0 1px 2px rgba(0,0,0,0.45)' } : undefined}
        className={cn(
          "px-4 py-1.5 rounded text-sm font-bold transition-all",
          !isArabic ? "bg-white text-brand-brown shadow-sm" : "text-white hover:text-white/80"
        )}
      >
        English
      </button>
      <button
        onClick={() => setLanguage('ar')}
        style={emphasis && !isArabic ? { textShadow: '0 1px 2px rgba(0,0,0,0.45)' } : undefined}
        className={cn(
          "px-4 py-1.5 rounded text-sm font-bold font-cairo transition-all",
          isArabic ? "bg-white text-brand-brown shadow-sm" : "text-white hover:text-white/80"
        )}
      >
        العربية
      </button>
    </div>
  );
};
