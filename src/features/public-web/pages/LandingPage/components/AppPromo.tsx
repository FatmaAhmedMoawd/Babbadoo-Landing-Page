'use client';

import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { Smartphone } from 'lucide-react';
import { Button, Logo } from '@/shared/ui/Common';
import { useRTL } from '@/shared/hooks/useRTL';

export const AppPromo: React.FC = () => {
  const { t } = useTranslation();
  const { offset, isRTL } = useRTL();

  return (
    <section className="py-32 bg-white overflow-hidden text-center">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold text-brand-dark tracking-tight">{t('promo.title')}</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed font-light">
              {t('promo.desc')}
            </p>
          </div>

          <div dir="ltr" className="flex flex-col lg:flex-row items-center justify-center gap-20 lg:gap-32 pt-8">
            {/* Phone Mockup */}
            <div
              className="relative"
            >
              <div className="bg-[#1E1E1E] rounded-[60px] p-2 shadow-[0_50px_100px_rgba(0,0,0,0.15)] w-full max-w-[280px] mx-auto aspect-[9/18.5] border-[10px] border-[#2E2E2E] overflow-hidden relative rotate-[-2deg]">
                <div className="bg-white h-full w-full rounded-[44px] overflow-hidden flex flex-col items-center justify-start p-6 text-center space-y-4">
                  <div className="flex justify-between w-full pt-2 opacity-50 px-2" dir="ltr">
                     <span className="text-[10px] font-bold">09:41</span>
                     <div className="flex gap-1">
                       <div className="w-4 h-2 bg-black rounded-full" />
                     </div>
                  </div>
                  <div className="pt-4 pb-2">
                     <Logo invert className="scale-75" />
                  </div>
                  <div className="w-full aspect-square bg-[#FDF8F3] rounded-full flex items-center justify-center relative overflow-hidden">
                     <img 
                       src="https://i.postimg.cc/qBsdYbWj/onboarding-1.png" 
                       alt="App Screenshot" 
                       className="w-full h-full object-cover"
                       referrerPolicy="no-referrer"
                     />
                  </div>
                  <div className="space-y-2 pt-4">
                    <h4 className="text-lg font-bold text-brand-dark leading-tight">Your City, Delivered</h4>
                    <p className="text-[10px] text-gray-400">All your daily needs in one place</p>
                  </div>
                  <div className="grid grid-cols-3 gap-2 w-full pt-2">
                     {['Food', 'Grocery', 'Health'].map((t, i) => (
                       <div key={i} className="text-[8px] bg-brand-light rounded-full py-1 font-bold text-brand-brown">{t}</div>
                     ))}
                  </div>
                  <div className="mt-auto w-full pb-6">
                    <Button className="w-full py-3 rounded-xl bg-brand-brown text-[10px] font-bold uppercase tracking-widest shadow-md">{t('promo.continue')}</Button>
                  </div>
                </div>
              </div>
            </div>

            {/* QR and Store Buttons */}
            <div
              dir={isRTL ? "rtl" : "ltr"}
              className="space-y-16"
            >
              <div className="space-y-6">
                <div className="w-56 h-56 bg-white p-4 rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.08)] mx-auto flex items-center justify-center border border-gray-50">
                  {/* The QR Fatma sent. Scans to the app download. */}
                  <img
                    src="/assets/images/qr-download.png"
                    alt={t('promo.scan')}
                    className="w-full h-full object-contain"
                    draggable={false}
                  />
                </div>
                <p className="text-lg text-brand-brown font-medium tracking-tight">{t('promo.scan')}</p>
              </div>

              <div className="flex flex-wrap gap-6 justify-center">
                <button className="bg-brand-brown text-white px-10 py-4 rounded-xl flex items-center gap-3 font-bold shadow-lg hover:bg-brand-dark transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-brown focus-visible:ring-offset-2">
                  <Smartphone className="w-6 h-6" />
                  App Store
                </button>
                <button className="bg-white border-2 border-gray-100 text-brand-brown px-10 py-4 rounded-xl flex items-center gap-3 font-bold hover:border-brand-brown transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-brown focus-visible:ring-offset-2">
                  <Smartphone className="w-6 h-6" />
                  Google Play
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
