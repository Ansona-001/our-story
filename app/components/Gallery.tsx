"use client";

import Image from "next/image";
import { useState } from "react";
import Carousel from "./Carousel";

export interface Album {
  title: string;
  images: string[];
}

interface GalleryProps {
  albums: Album[];
}

export default function Gallery({ albums }: GalleryProps) {
  const [selected, setSelected] = useState(0);

  if (albums.length === 0) return null;
  const album = albums[selected];

  return (
    <section className="bg-white py-24">
      {/* Heading */}
      <h2 className="text-4xl font-serif text-center mb-12 text-pink-600">
        Our Moments
      </h2>

      {/* Album covers (hidden when there is only one album) */}
      {albums.length > 1 && (
        <div className="overflow-x-auto mb-12 [&::-webkit-scrollbar]:hidden" style={{ scrollbarWidth: "none" }}>
          <div
            role="tablist"
            aria-label="Albums"
            className="mx-auto flex w-max gap-5 px-6 py-2"
          >
            {albums.map((a, i) => {
              const isActive = i === selected;
              return (
                <button
                  key={a.title}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelected(i)}
                  className="group w-28 md:w-36 shrink-0 text-center"
                >
                  <div
                    className={`relative aspect-square overflow-hidden rounded-2xl ring-offset-2 transition ${
                      isActive
                        ? "ring-4 ring-pink-600"
                        : "ring-2 ring-transparent group-hover:ring-pink-200"
                    }`}
                  >
                    <Image
                      src={a.images[0]}
                      alt=""
                      fill
                      sizes="144px"
                      className={`object-cover object-top transition duration-500 group-hover:scale-105 ${
                        isActive ? "" : "opacity-80 group-hover:opacity-100"
                      }`}
                    />
                  </div>
                  <p
                    className={`mt-3 font-serif text-base md:text-lg leading-tight ${
                      isActive ? "text-pink-600" : "text-gray-700"
                    }`}
                  >
                    {a.title}
                  </p>
                  <p className="text-xs text-pink-400 mt-1">
                    {a.images.length} {a.images.length === 1 ? "photo" : "photos"}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* key resets the carousel to the first photo when switching albums */}
      <Carousel key={album.title} images={album.images} label={album.title} />
    </section>
  );
}
