import React from "react";

interface LeafEmblemProps {
  className?: string;
}

export function LeafEmblem({ className = "h-7 w-10" }: LeafEmblemProps) {
  return (
    <svg
      viewBox="0 0 64 42"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Center botanical leaf */}
      <path
        d="M32 3C26.5 11.5 24.5 21 32 35C39.5 21 37.5 11.5 32 3Z"
        fill="currentColor"
      />
      <path
        d="M32 8V33"
        stroke="var(--leaf-vein, #F6F1E7)"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.7"
      />
      {/* Left leaf */}
      <path
        d="M11 14C11.8 23.5 17 30.5 29.5 35.5C27.2 24.5 21.5 17 11 14Z"
        fill="currentColor"
        opacity="0.88"
      />
      {/* Right leaf */}
      <path
        d="M53 14C52.2 23.5 47 30.5 34.5 35.5C36.8 24.5 42.5 17 53 14Z"
        fill="currentColor"
        opacity="0.88"
      />
      {/* Subtle flanking stem curves */}
      <path
        d="M5 35C11 33 17 34.5 24 37.5"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        opacity="0.65"
      />
      <path
        d="M59 35C53 33 47 34.5 40 37.5"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        opacity="0.65"
      />
    </svg>
  );
}

interface BrandMarkProps {
  tone?: "forest" | "light";
  compact?: boolean;
}

export function BrandMark({ tone = "forest", compact = false }: BrandMarkProps) {
  const colorClass = tone === "light" ? "text-plaster" : "text-forest";
  const veinStyle =
    tone === "light"
      ? ({ "--leaf-vein": "#18271D" } as React.CSSProperties)
      : ({ "--leaf-vein": "#F6F1E7" } as React.CSSProperties);

  if (compact) {
    return (
      <span
        className={`inline-flex items-center gap-2.5 ${colorClass}`}
        style={veinStyle}
      >
        <LeafEmblem className="h-6 w-9 shrink-0" />
        <span className="font-serif text-xl font-semibold italic leading-none tracking-[0.01em] sm:text-2xl">
          Lakshmi <span className="not-italic font-normal">vanam</span>
        </span>
      </span>
    );
  }

  return (
    <div
      className={`inline-flex flex-col items-center text-center ${colorClass}`}
      style={veinStyle}
    >
      <div className="mb-1 flex items-center gap-2.5">
        <span className="h-px w-8 bg-current opacity-40" />
        <LeafEmblem className="h-7 w-11" />
        <span className="h-px w-8 bg-current opacity-40" />
      </div>
      <span className="font-serif text-3xl font-semibold italic leading-[0.95] tracking-[0.01em] sm:text-4xl">
        Lakshmi
      </span>
      <span className="font-serif text-3xl font-medium italic leading-[0.95] tracking-[0.02em] sm:text-4xl">
        vanam
      </span>
      <div className="mt-2 flex items-center gap-2">
        <span className="h-px w-10 bg-current opacity-35" />
        <span className="h-1.5 w-1.5 rotate-45 bg-current opacity-55" />
        <span className="h-px w-10 bg-current opacity-35" />
      </div>
    </div>
  );
}
