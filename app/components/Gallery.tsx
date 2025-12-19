"use client";

import Image from "next/image";
import { useState } from "react";

interface GalleryProps {
  images: string[];
}

export default function Gallery({ images }: GalleryProps) {
  const [showAll, setShowAll] = useState(false);

  const displayedImages = showAll ? images : images.slice(0, 3);

  return (
    <section className="bg-white py-24">
      {/* Heading */}
      <h2 className="text-4xl font-serif text-center mb-16 text-pink-600">
        Our Moments
      </h2>

      {/* Images Grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 px-6">
        {displayedImages.map((src, i) => (
          <div key={i} className="overflow-hidden rounded-2xl">
            <Image
              src={src}
              alt={`Memory ${i + 1}`}
              width={400}
              height={500}
              className="object-cover hover:scale-105 transition duration-500"
            />
          </div>
        ))}
      </div>

      {/* Show More / Show Less Button */}
      {images.length > 3 && (
        <div className="text-center mt-8">
          <button
            onClick={() => setShowAll(!showAll)}
            className="px-6 py-2 bg-pink-600 text-white font-semibold rounded-lg hover:bg-pink-500 transition"
          >
            {showAll ? "Show Less" : "Show More"}
          </button>
        </div>
      )}
    </section>
  );
}
