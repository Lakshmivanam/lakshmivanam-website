"use client";

import Image from "next/image";
import { useState } from "react";
import type { ResortPhoto } from "@/data/resort";

interface StayPhotoViewerProps {
  photos: ResortPhoto[];
}

export function StayPhotoViewer({ photos }: StayPhotoViewerProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const activePhoto = photos[selectedIndex] ?? photos[0];

  if (!activePhoto) return null;

  return (
    <div className="space-y-3">
      <div className="relative overflow-hidden rounded-card border border-plaster-stone bg-plaster-warm shadow-card">
        <div className="flex items-center justify-center bg-forest-deep/5">
          <Image
            src={activePhoto.src}
            alt={activePhoto.alt}
            width={activePhoto.width}
            height={activePhoto.height}
            priority={selectedIndex === 0}
            className="max-h-[72vh] w-full object-contain sm:max-h-[600px]"
          />
        </div>
        <div className="border-t border-plaster-stone/70 bg-white/90 px-4 py-3 sm:px-5">
          <p className="font-serif text-lg font-semibold text-forest-deep">
            {activePhoto.title}
          </p>
          <p className="text-xs leading-relaxed text-ink-muted sm:text-sm">
            {activePhoto.caption}
          </p>
        </div>
      </div>

      {photos.length > 1 && (
        <div className="grid grid-cols-3 gap-3 sm:flex sm:flex-wrap">
          {photos.map((photo, index) => {
            const isSelected = index === selectedIndex;
            return (
              <button
                key={photo.id}
                type="button"
                onClick={() => setSelectedIndex(index)}
                aria-label={`View photo: ${photo.title}`}
                aria-pressed={isSelected}
                className={`relative aspect-[4/3] w-full overflow-hidden rounded-xl border-2 transition-all sm:w-28 ${
                  isSelected
                    ? "border-terracotta ring-2 ring-terracotta/25"
                    : "border-transparent opacity-80 hover:opacity-100"
                }`}
              >
                <Image
                  src={photo.src}
                  alt={photo.title}
                  fill
                  sizes="112px"
                  style={{ objectPosition: photo.objectPosition }}
                  className="object-cover"
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
