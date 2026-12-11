'use client';

import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { Route, SearchCheck, Shield, Box, Search, Ticket } from "lucide-react";
import { CarouselRow } from "./CarouselRow";
import { ReasonCard } from "./ReasonCard";
import { FeatureCard } from "./FeatureCard";
import { Button } from "@/shared/ui/Common";
import { useRTL } from "@/shared/hooks/useRTL";

export const Features: React.FC = () => {
  const { t } = useTranslation();
  const { isRTL } = useRTL();
  const [activeReasonIdx, setActiveReasonIdx] = useState<number | null>(null);
  const [activeFeatureIdx, setActiveFeatureIdx] = useState<number | null>(null);

  return (
    <>
      {/* Connecting Section */}
      <section className="py-32 bg-white text-center overflow-hidden">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold mb-20 text-brand-dark leading-[1.4] md:leading-[1.3] px-2">
            <span className="block">{t("reasons.titleLine1")}</span>
            <span className="block text-brand-brown">{t("reasons.titleLine2")}</span>
          </h2>
          <CarouselRow trackClassName="px-4 lg:px-0">
            {(
              t("reasons.items", { returnObjects: true }) as Array<{
                title: string;
                desc: string;
              }>
            ).map((feature, idx) => (
              <ReasonCard
                key={idx}
                title={feature.title}
                desc={feature.desc}
                className="shrink-0 snap-center w-[86%] sm:w-[68%] lg:w-auto h-[330px] lg:h-[350px]"
                icon={
                  idx === 0 ? (
                    <Route className="w-10 h-10 text-white" />
                  ) : idx === 1 ? (
                    <SearchCheck className="w-10 h-10 text-white" />
                  ) : (
                    <Shield className="w-10 h-10 text-white" />
                  )
                }
              />
            ))}
          </CarouselRow>
        </div>
      </section>

      {/* Detailed Features Section */}
      <section id="features" className="py-32 bg-[#F9F9FA] text-center overflow-hidden">
        <div className="container mx-auto px-6">
          <h2
            className="text-4xl md:text-5xl font-bold mb-20 text-brand-dark"
          >
            {t("features.title")}
          </h2>
          <CarouselRow trackClassName="px-4 lg:px-0">
            {(
              t("features.items", { returnObjects: true }) as Array<{
                title: string;
                desc: string;
              }>
            ).map((feature, idx) => (
              <FeatureCard
                key={idx}
                title={feature.title}
                desc={feature.desc}
                className="shrink-0 snap-center w-[86%] sm:w-[68%] lg:w-auto h-[360px] lg:h-[380px]"
                icon={
                  idx === 0 ? (
                    <Box className="w-8 h-8" />
                  ) : idx === 1 ? (
                    <Search className="w-8 h-8" />
                  ) : (
                    <Ticket className="w-8 h-8" />
                  )
                }
              />
            ))}
          </CarouselRow>
          <Button
            variant="primary"
            size="lg"
            className="mt-16 rounded-xl px-16 py-5 bg-brand-brown shadow-xl font-bold tracking-wide"
          >
            {t("features.getStarted")}
          </Button>
        </div>
      </section>
    </>
  );
};
