"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface CarouselProps {
  images: string[];
  label: string;
}

const AUTOPLAY_MS = 4000;
// Long albums show a "3 / 44" counter instead of dots, which wouldn't fit:
// on phones above MAX_MOBILE_DOTS positions, on every screen above MAX_DOTS.
const MAX_MOBILE_DOTS = 10;
const MAX_DOTS = 20;

// Width of one slide plus the gap after it, i.e. how far one "step" scrolls.
function stepWidth(track: HTMLElement | null) {
  const slide = track?.firstElementChild as HTMLElement | null;
  if (!track || !slide) return 0;
  const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
  return slide.offsetWidth + gap;
}

export default function Carousel({ images, label }: CarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  // Number of distinct scroll positions (fewer than images when several slides are visible).
  const [stops, setStops] = useState(images.length);
  const [paused, setPaused] = useState(false);
  // How many photos are on screen at once (1 on phones, 2–3 on wider screens).
  const visible = Math.max(1, images.length - stops + 1);

  const measure = useCallback(() => {
    const track = trackRef.current;
    const step = stepWidth(track);
    if (!track || !step) return;
    const maxIndex = Math.max(
      0,
      Math.round((track.scrollWidth - track.clientWidth) / step)
    );
    setStops(maxIndex + 1);
    setActive(Math.min(maxIndex, Math.round(track.scrollLeft / step)));
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    measure();
    track.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      track.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
    };
  }, [measure]);

  const goTo = useCallback((index: number) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollTo({ left: index * stepWidth(track), behavior: "smooth" });
  }, []);

  const next = useCallback(
    () => goTo(active + 1 >= stops ? 0 : active + 1),
    [active, stops, goTo]
  );
  const prev = useCallback(
    () => goTo(active - 1 < 0 ? stops - 1 : active - 1),
    [active, stops, goTo]
  );

  // Autoplay, paused while hovered/focused and off for reduced-motion users.
  useEffect(() => {
    if (paused || stops <= 1) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(next, AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [paused, stops, next]);

  return (
    <div
      className="relative max-w-6xl mx-auto px-6"
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
    >
      {/* Slides */}
      <div
        ref={trackRef}
        className="flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth [&::-webkit-scrollbar]:hidden [&>*:first-child]:ms-auto [&>*:last-child]:me-auto"
        style={{ scrollbarWidth: "none" }}
      >
        {images.map((src, i) => (
          <div
            key={src}
            className="relative shrink-0 snap-start aspect-[4/5] w-full md:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)] overflow-hidden rounded-2xl"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${images.length}`}
          >
            <Image
              src={src}
              alt={`${label} — photo ${i + 1}`}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
              className="object-cover object-top hover:scale-105 transition duration-500"
            />
          </div>
        ))}
      </div>

      {stops > 1 && (
        <>
          {/* Arrows */}
          <button
            type="button"
            onClick={prev}
            aria-label="Previous photo"
            className="absolute left-0 top-1/2 -translate-y-1/2 hidden md:flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-pink-600 shadow-md hover:bg-pink-600 hover:text-white transition"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next photo"
            className="absolute right-0 top-1/2 -translate-y-1/2 hidden md:flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-pink-600 shadow-md hover:bg-pink-600 hover:text-white transition"
          >
            <ChevronRight className="h-6 w-6" />
          </button>

          {/* Counter for long albums, where a row of dots wouldn't fit */}
          {stops > MAX_MOBILE_DOTS && (
            <p
              className={`mt-6 text-center text-sm tracking-wide text-pink-500 ${
                stops > MAX_DOTS ? "" : "md:hidden"
              }`}
              aria-live="polite"
            >
              {visible > 1
                ? `${active + 1}–${active + visible} / ${images.length}`
                : `${active + 1} / ${images.length}`}
            </p>
          )}

          {/* Dots */}
          {stops <= MAX_DOTS && (
            <div
              className={`mt-8 justify-center gap-2 ${
                stops > MAX_MOBILE_DOTS ? "hidden md:flex" : "flex"
              }`}
            >
              {Array.from({ length: stops }, (_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={`Go to photo ${i + 1}`}
                  aria-current={i === active}
                  className={`h-2.5 rounded-full transition-all ${
                    i === active ? "w-8 bg-pink-600" : "w-2.5 bg-pink-200 hover:bg-pink-300"
                  }`}
                />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
