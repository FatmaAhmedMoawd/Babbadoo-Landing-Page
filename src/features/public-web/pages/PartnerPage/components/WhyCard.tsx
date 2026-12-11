'use client';

// From Uiverse.io by gharsh11032000 - https://uiverse.io/gharsh11032000/proud-mule-57
// MIT License, Copyright (c) gharsh11032000 (Gharsh11032000 / Harsh Gupta)

import React, { useState } from "react";
import styles from "./WhyCard.module.css";

/**
 * Gradient of the bar that grows across the card on hover. One line to switch it.
 * Built from the site's own browns and copper, so the cream text stays readable.
 */
export const WHY_CARD_GRADIENT =
  "linear-gradient(-45deg, #c08434 0%, #854d0e 55%, #5a3408 100%)";

export const WhyCard: React.FC<{
  title: string;
  desc: string;
  icon: React.ReactNode;
  gradient?: string;
}> = ({ title, desc, icon, gradient = WHY_CARD_GRADIENT }) => {
  // No hover on touch, so a tap opens the card and a second tap closes it.
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      data-card
      tabIndex={0}
      className={`${styles.card} ${isOpen ? styles.cardOpen : ""}`}
      style={{ "--why-gradient": gradient } as React.CSSProperties}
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
      <div className={styles.fill} aria-hidden="true" />
      <div className={styles.inner}>
        <div className={styles.tile}>{icon}</div>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.desc}>{desc}</p>
      </div>
    </div>
  );
};
