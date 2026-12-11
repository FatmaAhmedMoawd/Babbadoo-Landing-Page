'use client';

import React from "react";
import { useTranslation } from "react-i18next";
import { StepCard } from "@/features/public-web/pages/LandingPage/components/StepCard";
import { CarouselRow } from "@/features/public-web/pages/LandingPage/components/CarouselRow";

export const PartnerHowItWorks: React.FC = () => {
  const { t } = useTranslation();

  const steps = [
    {
      img: "https://i.postimg.cc/T3Kv3yC6/brand-1.png",
      title: t("partner.hw1_title"),
      desc: t("partner.hw1_desc"),
    },
    {
      img: "https://i.postimg.cc/kGGfvSVg/brand-3.png",
      title: t("partner.hw2_title"),
      desc: t("partner.hw2_desc"),
    },
    {
      img: "https://i.postimg.cc/ZnssGHkF/brand-2.png",
      title: t("partner.hw3_title"),
      desc: t("partner.hw3_desc"),
    },
    {
      img: "https://i.postimg.cc/VNsgngsK/Get-It-Delivered.png",
      title: t("partner.hw4_title"),
      desc: t("partner.hw4_desc"),
    },
  ];

  return (
    <section id="how-it-works" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <h2 className="text-3xl md:text-5xl font-black text-brand-dark font-cairo">
            {t("partner.howItWorksTitle")}
          </h2>
        </div>

        <CarouselRow
          breakpoint="md"
          desktopClassName="md:grid-cols-4 md:gap-8"
          trackClassName="px-4"
        >
          {steps.map((step, idx) => (
            <div
              key={idx}
              className="shrink-0 snap-center w-[86%] sm:w-[60%] md:w-auto"
            >
              <StepCard
                title={step.title}
                desc={step.desc}
                image={step.img}
                imageFit="contain"
                variant="partner"
              />
            </div>
          ))}
        </CarouselRow>
      </div>
    </section>
  );
};
