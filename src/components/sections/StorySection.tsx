"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BRAND } from "@/config/brand";
import { IMAGES } from "@/config/images";

gsap.registerPlugin(ScrollTrigger);

export function StorySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const imageInnerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Gold hairline drawing
      gsap.fromTo(
        lineRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.1,
          ease: "power3.inOut",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 78%",
          },
        }
      );

      // Text staggered reveal
      gsap.fromTo(
        ".story-reveal",
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.95,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 72%",
          },
        }
      );

      // Clip-path editorial image reveal
      gsap.fromTo(
        imageWrapRef.current,
        { clipPath: "inset(14% 0% 14% 0%)", opacity: 0.2 },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          opacity: 1,
          duration: 1.25,
          ease: "power3.out",
          scrollTrigger: {
            trigger: imageWrapRef.current,
            start: "top 80%",
          },
        }
      );

      // Parallax drift on image
      gsap.fromTo(
        imageInnerRef.current,
        { yPercent: -6, scale: 1.12 },
        {
          yPercent: 6,
          scale: 1.12,
          ease: "none",
          scrollTrigger: {
            trigger: imageWrapRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="story"
      ref={sectionRef}
      className="relative overflow-hidden bg-obsidian-850 py-24 md:py-36"
    >
      {/* Subtle architectural background wordmark */}
      <div
        className="pointer-events-none absolute -right-12 top-24 select-none font-serif text-[clamp(7rem,18vw,17rem)] italic leading-none text-ivory/[0.02]"
        aria-hidden="true"
      >
        Auric
      </div>

      <div className="relative mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        {/* Top editorial index */}
        <div className="mb-14 flex items-center gap-5">
          <span className="text-[10px] font-medium uppercase tracking-luxury text-gold-champagne">
            01 — Our Story
          </span>
          <div
            ref={lineRef}
            className="h-px flex-1 origin-left bg-gradient-to-r from-gold/55 via-gold/20 to-transparent"
          />
        </div>

        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Asymmetric Editorial Copy */}
          <div className="lg:col-span-6 lg:pr-8">
            <h2 className="story-reveal font-serif text-[clamp(2.5rem,5.4vw,4.7rem)] font-light leading-[0.98] tracking-[-0.015em] text-ivory">
              MORE THAN JUST
              <span className="mt-1 block italic text-gold-champagne">
                A CAFE.
              </span>
            </h2>

            <p className="story-reveal mt-4 text-[11px] uppercase tracking-[0.28em] text-gold/80">
              An Experience To Remember
            </p>

            <div className="story-reveal mt-9 space-y-5 text-sm font-light leading-[1.85] text-ivory/75 md:text-[15px]">
              <p>
                Some places are remembered for their flavours. Others for the moments they quietly hold onto. Tucked off Girdhar Marg near World Trade Park, Auric brings together atmosphere, taste, and unhurried evenings designed to linger.
              </p>
              <p>
                From sunlit coffee catch-ups over roasted espresso and crisp garlic bread to rooftop dusk sessions glowing with warm lights, every table at Auric is framed for conversation, comfort, and celebration.
              </p>
            </div>

            {/* Editorial Highlights Grid */}
            <div className="story-reveal mt-12 grid grid-cols-2 gap-6 border-t border-gold/20 pt-8">
              <div>
                <div className="font-serif text-3xl text-gold-champagne md:text-4xl">
                  12<span className="text-xl italic text-gold/80">hrs</span>
                </div>
                <p className="mt-1.5 text-[10px] uppercase tracking-[0.22em] text-ivory-muted">
                  Open Daily • 11 AM – 11 PM
                </p>
              </div>
              <div>
                <div className="font-serif text-3xl text-gold-champagne md:text-4xl">
                  100<span className="text-xl italic text-gold/80">%</span>
                </div>
                <p className="mt-1.5 text-[10px] uppercase tracking-[0.22em] text-ivory-muted">
                  Vegetarian Kitchen Options
                </p>
              </div>
            </div>

            <div className="story-reveal mt-8 flex flex-wrap gap-2">
              {BRAND.highlights.map((item) => (
                <span
                  key={item}
                  className="border border-gold/25 bg-obsidian/60 px-3.5 py-1.5 text-[10px] uppercase tracking-[0.18em] text-ivory/75"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Right Editorial Photography */}
          <div className="relative lg:col-span-6">
            {/* Decorative gold hairline offset frame */}
            <div
              className="pointer-events-none absolute -bottom-4 -right-4 hidden h-full w-full border border-gold/25 md:block"
              aria-hidden="true"
            />

            <div
              ref={imageWrapRef}
              className="relative aspect-[3/4] w-full overflow-hidden bg-obsidian-800"
            >
              <div ref={imageInnerRef} className="relative h-full w-full will-change-transform">
                <Image
                  src={IMAGES.storyInterior.src}
                  alt={IMAGES.storyInterior.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                />
              </div>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/70 via-transparent to-transparent" />

              {/* Bottom caption plate */}
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 md:p-8">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.28em] text-gold-champagne">
                    Sector 5 • Malviya Nagar
                  </p>
                  <p className="mt-1 font-serif text-xl italic text-ivory">
                    Warm shadows &amp; quiet luxury.
                  </p>
                </div>
                <span className="border border-gold/35 bg-obsidian/65 px-2.5 py-1 text-[9px] uppercase tracking-[0.2em] text-ivory-muted backdrop-blur-sm">
                  Jaipur
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
