'use client';

// From Uiverse.io by Gaurav-WebDev - https://uiverse.io/Gaurav-WebDev/curly-lionfish-2
// MIT License, Copyright (c) Gaurav-WebDev (Gaurav Sharma)

import React from "react";
import styles from "./FeatureCard.module.css";

/**
 * Colour of the shape that rises on hover. One line to switch it:
 * the hero brown #854d0e, or the dark face of the reasons cards #3d2b1f.
 */
export const FEATURE_CARD_FILL = "#854d0e";

export const FeatureCard: React.FC<{
  title: string;
  desc: string;
  icon: React.ReactNode;
  fill?: string;
  className?: string;
}> = ({ title, desc, icon, fill = FEATURE_CARD_FILL, className = "" }) => (
  <div
    data-card
    className={`${styles.card} ${className}`}
    style={{ "--card-fill": fill, "--card-glow": `${fill}4a` } as React.CSSProperties}
  >
    <div className={styles.blob} aria-hidden="true" />
    <div className={styles.content}>
      <div className={styles.tile}>{icon}</div>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.desc}>{desc}</p>
    </div>
  </div>
);
