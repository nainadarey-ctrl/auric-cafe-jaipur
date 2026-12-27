import React from "react";

interface AuricEmblemProps {
  className?: string;
  strokeWidth?: number;
}

/**
 * Custom geometric metallic-gold monogram for Auric Cafe.
 * Combines a Jaipur architectural pointed arch, diamond facet, and stylized "A".
 */
export function AuricEmblem({ className = "w-10 h-10", strokeWidth = 1.4 }: AuricEmblemProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="auricGoldGrad" x1="8" y1="4" x2="56" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#8F7547" />
          <stop offset="42%" stopColor="#E5C991" />
          <stop offset="68%" stopColor="#C6A15B" />
          <stop offset="100%" stopColor="#8F7547" />
        </linearGradient>
      </defs>
      {/* Outer diamond frame */}
      <path
        d="M32 4L58 32L32 60L6 32L32 4Z"
        stroke="url(#auricGoldGrad)"
        strokeWidth={strokeWidth}
        strokeLinejoin="miter"
      />
      {/* Stylized A / Arch */}
      <path
        d="M21 44L32 16L43 44"
        stroke="url(#auricGoldGrad)"
        strokeWidth={strokeWidth + 0.3}
        strokeLinecap="square"
      />
      {/* Crossbar with central diamond dot */}
      <path
        d="M25.5 34.5H38.5"
        stroke="url(#auricGoldGrad)"
        strokeWidth={strokeWidth}
      />
      <circle cx="32" cy="11.5" r="1.4" fill="#E5C991" />
    </svg>
  );
}
