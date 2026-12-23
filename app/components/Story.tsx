"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import FloatingHeartsWrapper from "./common/FloatingHearts";

const timeline = [
  {
    title: "First We Met",
    date: "October 21, 2024",
    image: "/images/couple-1.jpeg",
  },
  {
    title: "First Date",
    date: "October 24, 2024",
    image: "/images/couple-2.jpeg",
  },
  {
    title: "Marriage Fixation",
    date: "January 12, 2025",
    image: "/images/couple-3.jpeg",
    zoom: 1.6,
    zoomOrigin: "45% 40%",
  },
  {
    title: "Engagement Day",
    date: "October 1, 2025",
    image: "/images/engagement.jpg",
    position: "50% 20%",
  },
  {
    title: "Wedding Day",
    date: "October 6, 2025",
    image: "/images/wedding.jpg",
    position: "50% 25%",
    zoom: 1.6,
    zoomOrigin: "58% 30%",
  },
  {
    title: "First Trip — Vietnam",
    date: "August 16, 2026",
    image: "/images/first-trip.jpg",
    position: "50% 20%",
  },
];

export default function Story() {
  return (
    <FloatingHeartsWrapper>
      <section className="relative py-28 bg-[#ffffff]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-serif mt-3 mb-6 text-pink-600">
              Our Story
            </h2>
            <p className="max-w-3xl mx-auto text-pink-500 text-lg md:text-xl leading-relaxed">
              Our story began as an arranged meeting and accidentally turned
              into our own rom-com — full of laughter, love, and forever
              promises.
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-8 md:left-1/2 top-0 h-full w-0.5 md:w-px bg-pink-200 md:bg-pink-100 -translate-x-1/2" />

            <ul className="space-y-12 md:space-y-28">
              {timeline.map((item, i) => {
                const isLeft = i % 2 === 0;
                return (
                  <li
                    key={i}
                    className={`relative flex flex-col md:flex-row pl-20 md:pl-0 ${
                      isLeft ? "md:justify-start" : "md:justify-end"
                    }`}
                  >
                    <div className="flex absolute left-8 md:left-1/2 -translate-x-1/2 z-10">
                      <div className="w-16 h-16 md:w-28 md:h-28 rounded-full border-4 border-white shadow-lg overflow-hidden">
                        <Image
                          src={item.image}
                          alt={item.title}
                          width={224}
                          height={224}
                          className="h-full w-full object-cover"
                          style={{
                            objectPosition: item.position ?? "center",
                            transform: item.zoom ? `scale(${item.zoom})` : undefined,
                            transformOrigin: item.zoomOrigin,
                          }}
                        />
                      </div>
                    </div>
                    <motion.div
                      initial={{ opacity: 0, y: 40 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6 }}
                      viewport={{ once: true }}
                      className="w-full md:w-[45%] bg-white p-5 md:p-8 rounded-2xl shadow-md"
                    >
                      <h3 className="text-xl md:text-2xl font-serif mb-2">{item.title}</h3>
                      <span className="text-sm text-pink-500">{item.date}</span>
                    </motion.div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>
    </FloatingHeartsWrapper>
  );
}
