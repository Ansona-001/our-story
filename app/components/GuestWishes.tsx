"use client";

import { useState } from "react";

const wishes = [
  {
    name: "Mom & Dad",
    message:
      "Seeing you both begin this beautiful journey fills our hearts with pride and joy. May your life together be filled with love and laughter.",
  },
  {
    name: "Best Friend",
    message:
      "From endless conversations to forever promises — you two are truly meant for each other.",
  },
  {
    name: "Grandparents",
    message:
      "May God bless your marriage with health, happiness, and many cherished moments together.",
  },
  {
    name: "Sibling",
    message:
      "So happy to see this day come. Wishing you both a lifetime of shared dreams and memories.",
  },
];

export default function GuestWishes() {
  const [expanded, setExpanded] = useState(false);
  const visibleWishes = expanded ? wishes : wishes.slice(0, 3);

  return (
    <section className="py-32 bg-[#fdfaf6]">
      <div className="max-w-6xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-20">
          <h2 className="text-5xl font-serif text-gray-900 mb-4">
            Guest Wishes
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            A few words from the people who have shaped our lives and witnessed
            our journey.
          </p>
        </div>

        {/* Wishes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {visibleWishes.map((wish, index) => (
            <div
              key={index}
              className="relative bg-white rounded-3xl p-8 shadow-lg
                         hover:shadow-2xl transition hover:-translate-y-1"
            >
              {/* Decorative frame line */}
              <div className="absolute inset-3 rounded-2xl border border-gray-200 pointer-events-none" />

              <p className="relative text-gray-700 text-lg leading-relaxed mb-6 italic">
                “{wish.message}”
              </p>

              <span className="relative block text-right font-serif text-gray-900">
                — {wish.name}
              </span>
            </div>
          ))}
        </div>

        {/* Expand / Collapse */}
        {wishes.length > 3 && (
          <div className="text-center mt-14">
            <button
              onClick={() => setExpanded(!expanded)}
              className="px-8 py-3 rounded-full border border-gray-300
                         text-gray-800 hover:bg-gray-100 transition"
              aria-label={expanded ? "Show fewer wishes" : "Show all wishes"}
            >
              {expanded ? "Show Less" : "View All Wishes"}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
