'use client';

import React from "react";
import { useTranslation } from "react-i18next";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { Button, Logo } from "@/shared/ui/Common";
import { cn } from "@/shared/lib/utils";
import { LanguageSwitcher } from "./LanguageSwitcher";

interface NavbarProps {
  isScrolled: boolean;
  onMenuOpen: () => void;
  isMenuOpen: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ 
  isScrolled, 
  onMenuOpen, 
  isMenuOpen 
}) => {
  const { t } = useTranslation();
  const pathname = usePathname();
  const isPartnerPage = pathname === "/partner";

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-[60] px-4 sm:px-6 md:px-12 flex items-center justify-between gap-4 py-3 border-b border-white/10",
        isPartnerPage ? "bg-[#4E5A61]" : "bg-[#5A3408]",
        isScrolled ? "shadow-2xl" : "shadow-lg",
      )}
    >
      <Link href="/" aria-label={t("nav.home", "Babbadoo")} className="shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 rounded-lg">
        <Logo />
      </Link>

      {!isPartnerPage && (
        <nav className="hidden lg:flex items-center gap-4 xl:gap-8 text-white font-bold uppercase tracking-[0.15em] font-cairo text-[20px]">
          <button
            onClick={() => scrollTo("features")}
            className="group relative px-4 py-3 min-h-[44px] hover:text-brand-light active:scale-95 drop-shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-dark rounded-xl"
          >
            {t("nav.features")}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-4 bottom-[7px] h-[2.5px] origin-center scale-x-0 rounded-full bg-[#F7F1E7] transition-transform duration-300 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100"
            />
          </button>
          <button
            onClick={() => scrollTo("how-it-works")}
            className="group relative px-4 py-3 min-h-[44px] hover:text-brand-light active:scale-95 drop-shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-dark rounded-xl"
          >
            {t("nav.howItWorks")}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-4 bottom-[7px] h-[2.5px] origin-center scale-x-0 rounded-full bg-[#F7F1E7] transition-transform duration-300 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100"
            />
          </button>
          <button
            onClick={() => scrollTo("contact")}
            className="group relative px-4 py-3 min-h-[44px] hover:text-brand-light active:scale-95 drop-shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-dark rounded-xl"
          >
            {t("nav.contact")}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-4 bottom-[7px] h-[2.5px] origin-center scale-x-0 rounded-full bg-[#F7F1E7] transition-transform duration-300 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100"
            />
          </button>
        </nav>
      )}

      <div className="flex items-center gap-4">
        <LanguageSwitcher emphasis={isPartnerPage} className="hidden lg:flex" />
        {isPartnerPage ? (
          <Link href="/login">
            <Button
              variant="primary"
              size="sm"
              className="hidden sm:inline-flex rounded-lg px-8 bg-[#D38842] text-white hover:bg-[#b07032] border-none font-bold transition-all shadow-lg shadow-[#D38842]/20"
            >
              {t("nav.login")}
            </Button>
          </Link>
        ) : (
          <Link href="/partner">
            <Button
              variant="outline"
              size="sm"
              className="hidden sm:inline-flex rounded-md px-6 border-white/40 hover:bg-white hover:text-brand-dark transition-all text-white"
            >
              {t("nav.join")}
            </Button>
          </Link>
        )}

        {/* Mobile Menu Button */}
        <div className="flex items-center gap-2 sm:gap-3 lg:hidden shrink-0">
          <LanguageSwitcher emphasis={isPartnerPage} className="scale-90 origin-right rtl:origin-left sm:scale-100" />
          <button
            aria-label={t("nav.openMenu", "Open menu")}
            onClick={onMenuOpen}
            className="w-10 h-10 sm:w-12 sm:h-12 flex flex-col items-center justify-center text-white bg-white/10 backdrop-blur-md rounded-xl sm:rounded-2xl border border-white/20 active:scale-90 transition-all shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-dark gap-[4px] px-0"
          >
            <span 
              className={cn(
                "w-5 sm:w-6 h-[2px] bg-white transition-all duration-300 rounded-full",
                isMenuOpen && "rotate-45 translate-y-[6px]"
              )} 
            />
            <span 
              className={cn(
                "w-5 sm:w-6 h-[2px] bg-white transition-all duration-300 rounded-full",
                isMenuOpen && "opacity-0"
              )} 
            />
            <span 
              className={cn(
                "w-5 sm:w-6 h-[2px] bg-white transition-all duration-300 rounded-full",
                isMenuOpen && "-rotate-45 -translate-y-[6px]"
              )} 
            />
          </button>
        </div>
      </div>
    </header>
  );
};
