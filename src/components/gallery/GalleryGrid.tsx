"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import {
  GALLERY_CATEGORIES,
  PHOTO_LIST,
  type GalleryCategory,
} from "@/data/resort";

export function GalleryGrid() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  const visiblePhotos =
    activeCategory === "All"
      ? PHOTO_LIST
      : PHOTO_LIST.filter((photo) => photo.category === activeCategory);

  const currentPhoto =
    lightboxIndex !== null ? visiblePhotos[lightboxIndex] : undefined;

  useEffect(() => {
    setLightboxIndex(null);
  }, [activeCategory]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setLightboxIndex(null);
        lastTriggerRef.current?.focus();
      } else if (event.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visiblePhotos.length
        );
      } else if (event.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visiblePhotos.length) % visiblePhotos.length
        );
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxIndex, visiblePhotos.length]);

  const closeLightbox = () => {
    setLightboxIndex(null);
    lastTriggerRef.current?.focus();
  };

  return (
    <div>
      <div
        role="tablist"
        aria-label="Filter gallery by space"
        className="mb-8 flex flex-wrap gap-2"
      >
        {GALLERY_CATEGORIES.map((category) => {
          const isActive = category === activeCategory;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveCategory(category)}
              className={`rounded-full px-4 py-2 text-xs font-medium tracking-wide transition-colors ${
                isActive
                  ? "bg-forest text-plaster"
                  : "border border-plaster-stone bg-white/70 text-ink-muted hover:border-forest/40 hover:text-forest"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visiblePhotos.map((photo, index) => (
          <figure
            key={photo.id}
            className="group overflow-hidden rounded-card border border-plaster-stone/80 bg-white/80 shadow-card"
          >
            <button
              type="button"
              onClick={(event) => {
                lastTriggerRef.current = event.currentTarget;
                setLightboxIndex(index);
              }}
              aria-label={`Open full view: ${photo.title}`}
              className="block w-full text-left"
            >
              <div className="relative aspect-[4/4.3] w-full overflow-hidden bg-plaster-warm">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  style={{ objectPosition: photo.objectPosition }}
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <figcaption className="p-5">
                <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-terracotta">
                  {photo.category}
                </span>
                <h3 className="mt-1 font-serif text-xl font-semibold text-forest-deep">
                  {photo.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                  {photo.caption}
                </p>
              </figcaption>
            </button>
          </figure>
        ))}
      </div>

      {currentPhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={currentPhoto.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-forest-deep/95 p-4 backdrop-blur-sm sm:p-8"
          onClick={closeLightbox}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-forest-deep ring-1 ring-plaster/15"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              ref={closeButtonRef}
              type="button"
              onClick={closeLightbox}
              aria-label="Close gallery lightbox"
              className="absolute right-3 top-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-forest-deep/80 text-plaster ring-1 ring-plaster/25 transition-colors hover:bg-forest-deep"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="relative flex max-h-[72vh] min-h-[300px] items-center justify-center bg-black/35">
              <Image
                src={currentPhoto.src}
                alt={currentPhoto.alt}
                width={currentPhoto.width}
                height={currentPhoto.height}
                className="max-h-[72vh] w-auto object-contain"
              />

              {visiblePhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous photo"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + visiblePhotos.length) %
                          visiblePhotos.length
                      )
                    }
                    className="absolute left-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-forest-deep/75 text-plaster ring-1 ring-plaster/25 transition-colors hover:bg-forest-deep"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next photo"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % visiblePhotos.length)
                    }
                    className="absolute right-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-forest-deep/75 text-plaster ring-1 ring-plaster/25 transition-colors hover:bg-forest-deep"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            <div className="flex flex-col gap-1 border-t border-plaster/15 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="font-serif text-xl font-semibold text-plaster">
                  {currentPhoto.title}
                </h3>
                <p className="text-sm text-plaster/75">{currentPhoto.caption}</p>
              </div>
              <span className="shrink-0 text-xs font-medium uppercase tracking-[0.15em] text-plaster/60">
                {lightboxIndex + 1} / {visiblePhotos.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
