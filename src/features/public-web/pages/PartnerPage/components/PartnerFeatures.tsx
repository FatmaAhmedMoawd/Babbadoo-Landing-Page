'use client';

import React from "react";
import { useTranslation } from "react-i18next";
import { TrendingUp, Users, Settings } from "lucide-react";
import { PartnerFeatureCard } from "./PartnerFeatureCard";
import { CarouselRow } from "@/features/public-web/pages/LandingPage/components/CarouselRow";

export const PartnerFeatures: React.FC = () => {
  const { t } = useTranslation();

  const features = [
    {
      icon: TrendingUp,
      title: t("partner.f1_title"),
      desc: t("partner.f1_desc"),
    },
    {
      icon: Users,
      title: t("partner.f2_title"),
      desc: t("partner.f2_desc"),
    },
    {
      icon: Settings,
      title: t("partner.f3_title"),
      desc: t("partner.f3_desc"),
    },
  ];

  return (
    <section id="features" className="py-24 bg-gray-50/50">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-6">
          <h2 className="text-3xl md:text-5xl font-black text-brand-dark font-cairo leading-[1.4] md:leading-[1.3]">
            {t("partner.featuresTitle")}
          </h2>
          <p className="text-xl text-gray-600 font-cairo leading-[1.8] md:leading-[1.7]">
            {t("partner.featuresSubtitle")}
          </p>
        </div>

        <CarouselRow
          breakpoint="md"
          desktopClassName="md:grid-cols-3 md:gap-8"
          trackClassName="px-6 md:px-4"
        >
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <div
                key={idx}
                className="shrink-0 snap-center w-[86%] sm:w-[60%] md:w-auto"
              >
                <PartnerFeatureCard
                  title={feature.title}
                  desc={feature.desc}
                  icon={<Icon className="w-10 h-10" />}
                />
              </div>
            );
          })}
        </CarouselRow>
      </div>
    </section>
  );
};
