'use client';

import React from "react";
import styles from "./StepCard.module.css";

/**
 * Step card for «كيف يعمل» and «كيف سنعمل معًا». Plain card, her copy and image.
 * The partner page keeps its small lift on hover; the landing cards have no hover.
 */
export const StepCard: React.FC<{
  title: string;
  desc: string;
  image: string;
  imageFit?: "cover" | "contain";
  variant?: "landing" | "partner";
}> = ({ title, desc, image, imageFit = "cover", variant = "landing" }) => (
  <div
    data-card
    className={`${styles.card} ${variant === "partner" ? styles.partner : ""}`}
  >
    <div className={styles.media}>
      <img
        src={image}
        alt={title}
        className={styles.image}
        style={{ objectFit: imageFit }}
        referrerPolicy="no-referrer"
      />
    </div>
    <h3 className={styles.title}>{title}</h3>
    <p className={styles.desc}>{desc}</p>
  </div>
);
