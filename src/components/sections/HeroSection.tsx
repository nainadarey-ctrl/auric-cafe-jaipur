"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { BRAND } from "@/config/brand";
import { IMAGES } from "@/config/images";
import { MagneticButton } from "../ui/MagneticButton";
import { CoffeePourAnimation } from "../ui/CoffeePourAnimation";
import { useSmoothScroll } from "../providers/SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  ready: boolean;
  onOpenOrderModal: () => void;
}

export function HeroSection({ ready, onOpenOrderModal }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!ready || prefersReduced) return;

    const ctx = gsap.context(() => {
      // Staggered hero headline & CTA entrance
      gsap.fromTo(
        ".hero-stagger",
        { y: 38, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.05,
          stagger: 0.11,
          ease: "power3.out",
          delay: 0.08,
        }
      );

      // Slow cinematic Ken Burns zoom on background
      gsap.fromTo(
        bgRef.current,
        { scale: 1.12 },
        {
          scale: 1.02,
          duration: 14,
          ease: "sine.out",
        }
      );

      // Scroll-linked subtle parallax out of hero
      gsap.to(bgRef.current, {
        yPercent: 16,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(contentRef.current, {
        y: -56,
        opacity: 0.25,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [ready]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden bg-obsidian px-6 pb-20 pt-28"
    >
      {/* Background Cinematic Photography */}
      <div
        ref={bgRef}
        className="pointer-events-none absolute inset-0 h-full w-full will-change-transform"
      >
        <Image
          src={IMAGES.hero.src}
          alt={IMAGES.hero.alt}
          fill
          priority
          sizes="100vw"
          quality={90}
          className="object-cover object-center opacity-70"
        />
      </div>

      {/* Layered dark luxury vignette gradients */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-obsidian/70 via-obsidian/35 to-obsidian"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(8,8,8,0.08)_0%,rgba(8,8,8,0.58)_68%,rgba(8,8,8,0.92)_100%)]"
        aria-hidden="true"
      />

      {/* Foreground Editorial Content */}
      <div
        ref={contentRef}
        className="relative z-10 mx-auto flex max-w-5xl flex-col items-center text-center will-change-transform"
      >
        {/* Animated Luxury Coffee / Chai Pouring Emblem */}
        <CoffeePourAnimation className="hero-stagger mb-3" />

        {/* Eyebrow Location Label */}
        <div className="hero-stagger mb-5 inline-flex items-center gap-4">
          <span className="h-px w-8 bg-gold/60 md:w-12" />
          <span className="text-[10px] font-medium uppercase tracking-[0.34em] text-gold-champagne md:text-[11px]">
            Malviya Nagar • Jaipur
          </span>
          <span className="h-px w-8 bg-gold/60 md:w-12" />
        </div>

        {/* Display Headline */}
        <h1 className="hero-stagger font-serif text-[clamp(2.9rem,8vw,6.8rem)] font-light leading-[0.94] tracking-[-0.015em] text-ivory">
          WHERE MOMENTS
          <span className="mt-1 block italic text-gold-metallic">
            TURN GOLDEN.
          </span>
        </h1>

        {/* Supporting Copy */}
        <p className="hero-stagger mt-7 max-w-xl text-sm font-light leading-relaxed tracking-wide text-ivory/75 md:mt-8 md:text-base">
          An experience beyond the ordinary. Discover handcrafted coffee, bold Italian &amp; continental flavours, rooftop dusk lights, and evenings worth remembering at {BRAND.name}.
        </p>

        {/* Action Buttons */}
        <div className="hero-stagger mt-10 flex flex-col items-center gap-4 sm:flex-row sm:gap-5">
          <MagneticButton
            onClick={() => scrollTo("#menu", { offset: -64, duration: 1.25 })}
            className="group relative inline-flex w-full min-w-[210px] items-center justify-center gap-2 overflow-hidden bg-gold px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.24em] text-obsidian transition-colors hover:bg-gold-champagne sm:w-auto"
          >
            <span>Explore Menu</span>
          </MagneticButton>

          <MagneticButton
            onClick={onOpenOrderModal}
            className="group inline-flex w-full min-w-[210px] items-center justify-center gap-2 border border-gold/55 bg-obsidian/45 px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-champagne backdrop-blur-md transition-all duration-300 hover:border-gold-champagne hover:bg-gold/15 sm:w-auto"
          >
            <span>Order Online</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </MagneticButton>
        </div>

        {/* Direct Swiggy shortcut text */}
        <div className="hero-stagger mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[10px] uppercase tracking-[0.24em] text-ivory-muted">
          <a
            href={BRAND.links.swiggy}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-link-gold transition-colors hover:text-gold-champagne"
          >
            Direct on Swiggy ↗
          </a>
          <span className="h-1 w-1 rounded-full bg-gold/40" aria-hidden="true" />
          <a
            href="#story"
            onClick={(e) => {
              e.preventDefault();
              scrollTo("#story", { offset: -64 });
            }}
            className="nav-link-gold transition-colors hover:text-gold-champagne"
          >
            Discover Auric
          </a>
        </div>
      </div>

      {/* Bottom Metadata Bar + Scroll Indicator */}
      <div className="absolute inset-x-0 bottom-7 z-10 mx-auto flex max-w-[1440px] items-end justify-between px-6 md:px-10 lg:px-14">
        <div className="hidden text-[10px] uppercase tracking-[0.26em] text-ivory-dim md:block">
          {BRAND.hours.days} • {BRAND.hours.display}
        </div>

        <button
          onClick={() => scrollTo("#story", { offset: -64 })}
          className="group mx-auto flex flex-col items-center gap-3 text-[9px] uppercase tracking-[0.34em] text-gold-champagne/80 transition-colors hover:text-gold-champagne md:mx-0"
          aria-label="Scroll to Our Story"
        >
          <span>Scroll</span>
          <span className="relative flex h-12 w-px overflow-hidden bg-gold/20">
            <span className="h-full w-full animate-scroll-line bg-gold-champagne" />
          </span>
          <ArrowDown className="h-3 w-3 opacity-70 transition-transform duration-300 group-hover:translate-y-0.5" />
        </button>

        <div className="hidden text-right text-[10px] uppercase tracking-[0.26em] text-ivory-dim md:block">
          26.8544° N, 75.8058° E
        </div>
      </div>
    </section>
  );
}
