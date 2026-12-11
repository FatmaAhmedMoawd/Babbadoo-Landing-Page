'use client';

import React from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/shared/ui/Common';
import { CarouselRow } from './CarouselRow';
import { StepCard } from './StepCard';

const STEPS_IMAGES = [
  "https://i.postimg.cc/L8MgSbsB/Set-Your-Location.png",
  "https://i.postimg.cc/1Xq4hGhj/Browse-Reserve.png",
  "https://i.postimg.cc/ZqbHLLX8/Get-It-Delivered.png"
];

export const HowItWorks: React.FC = () => {
  const { t } = useTranslation();

  return (
    <section id="how-it-works" className="py-32 bg-white text-center">
      <div className="container mx-auto px-6">
        <h2 
           className="text-4xl md:text-5xl font-bold mb-24 text-brand-dark"
        >
          {t('nav.howItWorks')}
        </h2>
        
        <CarouselRow desktopClassName="lg:grid-cols-3 lg:gap-x-16" trackClassName="px-4 lg:px-0">
          {(t('howItWorks.steps', { returnObjects: true }) as Array<{title: string, desc: string}>).map((step, idx) => (
            <div key={idx} className="shrink-0 snap-center w-[86%] sm:w-[68%] lg:w-auto">
              <StepCard title={step.title} desc={step.desc} image={STEPS_IMAGES[idx]} />
            </div>
          ))}
        </CarouselRow>

        <div className="mt-24">
          <Button variant="primary" size="lg" className="rounded-2xl px-20 py-5 bg-brand-brown hover:bg-brand-dark transition-all text-lg font-bold shadow-xl">
            {t('howItWorks.learnMore')}
          </Button>
        </div>
      </div>
    </section>
  );
};
