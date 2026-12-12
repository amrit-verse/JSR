"use client";

import * as React from "react";
import Image from "next/image";
import { Maximize2, X, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  getOptimizedCloudinaryUrl,
  BLUR_IMAGE_DATA_URL,
} from "@/lib/cloudinary-utils";

interface BikeGalleryProps {
  images: { url: string; publicId: string }[];
  title: string;
}

export function BikeGallery({
  images,
  title,
}: BikeGalleryProps): React.JSX.Element {
  const [selectedIndex, setSelectedIndex] = React.useState<number>(0);
  const [isFullscreen, setIsFullscreen] = React.useState<boolean>(false);

  const touchStartX = React.useRef<number>(0);
  const touchEndX = React.useRef<number>(0);

  const fallbackImage =
    "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&q=80&w=1200";

  const galleryImages = React.useMemo(
    () =>
      images.length > 0
        ? images
        : [{ url: fallbackImage, publicId: "fallback" }],
    [images]
  );

  const currentImage = galleryImages[selectedIndex] || galleryImages[0];
  const mainOptimizedUrl = getOptimizedCloudinaryUrl(currentImage.url, {
    width: 1200,
    quality: "auto",
  });
  const fullscreenOptimizedUrl = getOptimizedCloudinaryUrl(currentImage.url, {
    width: 1600,
    quality: "auto",
  });

  const handleNext = React.useCallback((): void => {
    setSelectedIndex((prev) => (prev + 1) % galleryImages.length);
  }, [galleryImages.length]);

  const handlePrev = React.useCallback((): void => {
    setSelectedIndex(
      (prev) => (prev - 1 + galleryImages.length) % galleryImages.length
    );
  }, [galleryImages.length]);

  // Keyboard navigation + body scroll lock when fullscreen lightbox is open
  React.useEffect(() => {
    if (!isFullscreen) {
      return;
    }

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent): void => {
      if (e.key === "Escape") {
        setIsFullscreen(false);
      } else if (e.key === "ArrowRight") {
        handleNext();
      } else if (e.key === "ArrowLeft") {
        handlePrev();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isFullscreen, handleNext, handlePrev]);

  const handleTouchStart = (e: React.TouchEvent): void => {
    touchStartX.current = e.targetTouches[0].clientX;
    touchEndX.current = 0;
  };

  const handleTouchMove = (e: React.TouchEvent): void => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = (): void => {
    if (!touchStartX.current || !touchEndX.current) {
      return;
    }
    const distance = touchStartX.current - touchEndX.current;
    const minSwipeDistance = 40;

    if (distance > minSwipeDistance) {
      handleNext();
    } else if (distance < -minSwipeDistance) {
      handlePrev();
    }

    touchStartX.current = 0;
    touchEndX.current = 0;
  };

  return (
    <div className="space-y-3">
      {/* Main Showcase Image — Balanced across portrait phones, landscape & laptops */}
      <div
        className="relative aspect-[4/3] sm:aspect-[16/10] max-h-[62svh] w-full overflow-hidden rounded-2xl bg-muted/70 dark:bg-charcoal-950 border border-border shadow-card group select-none cursor-pointer"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <Image
          src={mainOptimizedUrl}
          alt={`${title} - Photo ${selectedIndex + 1}`}
          fill
          unoptimized={mainOptimizedUrl.includes("res.cloudinary.com")}
          loading="eager"
          fetchPriority="high"
          placeholder="blur"
          blurDataURL={BLUR_IMAGE_DATA_URL}
          sizes="(max-width: 1024px) 100vw, 58vw"
          className="object-cover transition-transform duration-300"
          onClick={() => setIsFullscreen(true)}
        />

        {/* Counter Badge */}
        <div className="absolute top-3 left-3 bg-black/65 backdrop-blur-md text-white text-xs font-semibold px-3 py-1 rounded-full border border-white/20 z-10 pointer-events-none">
          {selectedIndex + 1} / {galleryImages.length}
        </div>

        {/* Fullscreen Trigger Button */}
        <Button
          type="button"
          variant="secondary"
          size="icon"
          onClick={() => setIsFullscreen(true)}
          className="absolute top-3 right-3 h-9 w-9 rounded-full bg-black/65 hover:bg-black/85 text-white backdrop-blur-md border border-white/20 transition-all z-10 cursor-pointer"
          aria-label="Expand image fullscreen"
        >
          <Maximize2 className="h-4 w-4" />
        </Button>

        {/* Previous / Next Arrows */}
        {galleryImages.length > 1 && (
          <>
            <Button
              type="button"
              variant="secondary"
              size="icon"
              onClick={(e) => {
                e.stopPropagation();
                handlePrev();
              }}
              className="absolute left-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-black/65 hover:bg-black/85 text-white backdrop-blur-md border border-white/20 transition-all opacity-90 sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100 z-10 cursor-pointer"
              aria-label="Previous photo"
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>

            <Button
              type="button"
              variant="secondary"
              size="icon"
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
              className="absolute right-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-black/65 hover:bg-black/85 text-white backdrop-blur-md border border-white/20 transition-all opacity-90 sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100 z-10 cursor-pointer"
              aria-label="Next photo"
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
          </>
        )}
      </div>

      {/* Scrollable Thumbnails Bar */}
      {galleryImages.length > 1 && (
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          {galleryImages.map((img, index) => {
            const thumbUrl = getOptimizedCloudinaryUrl(img.url, {
              width: 180,
              height: 135,
              crop: "fill",
              quality: "auto",
            });
            return (
              <button
                key={img.publicId || index}
                type="button"
                onClick={() => setSelectedIndex(index)}
                aria-label={`View photo ${index + 1}`}
                aria-pressed={selectedIndex === index}
                className={`relative h-14 w-18 sm:h-16 sm:w-22 shrink-0 overflow-hidden rounded-xl border-2 transition-all cursor-pointer ${
                  selectedIndex === index
                    ? "border-saffron-500 ring-2 ring-saffron-500/30 opacity-100"
                    : "border-border opacity-70 hover:opacity-100"
                }`}
              >
                <Image
                  src={thumbUrl}
                  alt={`${title} thumbnail ${index + 1}`}
                  fill
                  unoptimized={thumbUrl.includes("res.cloudinary.com")}
                  sizes="88px"
                  className="object-cover"
                />
              </button>
            );
          })}
        </div>
      )}

      {/* Fullscreen Modal View */}
      {isFullscreen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${title} image gallery`}
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-6 pb-safe animate-in fade-in duration-200"
        >
          {/* Top Control Bar */}
          <div className="flex items-center justify-between gap-3 text-white z-10">
            <span className="text-xs sm:text-sm font-semibold truncate">
              {title} ({selectedIndex + 1} of {galleryImages.length})
            </span>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => setIsFullscreen(false)}
              aria-label="Close fullscreen gallery"
              className="h-10 w-10 rounded-full text-white hover:bg-white/20 shrink-0 cursor-pointer"
            >
              <X className="h-6 w-6" />
            </Button>
          </div>

          {/* Fullscreen Image Container */}
          <div
            className="relative flex-1 w-full max-w-6xl mx-auto my-2 overflow-hidden flex items-center justify-center select-none"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            <div className="relative h-full w-full max-h-[76dvh]">
              <Image
                src={fullscreenOptimizedUrl}
                alt={`${title} Fullscreen photo ${selectedIndex + 1}`}
                fill
                unoptimized={fullscreenOptimizedUrl.includes("res.cloudinary.com")}
                sizes="100vw"
                className="object-contain"
              />
            </div>

            {/* Navigation Arrows in Fullscreen */}
            {galleryImages.length > 1 && (
              <>
                <Button
                  type="button"
                  variant="secondary"
                  size="icon"
                  onClick={handlePrev}
                  aria-label="Previous fullscreen photo"
                  className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 h-11 w-11 sm:h-12 sm:w-12 rounded-full bg-black/65 hover:bg-black/85 text-white border border-white/20 cursor-pointer"
                >
                  <ChevronLeft className="h-6 w-6" />
                </Button>

                <Button
                  type="button"
                  variant="secondary"
                  size="icon"
                  onClick={handleNext}
                  aria-label="Next fullscreen photo"
                  className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 h-11 w-11 sm:h-12 sm:w-12 rounded-full bg-black/65 hover:bg-black/85 text-white border border-white/20 cursor-pointer"
                >
                  <ChevronRight className="h-6 w-6" />
                </Button>
              </>
            )}
          </div>

          {/* Bottom Thumbnail Bar in Fullscreen */}
          {galleryImages.length > 1 && (
            <div className="flex items-center justify-center gap-2 overflow-x-auto py-2 z-10 scrollbar-none">
              {galleryImages.map((img, index) => {
                const fsThumbUrl = getOptimizedCloudinaryUrl(img.url, {
                  width: 160,
                  height: 120,
                  crop: "fill",
                  quality: "auto",
                });
                return (
                  <button
                    key={img.publicId || index}
                    type="button"
                    onClick={() => setSelectedIndex(index)}
                    aria-label={`Select fullscreen photo ${index + 1}`}
                    className={`relative h-12 w-16 sm:h-14 sm:w-18 shrink-0 overflow-hidden rounded-lg border-2 transition-all cursor-pointer ${
                      selectedIndex === index
                        ? "border-saffron-500 ring-2 ring-saffron-500 opacity-100"
                        : "border-transparent opacity-50 hover:opacity-80"
                    }`}
                  >
                    <Image
                      src={fsThumbUrl}
                      alt={`Thumbnail ${index + 1}`}
                      fill
                      unoptimized={fsThumbUrl.includes("res.cloudinary.com")}
                      sizes="72px"
                      className="object-cover"
                    />
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
