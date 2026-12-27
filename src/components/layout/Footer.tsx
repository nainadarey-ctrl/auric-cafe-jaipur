"use client";

import React from "react";
import { ArrowUp, ArrowUpRight, Instagram, MapPin, Phone } from "lucide-react";
import { BRAND, NAV_LINKS } from "@/config/brand";
import { AuricEmblem } from "../ui/AuricEmblem";
import { useSmoothScroll } from "../providers/SmoothScrollProvider";

interface FooterProps {
  onOpenOrderModal: () => void;
}

export function Footer({ onOpenOrderModal }: FooterProps) {
  const { scrollTo } = useSmoothScroll();

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    scrollTo(href === "#home" ? 0 : href, { offset: -64, duration: 1.2 });
  };

  return (
    <footer className="relative overflow-hidden border-t border-gold/20 bg-obsidian">
      {/* Subtle top ambient gold glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-44 w-[60vw] -translate-x-1/2 rounded-full bg-gold/5 blur-3xl"
        aria-hidden="true"
      />

      {/* Pre-footer Ordering Strip */}
      <div className="relative border-b border-ivory/10">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-8 px-6 py-16 md:flex-row md:items-center md:px-10 lg:px-14 lg:py-20">
          <div className="max-w-xl">
            <p className="text-[10px] uppercase tracking-luxury text-gold-champagne">
              Delivered Across Jaipur
            </p>
            <h3 className="mt-3 font-serif text-3xl font-light text-ivory md:text-5xl">
              Craving Auric <span className="italic text-gold-champagne">tonight?</span>
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-ivory-muted">
              From heart-shaped pizzas and creamy pasta to chilled coffee combos — order straight from our Malviya Nagar kitchen.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={BRAND.links.swiggy}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 bg-gold px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-obsidian transition-colors hover:bg-gold-champagne"
            >
              <span>Order on Swiggy</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <button
              onClick={onOpenOrderModal}
              className="inline-flex items-center gap-2 border border-gold/45 px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-champagne transition-colors hover:border-gold hover:bg-gold/10"
            >
              <span>Zomato & More</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="relative mx-auto max-w-[1440px] px-6 py-16 md:px-10 lg:px-14 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <a
              href="#home"
              onClick={(e) => handleLink(e, "#home")}
              className="inline-flex items-center gap-3"
            >
              <AuricEmblem className="h-10 w-10" />
              <div>
                <div className="font-serif text-2xl tracking-[0.26em] text-ivory">
                  {BRAND.shortName}
                </div>
                <div className="text-[9px] uppercase tracking-[0.32em] text-gold">
                  Cafe • {BRAND.city}
                </div>
              </div>
            </a>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-ivory-muted">
              A contemporary café sanctuary in Malviya Nagar where warm lights, comforting Italian & continental plates, and unhurried conversations come together.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={BRAND.links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center border border-ivory/15 text-ivory-muted transition-colors hover:border-gold hover:text-gold-champagne"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={BRAND.links.district}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center border border-ivory/15 px-4 text-[10px] uppercase tracking-[0.2em] text-ivory-muted transition-colors hover:border-gold hover:text-gold-champagne"
              >
                District
              </a>
              <a
                href={BRAND.links.swiggy}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center border border-ivory/15 px-4 text-[10px] uppercase tracking-[0.2em] text-ivory-muted transition-colors hover:border-gold hover:text-gold-champagne"
              >
                Swiggy
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h4 className="mb-5 text-[10px] font-semibold uppercase tracking-luxury text-gold-champagne">
              Explore
            </h4>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLink(e, link.href)}
                    className="nav-link-gold inline-block text-sm text-ivory-muted transition-colors hover:text-ivory"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Visit */}
          <div className="lg:col-span-4">
            <h4 className="mb-5 text-[10px] font-semibold uppercase tracking-luxury text-gold-champagne">
              Visit Us
            </h4>
            <div className="space-y-4 text-sm text-ivory-muted">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <div>
                  <p className="text-ivory">{BRAND.location.addressLine1}</p>
                  <p>{BRAND.location.addressLine2}</p>
                  <p>{BRAND.location.cityStatePin}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-gold" />
                <a
                  href={BRAND.contact.phoneHref}
                  className="text-ivory transition-colors hover:text-gold-champagne"
                >
                  {BRAND.contact.phoneDisplay}
                </a>
              </div>
              <div className="border-t border-ivory/10 pt-4 text-xs">
                <span className="uppercase tracking-[0.2em] text-gold/80">
                  {BRAND.hours.days}
                </span>
                <p className="mt-1 text-ivory">{BRAND.hours.display}</p>
              </div>
            </div>
          </div>

          {/* Back to top */}
          <div className="flex flex-col items-start justify-between lg:col-span-2 lg:items-end">
            <button
              onClick={() => scrollTo(0, { duration: 1.4 })}
              className="group flex flex-col items-center gap-3 text-[10px] uppercase tracking-luxury text-ivory-muted transition-colors hover:text-gold-champagne"
              aria-label="Scroll back to top"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 transition-all duration-300 group-hover:border-gold-champagne group-hover:bg-gold/10">
                <ArrowUp className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
              </span>
              <span>Top</span>
            </button>
          </div>
        </div>

        {/* Oversized Editorial Statement */}
        <div className="mt-20 border-t border-ivory/10 pt-10">
          <div className="gold-divider mb-10 opacity-60" />
          <p className="select-none text-center font-serif text-[clamp(2.8rem,9.2vw,8.6rem)] font-light leading-[0.9] tracking-[-0.02em] text-ivory/[0.08] transition-colors duration-700 hover:text-gold/[0.16]">
            STAY A LITTLE <span className="italic">LONGER.</span>
          </p>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-ivory/10 pt-6 text-[11px] uppercase tracking-[0.18em] text-ivory-dim sm:flex-row">
          <p>© {new Date().getFullYear()} {BRAND.name} {BRAND.city}. All rights reserved.</p>
          <p className="text-center sm:text-right">
            Editorial visuals shown where original café photography awaits replacement.
          </p>
        </div>
      </div>
    </footer>
  );
}
