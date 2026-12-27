"use client";

import React from "react";

interface CoffeePourAnimationProps {
  className?: string;
}

/**
 * Luxury editorial animated line-art of warm golden coffee/chai pouring
 * from a sleek spouted pot into an artisan cup with gentle ripples and rising steam.
 * GPU-friendly SVG + CSS animations; honors prefers-reduced-motion.
 */
export function CoffeePourAnimation({ className = "" }: CoffeePourAnimationProps) {
  return (
    <div
      className={`relative flex items-center justify-center ${className}`}
      aria-hidden="true"
    >
      {/* Subtle warm radial ambient glow behind the cup */}
      <div className="pointer-events-none absolute h-32 w-32 rounded-full bg-gold/15 blur-2xl animate-pulse-slow md:h-40 md:w-40" />

      <svg
        viewBox="0 0 220 155"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative h-28 w-auto drop-shadow-[0_0_24px_rgba(198,161,91,0.22)] md:h-36"
      >
        <defs>
          <linearGradient id="auricMetal" x1="0" y1="0" x2="220" y2="155" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#8F7547" />
            <stop offset="45%" stopColor="#E5C991" />
            <stop offset="75%" stopColor="#C6A15B" />
            <stop offset="100%" stopColor="#8F7547" />
          </linearGradient>

          <linearGradient id="pourStreamGrad" x1="112" y1="42" x2="112" y2="108" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#E5C991" stopOpacity="0.95" />
            <stop offset="55%" stopColor="#C6A15B" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#8F7547" stopOpacity="0.7" />
          </linearGradient>

          <linearGradient id="cupFillGrad" x1="112" y1="92" x2="112" y2="128" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#E5C991" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#8F7547" stopOpacity="0.06" />
          </linearGradient>

          <linearGradient id="steamGrad" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#E5C991" stopOpacity="0" />
            <stop offset="45%" stopColor="#E5C991" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#E5C991" stopOpacity="0" />
          </linearGradient>

          <clipPath id="cupLiquidClip">
            <path d="M84 95 C84 120 94 129 112 129 C130 129 140 120 140 95 Z" />
          </clipPath>
        </defs>

        {/* Subtle circular halo frame */}
        <circle
          cx="112"
          cy="104"
          r="56"
          stroke="url(#auricMetal)"
          strokeWidth="0.5"
          strokeOpacity="0.18"
          strokeDasharray="2 5"
        />

        {/* Animated Tilting Pouring Kettle / Artisan Pot */}
        <g className="pour-kettle">
          {/* Lid knob */}
          <circle cx="151" cy="24" r="2.2" fill="#E5C991" />
          {/* Curved lid */}
          <path
            d="M140 31 C146 25 156 26 161 34"
            stroke="url(#auricMetal)"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          {/* Pot body */}
          <path
            d="M136 33 C131 44 132 58 144 63 C156 67 167 59 169 47 C171 39 166 34 159 32 L136 33 Z"
            fill="rgba(17,17,17,0.75)"
            stroke="url(#auricMetal)"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          {/* Gooseneck spout pointing toward cup center (x=112, y=42) */}
          <path
            d="M134 45 C124 44 118 40 112 43"
            stroke="url(#auricMetal)"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          {/* Spout lower edge */}
          <path
            d="M133 51 C124 49 118 45 112 46"
            stroke="url(#auricMetal)"
            strokeWidth="1"
            strokeOpacity="0.65"
            strokeLinecap="round"
          />
          {/* Elegant curved handle */}
          <path
            d="M168 38 C181 36 184 52 170 55"
            stroke="url(#auricMetal)"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          {/* Decorative gold band on pot */}
          <path
            d="M135 48 C147 52 158 51 167 45"
            stroke="#E5C991"
            strokeWidth="0.7"
            strokeOpacity="0.4"
          />
        </g>

        {/* Continuous Flowing Golden Coffee/Chai Stream */}
        <path
          d="M112 45 C111.5 64 112.5 82 112 100"
          stroke="url(#pourStreamGrad)"
          strokeWidth="2.8"
          strokeLinecap="round"
          className="pour-stream-core"
        />
        {/* Animated shimmer dashes traveling down the stream */}
        <path
          d="M112 45 C111.5 64 112.5 82 112 100"
          stroke="#FFF4D6"
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeDasharray="6 14"
          className="pour-stream-flow"
        />

        {/* Delicate rising golden droplets / sparkle */}
        <circle cx="107" cy="94" r="1.2" fill="#E5C991" className="pour-drop pour-drop-1" />
        <circle cx="117" cy="95" r="1.0" fill="#C6A15B" className="pour-drop pour-drop-2" />
        <circle cx="112" cy="89" r="0.9" fill="#FFF4D6" className="pour-drop pour-drop-3" />

        {/* Rising Aromatic Steam Wisps */}
        <path
          d="M99 88 C95 80 103 73 98 63 C95 57 98 52 101 47"
          stroke="url(#steamGrad)"
          strokeWidth="1.2"
          strokeLinecap="round"
          className="pour-steam pour-steam-1"
        />
        <path
          d="M126 88 C130 79 122 72 127 62 C130 56 127 50 124 45"
          stroke="url(#steamGrad)"
          strokeWidth="1.2"
          strokeLinecap="round"
          className="pour-steam pour-steam-2"
        />
        <path
          d="M106 86 C103 78 109 71 106 62"
          stroke="url(#steamGrad)"
          strokeWidth="0.9"
          strokeLinecap="round"
          className="pour-steam pour-steam-3"
        />

        {/* Warm Liquid Glow inside Cup */}
        <g clipPath="url(#cupLiquidClip)">
          <rect
            x="80"
            y="95"
            width="64"
            height="36"
            fill="url(#cupFillGrad)"
            className="pour-liquid-pulse"
          />
        </g>

        {/* Cup Surface Ellipse & Ripples */}
        <ellipse
          cx="112"
          cy="95"
          rx="28"
          ry="4.8"
          fill="#1B150E"
          fillOpacity="0.85"
          stroke="url(#auricMetal)"
          strokeWidth="1.2"
        />
        {/* Rippling crema rings where stream hits */}
        <ellipse
          cx="112"
          cy="95"
          rx="7"
          ry="1.8"
          stroke="#E5C991"
          strokeWidth="1"
          className="pour-ripple pour-ripple-1"
        />
        <ellipse
          cx="112"
          cy="95"
          rx="14"
          ry="2.8"
          stroke="#C6A15B"
          strokeWidth="0.8"
          className="pour-ripple pour-ripple-2"
        />

        {/* Artisan Cup Body */}
        <path
          d="M84 95 C84 121 94 131 112 131 C130 131 140 121 140 95"
          fill="rgba(12,11,9,0.55)"
          stroke="url(#auricMetal)"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        {/* Subtle Gold Rim Highlight */}
        <path
          d="M90 105 C92 119 99 125 110 126"
          stroke="#E5C991"
          strokeWidth="0.7"
          strokeOpacity="0.35"
          strokeLinecap="round"
        />
        {/* Cup Handle */}
        <path
          d="M140 101 C153 101 153 118 137 119"
          stroke="url(#auricMetal)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />

        {/* Minimal Saucer */}
        <path
          d="M72 131 C84 137 140 137 152 131"
          stroke="url(#auricMetal)"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d="M86 135 C98 139 126 139 138 135"
          stroke="#8F7547"
          strokeWidth="0.9"
          strokeOpacity="0.7"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
