"use client";

import React, { useEffect } from "react";
import { ArrowUpRight, ExternalLink, MapPin, Phone, X } from "lucide-react";
import { BRAND } from "@/config/brand";
import { AuricEmblem } from "./AuricEmblem";
import { useSmoothScroll } from "../providers/SmoothScrollProvider";

interface OrderModalProps {
  open: boolean;
  onClose: () => void;
}

export function OrderModal({ open, onClose }: OrderModalProps) {
  const { pause, resume } = useSmoothScroll();

  useEffect(() => {
    if (!open) return;
    pause();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      resume();
    };
  }, [open, onClose, pause, resume]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[85] flex items-center justify-center bg-obsidian/85 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg border border-gold/30 bg-obsidian-850 p-8 shadow-2xl md:p-10"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close ordering options"
          className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center border border-ivory/15 text-ivory-muted transition-colors hover:border-gold hover:text-gold-champagne"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="mb-6 flex items-center gap-3">
          <AuricEmblem className="h-8 w-8" />
          <span className="text-[11px] uppercase tracking-luxury text-gold-champagne">
            Order From Auric
          </span>
        </div>

        <h3
          id="order-modal-title"
          className="font-serif text-3xl font-light leading-tight text-ivory md:text-4xl"
        >
          Bring the golden hour <span className="italic text-gold-champagne">home.</span>
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-ivory-muted">
          Choose your preferred delivery or dining platform for Auric Cafe, Malviya Nagar, Jaipur.
        </p>

        <div className="mt-8 space-y-3">
          <a
            href={BRAND.links.swiggy}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between border border-gold/50 bg-gold/10 px-6 py-4 transition-all duration-300 hover:bg-gold hover:text-obsidian"
          >
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-editorial text-gold-champagne group-hover:text-obsidian">
                Order on Swiggy
                <span className="border border-gold/40 px-1.5 py-0.5 text-[9px] tracking-widest group-hover:border-obsidian/40">
                  Direct Listing
                </span>
              </div>
              <p className="mt-1 text-xs text-ivory-muted group-hover:text-obsidian/80">
                Full live menu, combos & doorstep delivery
              </p>
            </div>
            <ArrowUpRight className="h-5 w-5 text-gold-champagne transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-obsidian" />
          </a>

          <a
            href={BRAND.links.zomato}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between border border-ivory/15 bg-obsidian-800 px-6 py-4 transition-all duration-300 hover:border-gold/60"
          >
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-editorial text-ivory group-hover:text-gold-champagne">
                Find on Zomato
                <span className="border border-ivory/20 px-1.5 py-0.5 text-[9px] tracking-widest text-ivory-muted">
                  Search Jaipur
                </span>
              </div>
              <p className="mt-1 text-xs text-ivory-muted">
                Browse availability & delivery in Malviya Nagar
              </p>
            </div>
            <ExternalLink className="h-4 w-4 text-ivory-muted transition-colors group-hover:text-gold-champagne" />
          </a>

          <a
            href={BRAND.links.district}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between border border-ivory/15 bg-obsidian-800 px-6 py-4 transition-all duration-300 hover:border-gold/60"
          >
            <div>
              <div className="text-xs font-semibold uppercase tracking-editorial text-ivory group-hover:text-gold-champagne">
                View on District
              </div>
              <p className="mt-1 text-xs text-ivory-muted">
                Dining highlights, photos & venue info
              </p>
            </div>
            <MapPin className="h-4 w-4 text-ivory-muted transition-colors group-hover:text-gold-champagne" />
          </a>
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-ivory/10 pt-5 text-xs text-ivory-muted">
          <span>Prefer to call the café directly?</span>
          <a
            href={BRAND.contact.phoneHref}
            className="inline-flex items-center gap-2 text-gold-champagne transition-colors hover:text-ivory"
          >
            <Phone className="h-3.5 w-3.5" />
            {BRAND.contact.phoneDisplay}
          </a>
        </div>
      </div>
    </div>
  );
}
