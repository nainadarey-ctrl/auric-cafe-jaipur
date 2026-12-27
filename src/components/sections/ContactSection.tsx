"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  Clock,
  Instagram,
  MapPin,
  Navigation,
  Phone,
} from "lucide-react";
import { BRAND } from "@/config/brand";

gsap.registerPlugin(ScrollTrigger);

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".contact-reveal",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative overflow-hidden bg-obsidian py-24 md:py-36"
    >
      <div className="gold-divider absolute inset-x-0 top-0" aria-hidden="true" />

      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        {/* Heading */}
        <div className="mb-16 max-w-3xl md:mb-20">
          <p className="contact-reveal text-[10px] font-medium uppercase tracking-luxury text-gold-champagne">
            06 — Visit Auric
          </p>
          <h2 className="contact-reveal mt-4 font-serif text-[clamp(2.4rem,5.4vw,4.8rem)] font-light leading-[0.98] text-ivory">
            YOUR NEXT FAVOURITE
            <span className="mt-1 block italic text-gold-champagne">
              moment awaits.
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Verified Info Panel */}
          <div className="contact-reveal flex flex-col justify-between border border-gold/20 bg-obsidian-850 p-7 md:p-10 lg:col-span-5">
            <div className="space-y-8">
              {/* Address */}
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-gold/35 text-gold-champagne">
                  <MapPin className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.26em] text-gold-champagne">
                    Location
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-ivory">
                    {BRAND.location.addressLine1}
                    <br />
                    {BRAND.location.addressLine2}
                    <br />
                    {BRAND.location.cityStatePin}
                  </p>
                  <p className="mt-1.5 text-xs text-ivory-dim">
                    {BRAND.location.landmark}
                  </p>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-gold/35 text-gold-champagne">
                  <Clock className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.26em] text-gold-champagne">
                    Opening Hours
                  </p>
                  <p className="mt-2 text-sm text-ivory">
                    {BRAND.hours.days}
                  </p>
                  <p className="font-serif text-xl text-gold-champagne">
                    {BRAND.hours.display}
                  </p>
                  <p className="mt-1 text-xs text-ivory-dim">
                    {BRAND.hours.note}
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-gold/35 text-gold-champagne">
                  <Phone className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.26em] text-gold-champagne">
                    Direct Desk
                  </p>
                  <a
                    href={BRAND.contact.phoneHref}
                    className="mt-2 inline-block font-serif text-2xl text-ivory transition-colors hover:text-gold-champagne"
                  >
                    {BRAND.contact.phoneDisplay}
                  </a>
                  <p className="mt-1 text-xs text-ivory-dim">
                    Avg. {BRAND.costForTwo}
                  </p>
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div className="mt-10 space-y-3 border-t border-ivory/10 pt-8">
              <a
                href={BRAND.location.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex w-full items-center justify-center gap-2 bg-gold px-6 py-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-obsidian transition-colors hover:bg-gold-champagne"
              >
                <Navigation className="h-4 w-4" />
                <span>Get Directions</span>
              </a>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href={BRAND.links.swiggy}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 border border-gold/40 py-3.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-champagne transition-colors hover:bg-gold/10"
                >
                  <span>Swiggy</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={BRAND.links.zomato}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 border border-ivory/15 py-3.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-ivory transition-colors hover:border-gold/50 hover:text-gold-champagne"
                >
                  <span>Zomato</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>

              <a
                href={BRAND.links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 border border-ivory/10 py-3 text-[10px] uppercase tracking-[0.22em] text-ivory-muted transition-colors hover:border-gold/40 hover:text-gold-champagne"
              >
                <Instagram className="h-3.5 w-3.5" />
                <span>Explore {BRAND.links.instagramHandle}</span>
              </a>
            </div>
          </div>

          {/* Right Dark-Themed Interactive Map */}
          <div className="contact-reveal relative min-h-[380px] overflow-hidden border border-gold/25 bg-obsidian-800 lg:col-span-7 lg:min-h-full">
            <iframe
              title="Auric Cafe Malviya Nagar Jaipur Map"
              src={BRAND.location.googleMapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="map-obsidian-filter h-full min-h-[380px] w-full border-0 lg:min-h-[540px]"
              allowFullScreen
            />
            {/* Subtle corner overlay tag */}
            <div className="pointer-events-none absolute left-5 top-5 border border-gold/40 bg-obsidian/85 px-4 py-2 backdrop-blur-md">
              <p className="text-[9px] uppercase tracking-[0.26em] text-gold-champagne">
                Malviya Nagar • Jaipur
              </p>
              <p className="mt-0.5 font-serif text-sm text-ivory">
                Near World Trade Park
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
