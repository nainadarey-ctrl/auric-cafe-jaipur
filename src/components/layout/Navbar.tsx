"use client";

import React, { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { BRAND, NAV_LINKS } from "@/config/brand";
import { AuricEmblem } from "../ui/AuricEmblem";
import { useSmoothScroll } from "../providers/SmoothScrollProvider";

interface NavbarProps {
  onOpenOrderModal: () => void;
}

export function Navbar({ onOpenOrderModal }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollTo, pause, resume } = useSmoothScroll();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      pause();
      document.body.style.overflow = "hidden";
    } else {
      resume();
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen, pause, resume]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    scrollTo(href === "#home" ? 0 : href, { offset: -64, duration: 1.15 });
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "border-b border-gold/15 bg-obsidian/80 py-3.5 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent py-6"
        }`}
      >
        <nav
          className="mx-auto flex max-w-[1440px] items-center justify-between px-6 md:px-10 lg:px-14"
          aria-label="Primary navigation"
        >
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, "#home")}
            className="group flex items-center gap-3 focus-visible:outline-none"
            aria-label="Auric Cafe Jaipur — Back to top"
          >
            <AuricEmblem className="h-8 w-8 transition-transform duration-500 group-hover:scale-105 md:h-9 md:w-9" />
            <div className="flex flex-col leading-none">
              <span className="font-serif text-xl font-medium tracking-[0.26em] text-ivory transition-colors group-hover:text-gold-champagne md:text-[22px]">
                {BRAND.shortName}
              </span>
              <span className="mt-1 text-[9px] uppercase tracking-[0.3em] text-gold/80">
                {BRAND.city}
              </span>
            </div>
          </a>

          {/* Desktop Links */}
          <ul className="hidden items-center gap-7 lg:flex xl:gap-9">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="nav-link-gold text-[11px] font-medium uppercase tracking-[0.22em] text-ivory/80 transition-colors hover:text-gold-champagne"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Right CTA & Mobile Trigger */}
          <div className="flex items-center gap-3 md:gap-4">
            <button
              onClick={onOpenOrderModal}
              className="group hidden items-center gap-2 border border-gold/55 bg-gold/5 px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.24em] text-gold-champagne transition-all duration-300 hover:bg-gold hover:text-obsidian sm:inline-flex"
            >
              <span>Order Online</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            <button
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              className="flex h-10 w-10 items-center justify-center border border-gold/30 text-ivory transition-colors hover:border-gold hover:text-gold-champagne lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Full-Screen Mobile Navigation Overlay */}
      <div
        className={`fixed inset-0 z-[55] flex flex-col justify-between bg-obsidian/98 px-8 pb-10 pt-28 backdrop-blur-2xl transition-all duration-500 lg:hidden ${
          mobileOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!mobileOpen}
      >
        {/* Top bar inside overlay */}
        <div className="absolute inset-x-0 top-0 flex items-center justify-between border-b border-gold/15 px-6 py-5">
          <div className="flex items-center gap-2.5">
            <AuricEmblem className="h-7 w-7" />
            <span className="font-serif text-lg tracking-[0.24em] text-ivory">
              {BRAND.shortName}
            </span>
          </div>
          <button
            onClick={() => setMobileOpen(false)}
            aria-label="Close mobile menu"
            className="flex h-10 w-10 items-center justify-center border border-gold/30 text-ivory"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <ul className="space-y-4">
          {NAV_LINKS.map((link, idx) => (
            <li
              key={link.href}
              className="border-b border-ivory/10 pb-3 transition-all duration-500"
              style={{
                transform: mobileOpen ? "translateY(0)" : "translateY(16px)",
                opacity: mobileOpen ? 1 : 0,
                transitionDelay: `${idx * 45}ms`,
              }}
            >
              <a
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="flex items-baseline justify-between font-serif text-3xl font-light tracking-wide text-ivory transition-colors hover:text-gold-champagne"
              >
                <span>{link.label}</span>
                <span className="font-sans text-[10px] tracking-[0.26em] text-gold/70">
                  0{idx + 1}
                </span>
              </a>
            </li>
          ))}
        </ul>

        <div className="space-y-4">
          <button
            onClick={() => {
              setMobileOpen(false);
              onOpenOrderModal();
            }}
            className="flex w-full items-center justify-center gap-2 bg-gold px-6 py-4 text-xs font-semibold uppercase tracking-[0.24em] text-obsidian"
          >
            <span>Order Online</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>

          <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-ivory-muted">
            <span>{BRAND.location.area}, {BRAND.city}</span>
            <a href={BRAND.contact.phoneHref} className="text-gold-champagne">
              {BRAND.contact.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
