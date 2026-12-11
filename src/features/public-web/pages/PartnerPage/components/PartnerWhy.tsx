'use client';

import React from "react";
import { useTranslation } from "react-i18next";
import { DollarSign, Gift, Percent, CircleDollarSign } from "lucide-react";
import { WhyCard } from "./WhyCard";

export const PartnerWhy: React.FC = () => {
  const { t } = useTranslation();

  const reasons = [
    {
      icon: DollarSign,
      title: t("partner.w1_title"),
      desc: t("partner.w1_desc"),
    },
    {
      icon: Gift,
      title: t("partner.w2_title"),
      desc: t("partner.w2_desc"),
    },
    {
      icon: Percent,
      title: t("partner.w3_title"),
      desc: t("partner.w3_desc"),
    },
    {
      icon: CircleDollarSign,
      title: t("partner.w4_title"),
      desc: t("partner.w4_desc"),
    },
  ];

  return (
    <section id="why" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-brand-dark font-cairo mb-4">
            {t("partner.whyTitle")}
          </h2>
          <p className="text-xl text-gray-400 font-cairo">
            {t("partner.whySubtitle")}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto px-4 md:px-0">
          {reasons.map((reason, idx) => {
            const Icon = reason.icon;
            return (
              <WhyCard
                key={idx}
                title={reason.title}
                desc={reason.desc}
                icon={<Icon className="w-10 h-10" />}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
};
