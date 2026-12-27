"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { IMAGES } from "@/config/images";

gsap.registerPlugin(ScrollTrigger);

export function ExperiencesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".exp-block").forEach((block) => {
        const textEls = block.querySelectorAll(".exp-reveal");
        const imgWrap = block.querySelector(".exp-img-wrap");
        const imgInner = block.querySelector(".exp-img-inner");

        if (textEls.length) {
          gsap.fromTo(
            textEls,
            { y: 34, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.9,
              stagger: 0.1,
              ease: "power3.out",
              scrollTrigger: { trigger: block, start: "top 75%" },
            }
          );
        }

        if (imgWrap) {
          gsap.fromTo(
            imgWrap,
            { clipPath: "inset(10% 0% 10% 0%)", opacity: 0.3 },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              opacity: 1,
              duration: 1.15,
              ease: "power3.out",
              scrollTrigger: { trigger: imgWrap, start: "top 82%" },
            }
          );
        }

        if (imgInner) {
          gsap.fromTo(
            imgInner,
            { scale: 1.12, yPercent: -4 },
            {
              scale: 1.12,
              yPercent: 4,
              ease: "none",
              scrollTrigger: {
                trigger: imgWrap || block,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative overflow-hidden bg-obsidian py-24 md:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        {/* Section Heading */}
        <div className="mb-20 flex flex-col justify-between gap-6 border-b border-ivory/10 pb-10 md:mb-28 md:flex-row md:items-end">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-luxury text-gold-champagne">
              02 — Signature Experience
            </p>
            <h2 className="mt-4 font-serif text-[clamp(2.4rem,5.2vw,4.5rem)] font-light leading-[0.98] text-ivory">
              Crafted for the <span className="italic text-gold-champagne">senses.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm font-light leading-relaxed text-ivory-muted">
            Three pillars shape every evening at Auric — the warmth of the room, the boldness of the table, and the company that makes you stay past last call.
          </p>
        </div>

        {/* 01 — THE AMBIENCE (Tall Left Image + Offset Right Editorial) */}
        <article className="exp-block mb-28 grid grid-cols-1 items-center gap-12 lg:mb-36 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <div className="exp-img-wrap group relative aspect-[3/4] w-full overflow-hidden bg-obsidian-800">
              <div className="exp-img-inner relative h-full w-full will-change-transform">
                <Image
                  src={IMAGES.experienceAmbience.src}
                  alt={IMAGES.experienceAmbience.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/60 via-transparent to-transparent" />
            </div>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <span className="exp-reveal font-serif text-5xl font-light italic text-gold/40 md:text-6xl">
              01
            </span>
            <p className="exp-reveal mt-3 text-[10px] uppercase tracking-[0.32em] text-gold-champagne">
              The Ambience
            </p>
            <h3 className="exp-reveal mt-4 font-serif text-3xl font-light leading-tight text-ivory md:text-5xl">
              Twilight skies &amp; <span className="italic">warm glow.</span>
            </h3>
            <p className="exp-reveal mt-6 text-sm font-light leading-[1.85] text-ivory/75 md:text-[15px]">
              Step off bustling Girdhar Marg into an intimate world of soft amber lighting, cozy indoor booths, and breezy rooftop evenings. Acoustic notes drift quietly as Jaipur cools after sunset.
            </p>
            <div className="exp-reveal mt-8 flex items-center gap-4 border-t border-gold/20 pt-6 text-[11px] uppercase tracking-[0.22em] text-ivory-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />
              <span>Rooftop Terrace • Indoor Lounge • Live Music Vibes</span>
            </div>
          </div>
        </article>

        {/* 02 — THE FLAVOURS (Widescreen Full Editorial Feature) */}
        <article className="exp-block mb-28 lg:mb-36">
          <div className="exp-img-wrap group relative aspect-[16/10] w-full overflow-hidden bg-obsidian-800 md:aspect-[16/8]">
            <div className="exp-img-inner relative h-full w-full will-change-transform">
              <Image
                src={IMAGES.experienceFlavours.src}
                alt={IMAGES.experienceFlavours.alt}
                fill
                sizes="100vw"
                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/25 to-transparent" />

            {/* Delicate gold corner brackets */}
            <span className="pointer-events-none absolute left-5 top-5 h-7 w-7 border-l border-t border-gold/60" />
            <span className="pointer-events-none absolute right-5 top-5 h-7 w-7 border-r border-t border-gold/60" />

            <div className="absolute inset-x-0 bottom-0 p-6 md:p-12">
              <span className="exp-reveal font-serif text-4xl font-light italic text-gold-champagne/80 md:text-5xl">
                02
              </span>
              <p className="exp-reveal mt-1 text-[10px] uppercase tracking-[0.32em] text-gold-champagne">
                The Flavours
              </p>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-12 md:items-end">
            <h3 className="exp-reveal font-serif text-3xl font-light leading-tight text-ivory md:col-span-6 md:text-5xl">
              Comfort meets <span className="italic text-gold-champagne">craving.</span>
            </h3>
            <p className="exp-reveal text-sm font-light leading-[1.85] text-ivory/75 md:col-span-6 md:text-[15px]">
              From blistered Kadhai Paneer Tikka and heart-shaped pizzas to velvety pink sauce pasta, smoky burgers, rich cold coffee, and warm molten brownies — every dish is crafted for generous tables and bold vegetarian palates.
            </p>
          </div>
        </article>

        {/* 03 — THE MOMENTS (Left Editorial + Right Portrait Frame) */}
        <article className="exp-block grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="order-2 lg:order-1 lg:col-span-5">
            <span className="exp-reveal font-serif text-5xl font-light italic text-gold/40 md:text-6xl">
              03
            </span>
            <p className="exp-reveal mt-3 text-[10px] uppercase tracking-[0.32em] text-gold-champagne">
              The Moments
            </p>
            <h3 className="exp-reveal mt-4 font-serif text-3xl font-light leading-tight text-ivory md:text-5xl">
              Where stories <span className="italic">begin.</span>
            </h3>
            <p className="exp-reveal mt-6 text-sm font-light leading-[1.85] text-ivory/75 md:text-[15px]">
              First coffee dates, birthday toasts, late-night friend reunions, and quiet solo journals — Auric isn’t just about what’s in your cup. It’s about the people sitting across from you and the memories pinned long after the evening ends.
            </p>
            <blockquote className="exp-reveal mt-8 border-l border-gold/55 pl-5 font-serif text-xl italic text-gold-champagne/90">
              “Some evenings are too warm to rush home from.”
            </blockquote>
          </div>

          <div className="relative order-1 lg:order-2 lg:col-span-6 lg:col-start-7">
            <div
              className="pointer-events-none absolute -left-4 -top-4 hidden h-full w-full border border-gold/25 md:block"
              aria-hidden="true"
            />
            <div className="exp-img-wrap group relative aspect-[3/4] w-full overflow-hidden bg-obsidian-800">
              <div className="exp-img-inner relative h-full w-full will-change-transform">
                <Image
                  src={IMAGES.experienceMoments.src}
                  alt={IMAGES.experienceMoments.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/55 via-transparent to-transparent" />
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
