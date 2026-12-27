"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const innerRef = useRef<SVGPathElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const subRef = useRef<HTMLDivElement>(null);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setHidden(true);
      onComplete();
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          setHidden(true);
          onComplete();
        },
      });

      const outerLen = pathRef.current?.getTotalLength() ?? 200;
      const innerLen = innerRef.current?.getTotalLength() ?? 100;

      gsap.set([pathRef.current, innerRef.current], {
        strokeDasharray: (i) => (i === 0 ? outerLen : innerLen),
        strokeDashoffset: (i) => (i === 0 ? outerLen : innerLen),
      });

      tl.to(pathRef.current, {
        strokeDashoffset: 0,
        duration: 0.9,
        ease: "power3.inOut",
      })
        .to(
          innerRef.current,
          {
            strokeDashoffset: 0,
            duration: 0.65,
            ease: "power2.out",
          },
          "-=0.45"
        )
        .fromTo(
          lineRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.6, ease: "power3.inOut" },
          "-=0.2"
        )
        .fromTo(
          titleRef.current,
          { yPercent: 100, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.65, ease: "power3.out" },
          "-=0.35"
        )
        .fromTo(
          subRef.current,
          { opacity: 0, letterSpacing: "0.5em" },
          { opacity: 1, letterSpacing: "0.35em", duration: 0.5, ease: "power2.out" },
          "-=0.35"
        )
        .to({}, { duration: 0.3 })
        .to(containerRef.current, {
          yPercent: -100,
          duration: 0.9,
          ease: "power4.inOut",
        });
    }, containerRef);

    return () => ctx.revert();
  }, [onComplete]);

  if (hidden) return null;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-obsidian px-6"
      aria-label="Loading Auric Cafe Jaipur"
    >
      <div className="flex flex-col items-center">
        <svg
          viewBox="0 0 64 64"
          fill="none"
          className="mb-7 h-16 w-16 md:h-20 md:w-20"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="preloaderGold" x1="8" y1="4" x2="56" y2="60" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#8F7547" />
              <stop offset="50%" stopColor="#E5C991" />
              <stop offset="100%" stopColor="#C6A15B" />
            </linearGradient>
          </defs>
          <path
            ref={pathRef}
            d="M32 4L58 32L32 60L6 32L32 4Z"
            stroke="url(#preloaderGold)"
            strokeWidth="1.2"
          />
          <path
            ref={innerRef}
            d="M21 44L32 16L43 44M25.5 34.5H38.5"
            stroke="url(#preloaderGold)"
            strokeWidth="1.5"
            strokeLinecap="square"
          />
        </svg>

        <div
          ref={lineRef}
          className="mb-5 h-px w-40 origin-center bg-gradient-to-r from-transparent via-gold to-transparent"
        />

        <div className="overflow-hidden">
          <div
            ref={titleRef}
            className="font-serif text-4xl font-light tracking-[0.28em] text-ivory md:text-5xl"
          >
            AURIC
          </div>
        </div>

        <div
          ref={subRef}
          className="mt-2.5 text-[10px] uppercase tracking-[0.35em] text-gold-champagne/80"
        >
          Jaipur • Est. Golden Hours
        </div>
      </div>
    </div>
  );
}
