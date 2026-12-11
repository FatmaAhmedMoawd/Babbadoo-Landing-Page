'use client';

// From Uiverse.io by eslam-hany - https://uiverse.io/eslam-hany/nasty-zebra-54
// MIT License, Copyright (c) eslam-hany (Eslam Hany)

import React, { useState } from "react";
import styles from "./PartnerFeatureCard.module.css";

/**
 * Fill of the two corner shapes. One line to switch it: the site's light cream.
 * They sit at the card's corners at rest and grow to cover the card on hover.
 */
export const PARTNER_CARD_FILL = "#f7f1e7";

export const PartnerFeatureCard: React.FC<{
  title: string;
  desc: string;
  icon: React.ReactNode;
  fill?: string;
}> = ({ title, desc, icon, fill = PARTNER_CARD_FILL }) => {
  // No hover on touch, so a tap opens the card it lands on and a second tap closes it.
  const [isOpen, setIsOpen] = useState(false);

  return (
  <div
    data-card
    tabIndex={0}
    className={`${styles.card} ${isOpen ? styles.cardOpen : ""}`}
    style={{ "--partner-fill": fill } as React.CSSProperties}
    onPointerDown={(e) => {
      if (e.pointerType === "touch") setIsOpen((v) => !v);
    }}
    onKeyDown={(e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        setIsOpen((v) => !v);
      }
    }}
  >
    <div className={styles.inner}>
      <div className="w-20 h-20 rounded-3xl bg-gray-50 text-gray-700 flex items-center justify-center mb-8 shadow-sm">
        {icon}
      </div>
      <h3 className="text-2xl font-bold text-brand-dark font-cairo mb-4 leading-[1.4] md:leading-[1.3] text-center">
        {title}
      </h3>
      <p className="text-gray-600 leading-[1.8] md:leading-[1.7] font-cairo font-medium text-center text-lg">
        {desc}
      </p>
    </div>
  </div>
  );
};
