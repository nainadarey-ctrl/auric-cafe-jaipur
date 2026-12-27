"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MEMORIES_POLAROIDS } from "@/config/images";

gsap.registerPlugin(ScrollTrigger);

export function MemoriesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isFine = window.matchMedia("(pointer: fine)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".memory-polaroid",
        { y: 48, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 72%",
          },
        }
      );
    }, sectionRef);

    // Subtle pointer parallax on desktop Polaroid cards
    const handleMove = (e: PointerEvent) => {
      if (!isFine || !sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      if (e.clientY < rect.top - 100 || e.clientY > rect.bottom + 100) return;

      const normX = (e.clientX / window.innerWidth - 0.5) * 2;
      const normY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;

      cardsRef.current.forEach((card, idx) => {
        if (!card) return;
        const depth = MEMORIES_POLAROIDS[idx].depth;
        const baseRot = MEMORIES_POLAROIDS[idx].rotate;
        const baseOffset = MEMORIES_POLAROIDS[idx].offsetY;
        card.style.transform = `translate3d(${normX * depth * 0.55}px, ${baseOffset + normY * depth * 0.35}px, 0) rotate(${baseRot + normX * 1.6}deg)`;
      });
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", handleMove);
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="memories"
      ref={sectionRef}
      className="relative overflow-hidden bg-obsidian py-24 md:py-36"
    >
      {/* Ambient gold radial warmth */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[38rem] w-[38rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/[0.045] blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <div className="mx-auto mb-16 max-w-2xl text-center md:mb-24">
          <p className="text-[10px] font-medium uppercase tracking-luxury text-gold-champagne">
            04 — The Memories Wall
          </p>
          <h2 className="mt-4 font-serif text-[clamp(2.4rem,5.2vw,4.5rem)] font-light leading-[0.98] text-ivory">
            COLLECT MOMENTS.
            <span className="mt-1 block italic text-gold-champagne">
              Not just memories.
            </span>
          </h2>
          <p className="mt-5 text-sm font-light leading-relaxed text-ivory-muted md:text-[15px]">
            Inspired by the shared warmth of every evening table — little frames of laughter, coffee steam, and golden skies worth keeping.
          </p>
        </div>

        {/* Mobile Horizontal Swipeable Carousel / Desktop Floating Wall */}
        <div className="no-scrollbar -mx-6 flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 pb-8 md:mx-0 md:grid md:grid-cols-3 md:gap-8 md:overflow-visible md:px-0 lg:grid-cols-5 lg:gap-5 lg:py-8">
          {MEMORIES_POLAROIDS.map((polaroid, idx) => (
            <div
              key={polaroid.id}
              ref={(el) => {
                cardsRef.current[idx] = el;
              }}
              className="memory-polaroid group w-[72vw] shrink-0 snap-center transition-all duration-500 ease-out hover:!z-20 hover:!rotate-0 hover:!scale-105 sm:w-[44vw] md:w-auto"
              style={{
                transform: `translate3d(0, ${polaroid.offsetY}px, 0) rotate(${polaroid.rotate}deg)`,
              }}
            >
              <div className="border border-gold/25 bg-[#141311] p-3 pb-7 shadow-[0_24px_60px_rgba(0,0,0,0.65)] transition-colors duration-300 group-hover:border-gold/65">
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-obsidian">
                  <Image
                    src={polaroid.image.src}
                    alt={polaroid.image.alt}
                    fill
                    sizes="(max-width: 768px) 75vw, (max-width: 1024px) 33vw, 20vw"
                    className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gold/[0.04] mix-blend-color" />
                </div>

                {/* Handwritten-style gold caption */}
                <div className="mt-4 text-center">
                  <p className="font-serif text-lg italic leading-snug text-gold-champagne">
                    “{polaroid.caption}”
                  </p>
                  <p className="mt-1.5 text-[9px] uppercase tracking-[0.26em] text-ivory-dim">
                    {polaroid.date}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-6 text-center text-[10px] uppercase tracking-[0.24em] text-ivory-dim md:hidden">
          Swipe to explore more frames →
        </p>
      </div>
    </section>
  );
}
