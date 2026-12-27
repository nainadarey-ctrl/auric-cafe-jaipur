"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { GALLERY_ITEMS } from "@/config/images";
import { useSmoothScroll } from "../providers/SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

export function GallerySection() {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const { pause, resume } = useSmoothScroll();

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".gallery-tile",
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 72%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (lightboxIdx === null) return;
    pause();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowRight")
        setLightboxIdx((i) => (i === null ? 0 : (i + 1) % GALLERY_ITEMS.length));
      if (e.key === "ArrowLeft")
        setLightboxIdx((i) =>
          i === null ? 0 : (i - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
        );
    };

    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      resume();
    };
  }, [lightboxIdx, pause, resume]);

  const activeItem = lightboxIdx !== null ? GALLERY_ITEMS[lightboxIdx] : null;

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="relative overflow-hidden bg-obsidian-850 py-24 md:py-36"
    >
      <div className="gold-divider absolute inset-x-0 top-0" aria-hidden="true" />

      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <div className="mb-14 flex flex-col justify-between gap-6 md:mb-20 md:flex-row md:items-end">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-luxury text-gold-champagne">
              05 — Visual Gallery
            </p>
            <h2 className="mt-4 font-serif text-[clamp(2.4rem,5.2vw,4.5rem)] font-light leading-[0.98] text-ivory">
              A study in <span className="italic text-gold-champagne">light &amp; flavour.</span>
            </h2>
          </div>
          <p className="max-w-xs text-xs leading-relaxed text-ivory-muted">
            Select any frame to view full-screen — warm twilight corners, artisanal bakes, and golden-hour pours at Malviya Nagar.
          </p>
        </div>

        {/* Asymmetric Editorial Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-12 md:gap-5">
          {GALLERY_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              onClick={() => setLightboxIdx(idx)}
              className={`gallery-tile group relative w-full min-h-[260px] overflow-hidden bg-obsidian-800 text-left focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold ${item.span}`}
              aria-label={`Open gallery image: ${item.title}`}
            >
              <Image
                src={item.image.src}
                alt={item.image.alt}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 45vw"
                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
              />
              {/* Dark overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-obsidian/15 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-95" />

              {/* Expand corner badge */}
              <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center border border-gold/40 bg-obsidian/50 text-gold-champagne opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100">
                <Expand className="h-3.5 w-3.5" />
              </span>

              {/* Gold caption */}
              <div className="absolute inset-x-0 bottom-0 p-5 md:p-6">
                <p className="text-[9px] uppercase tracking-[0.28em] text-gold-champagne">
                  {item.category}
                </p>
                <p className="mt-1 font-serif text-xl font-light text-ivory md:text-2xl">
                  {item.title}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      {activeItem && lightboxIdx !== null && (
        <div
          className="fixed inset-0 z-[95] flex items-center justify-center bg-obsidian/96 p-4 backdrop-blur-xl md:p-10"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setLightboxIdx(null)}
        >
          {/* Close */}
          <button
            onClick={() => setLightboxIdx(null)}
            aria-label="Close lightbox"
            className="absolute right-5 top-5 z-10 flex h-11 w-11 items-center justify-center border border-gold/35 bg-obsidian/70 text-ivory transition-colors hover:border-gold hover:text-gold-champagne"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Counter */}
          <div className="absolute left-6 top-7 text-[11px] uppercase tracking-[0.28em] text-gold-champagne">
            0{lightboxIdx + 1} / 0{GALLERY_ITEMS.length}
          </div>

          {/* Prev */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((lightboxIdx - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
            }}
            aria-label="Previous image"
            className="absolute left-4 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-ivory/20 bg-obsidian/65 text-ivory transition-colors hover:border-gold hover:text-gold-champagne md:left-8"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          {/* Next */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((lightboxIdx + 1) % GALLERY_ITEMS.length);
            }}
            aria-label="Next image"
            className="absolute right-4 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-ivory/20 bg-obsidian/65 text-ivory transition-colors hover:border-gold hover:text-gold-champagne md:right-8"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          {/* Image Stage */}
          <div
            className="relative flex max-h-[82vh] w-full max-w-5xl flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-[68vh] w-full">
              <Image
                src={activeItem.image.src}
                alt={activeItem.image.alt}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </div>
            <div className="mt-5 text-center">
              <p className="text-[10px] uppercase tracking-[0.28em] text-gold-champagne">
                {activeItem.category}
              </p>
              <p className="mt-1 font-serif text-2xl italic text-ivory">
                {activeItem.title}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
