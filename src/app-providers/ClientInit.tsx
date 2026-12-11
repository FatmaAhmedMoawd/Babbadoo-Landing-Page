'use client';

import { useEffect } from 'react';
import i18n from '@/i18n';

export function ClientInit({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const apply = (lng?: string) => {
      const language = lng || i18n.language || 'ar';
      const isArabic = language.startsWith('ar');
      document.documentElement.lang = language;
      document.documentElement.dir = isArabic ? 'rtl' : 'ltr';
    };
    apply(i18n.language);
    i18n.on('languageChanged', apply);
    return () => {
      i18n.off('languageChanged', apply);
    };
  }, []);

  return <>{children}</>;
}
