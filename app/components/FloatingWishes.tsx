"use client";

import { useState } from "react";
import { X } from "lucide-react";

const wishes = [
  {
    title: "From Us",
    message:
      "What started as a simple meeting turned into a lifetime promise. We choose each other, today and always.",
  },
  {
    title: "To Forever",
    message:
      "May our days be full of laughter, our nights full of peace, and our life full of love.",
  },
  {
    title: "With Love",
    message:
      "Here’s to shared dreams, endless conversations, and a lifetime of growing together.",
  },
];

export default function FloatingWishes() {
  const [activeWish, setActiveWish] = useState<number | null>(null);

  return (
    <section className="relative py-32 bg-[#fdfaf6] overflow-hidden">
      {/* Heading */}
      <div className="text-center mb-20 px-6">
        <h2 className="text-5xl font-serif text-gray-900 mb-4">
          Words from the Heart
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Little notes of love, floating gently through our journey.
        </p>
      </div>

      {/* Floating items */}
      <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12 px-6">
        {wishes.map((wish, i) => (
          <button
            key={i}
            onClick={() => setActiveWish(i)}
            className="group relative bg-white rounded-3xl shadow-lg p-10 transition
                       hover:-translate-y-2 hover:shadow-2xl"
          >
            {/* Bottle / Envelope look */}
            <div className="w-16 h-24 mx-auto mb-6 rounded-full border border-gray-200 bg-[#faf7f2] flex items-center justify-center">
              <span className="text-2xl">✉️</span>
            </div>

            <h3 className="font-serif text-xl text-gray-800">{wish.title}</h3>
          </button>
        ))}
      </div>

      {/* Modal */}
      {activeWish !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-6">
          <div className="relative bg-white max-w-lg w-full rounded-3xl p-10 shadow-2xl">
            <button
              onClick={() => setActiveWish(null)}
              aria-label="Close message"
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-700"
            >
              <X />
            </button>

            <h3 className="text-3xl font-serif mb-6 text-gray-900">
              {wishes[activeWish].title}
            </h3>
            <p className="text-lg text-gray-700 leading-relaxed">
              {wishes[activeWish].message}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
