'use client';

import React from "react";
import { useTranslation } from "react-i18next";
import { Facebook, Twitter, Instagram, Linkedin, Apple, Play } from "lucide-react";
import { Logo } from "@/shared/ui/Common";

const SOCIALS = [
  { Icon: Facebook, name: "Facebook" },
  { Icon: Twitter, name: "Twitter" },
  { Icon: Instagram, name: "Instagram" },
  { Icon: Linkedin, name: "LinkedIn" },
];

const FooterLink: React.FC<{ label: string }> = ({ label }) => (
  <li>
    <a
      href="#"
      className="text-white/85 hover:text-white text-[14.5px] leading-[30px] transition-colors"
    >
      {label}
    </a>
  </li>
);

/**
 * Footer, rebuilt to Fatma's reference: logo and a short line on the start side,
 * the link columns beside it, then a small centred copyright with the social row
 * under it. Tight vertical padding, store buttons stacked. Ground is the project's
 * original copper gradient; the download block is centred on mobile.
 */
export const Footer: React.FC = () => {
  const { t } = useTranslation();

  const columns: { title: string; links: string[] }[] = [
    {
      title: t("footer.company"),
      links: [
        t("footer.about"),
        t("footer.features"),
        t("footer.howItWorks"),
        t("footer.brandLogin"),
      ],
    },
    {
      title: t("footer.supportTitle"),
      links: [t("footer.helpCenter"), t("footer.terms"), t("footer.privacy")],
    },
  ];

  return (
    <footer
      id="contact"
      className="bg-[linear-gradient(180deg,#AC6D28_0%,#8F5B22_55%,#784818_100%)] text-white"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 pb-8 pt-11 lg:px-20 lg:pb-9 lg:pt-14">
        <div className="grid grid-cols-2 gap-x-6 gap-y-9 sm:gap-x-12 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-0">
          {/* Brand: logo, one short line, nothing else */}
          <div className="col-span-2 flex flex-col items-center text-center lg:col-span-5 lg:items-start lg:text-start">
            <div className="[&_img]:h-auto [&_img]:w-[168px]">
              <Logo variant="stacked" />
            </div>
            <p className="mt-4 max-w-[400px] text-balance text-[14px] leading-[24px] text-white/85">
              {t("footer.tagline")}
            </p>
          </div>

          {columns.map((col) => (
            <div
              key={col.title}
              className="col-span-1 flex flex-col items-start lg:col-span-2"
            >
              <h4 className="mb-2 text-[16px] font-semibold leading-[26px] text-white">
                {col.title}
              </h4>
              <ul>
                {col.links.map((label) => (
                  <FooterLink key={label} label={label} />
                ))}
              </ul>
            </div>
          ))}

          <div className="col-span-2 flex flex-col items-center text-center lg:col-span-3 lg:items-start lg:text-start">
            <h4 className="mb-2 text-[16px] font-semibold leading-[26px] text-white">
              {t("footer.download")}
            </h4>
            <div className="flex w-full max-w-[230px] flex-col gap-2.5">
              <button className="flex h-[40px] w-full items-center justify-center gap-2 rounded-md bg-white text-[12.5px] font-bold text-brand-dark transition-colors hover:bg-white/90">
                <Apple className="h-[15px] w-[15px]" fill="currentColor" />
                App Store
              </button>
              <button className="flex h-[40px] w-full items-center justify-center gap-2 rounded-md border border-white/45 text-[12.5px] font-bold text-white transition-colors hover:border-white">
                <Play className="h-[15px] w-[15px]" />
                Google Play
              </button>
            </div>
          </div>
        </div>

        <p
          className="mt-10 text-center text-[12px] leading-[20px] text-white/60"
          dir="ltr"
        >
          {t("footer.copyright")}
        </p>

        <div className="mt-4 flex items-center justify-center gap-7">
          {SOCIALS.map(({ Icon, name }) => (
            <a
              key={name}
              href="#"
              aria-label={name}
              className="text-white/80 transition-colors hover:text-white"
            >
              <Icon className="h-[19px] w-[19px]" strokeWidth={1.7} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};
