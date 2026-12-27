"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { BRAND } from "@/config/brand";
import { MENU_CATEGORIES, MENU_ITEMS, MenuCategoryId } from "@/config/menu";

gsap.registerPlugin(ScrollTrigger);

interface MenuSectionProps {
  onOpenOrderModal: () => void;
}

export function MenuSection({ onOpenOrderModal }: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId>("combos");
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const activeCategoryMeta = useMemo(
    () => MENU_CATEGORIES.find((c) => c.id === activeCategory) ?? MENU_CATEGORIES[0],
    [activeCategory]
  );

  const filteredItems = useMemo(
    () => MENU_ITEMS.filter((item) => item.category === activeCategory),
    [activeCategory]
  );

  const featuredItem = filteredItems[0];

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !gridRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".menu-item-anim",
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.06,
          ease: "power2.out",
          clearProps: "transform",
        }
      );
    }, gridRef);

    return () => ctx.revert();
  }, [activeCategory]);

  return (
    <section
      id="menu"
      ref={sectionRef}
      className="relative overflow-hidden bg-obsidian-850 py-24 md:py-36"
    >
      {/* Top gold hairline */}
      <div className="gold-divider absolute inset-x-0 top-0" aria-hidden="true" />

      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        {/* Header */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-[10px] font-medium uppercase tracking-luxury text-gold-champagne">
              03 — The Menu
            </p>
            <h2 className="mt-4 font-serif text-[clamp(2.4rem,5.2vw,4.5rem)] font-light leading-[0.98] text-ivory">
              A TASTE OF SOMETHING
              <span className="mt-1 block italic text-gold-champagne">
                extraordinary.
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={BRAND.links.swiggy}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 bg-gold px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-obsidian transition-colors hover:bg-gold-champagne"
            >
              <span>Order on Swiggy</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <button
              onClick={onOpenOrderModal}
              className="inline-flex items-center gap-2 border border-gold/45 px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-champagne transition-colors hover:border-gold hover:bg-gold/10"
            >
              <span>All Platforms</span>
            </button>
          </div>
        </div>

        {/* Category Navigation Tabs (Swipeable on mobile) */}
        <div className="no-scrollbar mt-12 flex items-center gap-2 overflow-x-auto border-b border-ivory/10 pb-px md:mt-16 md:flex-wrap md:gap-x-7 md:gap-y-2 md:overflow-visible">
          {MENU_CATEGORIES.map((category) => {
            const isActive = category.id === activeCategory;
            return (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`relative shrink-0 whitespace-nowrap pb-4 pt-2 text-[11px] font-medium uppercase tracking-[0.22em] transition-colors ${
                  isActive ? "text-gold-champagne" : "text-ivory-muted hover:text-ivory"
                }`}
              >
                {category.label}
                <span
                  className={`absolute inset-x-0 bottom-0 h-[1.5px] bg-gradient-to-r from-gold-muted via-gold-champagne to-gold transition-transform duration-300 ${
                    isActive ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Category Subtitle */}
        <div className="mt-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <p className="font-serif text-lg italic text-ivory/70 md:text-xl">
            {activeCategoryMeta.subtitle}
          </p>
          <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-ivory-dim">
            <span className="inline-flex h-3 w-3 items-center justify-center border border-emerald-500/70">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            </span>
            <span>Pure Vegetarian Selection</span>
          </div>
        </div>

        {/* Active Menu Showcase */}
        <div
          ref={gridRef}
          className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14"
        >
          {/* Left Feature Photo Card */}
          {featuredItem && (
            <div className="menu-item-anim lg:col-span-5">
              <div className="sticky top-28 border border-gold/20 bg-obsidian-800 p-4 md:p-5">
                <div className="relative aspect-square w-full overflow-hidden bg-obsidian">
                  <Image
                    src={featuredItem.image.src}
                    alt={featuredItem.image.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover object-center transition-transform duration-700 hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/70 via-transparent to-transparent" />
                  <div className="absolute left-4 top-4 inline-flex items-center gap-1.5 border border-gold/45 bg-obsidian/75 px-3 py-1 text-[9px] uppercase tracking-[0.24em] text-gold-champagne backdrop-blur-sm">
                    <Sparkles className="h-3 w-3" />
                    <span>Featured</span>
                  </div>
                </div>

                <div className="mt-5 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-serif text-2xl font-light text-ivory md:text-3xl">
                      {featuredItem.name}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-ivory-muted">
                      {featuredItem.description}
                    </p>
                  </div>
                  {featuredItem.price ? (
                    <span className="shrink-0 font-serif text-2xl text-gold-champagne">
                      {featuredItem.price}
                    </span>
                  ) : null}
                </div>
              </div>
            </div>
          )}

          {/* Right Editorial Item List */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-ivory/10 border-t border-ivory/10">
              {filteredItems.map((item) => (
                <div
                  key={item.id}
                  className="menu-item-anim group flex flex-col gap-4 py-7 transition-colors hover:bg-ivory/[0.015] sm:flex-row sm:items-start sm:justify-between sm:px-3"
                >
                  <div className="flex items-start gap-4">
                    {/* Small thumbnail */}
                    <div className="relative h-16 w-16 shrink-0 overflow-hidden border border-gold/20 bg-obsidian">
                      <Image
                        src={item.image.src}
                        alt={item.image.alt}
                        fill
                        sizes="64px"
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </div>

                    <div className="max-w-lg">
                      <div className="flex flex-wrap items-center gap-2.5">
                        {/* Veg indicator */}
                        <span
                          className="inline-flex h-3 w-3 shrink-0 items-center justify-center border border-emerald-500/80"
                          title="Vegetarian"
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        </span>
                        <h4 className="font-serif text-xl font-normal text-ivory transition-colors group-hover:text-gold-champagne md:text-2xl">
                          {item.name}
                        </h4>
                        {item.isSignature && (
                          <span className="border border-gold/40 px-2 py-0.5 text-[9px] uppercase tracking-[0.2em] text-gold-champagne">
                            Signature
                          </span>
                        )}
                      </div>
                      <p className="mt-2 text-xs font-light leading-relaxed text-ivory-muted md:text-sm">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {/* Right Price or Live Swiggy Link */}
                  <div className="shrink-0 pl-20 sm:pl-4 sm:text-right">
                    {item.price ? (
                      <>
                        <div className="font-serif text-2xl text-gold-champagne">
                          {item.price}
                        </div>
                        <span className="text-[9px] uppercase tracking-[0.2em] text-ivory-dim">
                          Listed Price
                        </span>
                      </>
                    ) : (
                      <a
                        href={BRAND.links.swiggy}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 border border-gold/30 px-3 py-1.5 text-[9px] uppercase tracking-[0.2em] text-gold-champagne transition-colors hover:bg-gold hover:text-obsidian"
                      >
                        <span>{item.note ?? "View Price"}</span>
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Menu Verification Note & Full Menu CTA */}
            <div className="mt-10 flex flex-col justify-between gap-6 border border-gold/20 bg-obsidian/70 p-6 sm:flex-row sm:items-center md:p-8">
              <div className="max-w-md">
                <p className="text-[10px] uppercase tracking-[0.26em] text-gold-champagne">
                  Live Pricing Notice
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-ivory-muted">
                  Prices shown are verified from Auric Cafe&apos;s public Swiggy listing. Items without an indexed price link directly to live platform pricing so nothing is misrepresented. Taxes &amp; offers apply at checkout.
                </p>
              </div>
              <a
                href={BRAND.links.swiggy}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex shrink-0 items-center gap-2 border border-gold bg-gold/10 px-6 py-3.5 text-[10px] font-semibold uppercase tracking-[0.24em] text-gold-champagne transition-colors hover:bg-gold hover:text-obsidian"
              >
                <span>View Full Menu</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
