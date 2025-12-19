"use client";

import { motion } from "framer-motion";
import { ReactNode, useState, useRef, useEffect } from "react";
import { AiFillHeart } from "react-icons/ai";

const HEART_COUNT = 20;

interface HeartData {
  x: string;
  delay: number;
  duration: number;
  size: number;
}

interface FloatingHeartsWrapperProps {
  children: ReactNode;
}

export default function FloatingHeartsWrapper({
  children,
}: FloatingHeartsWrapperProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hearts, setHearts] = useState<HeartData[]>([]);
  const [containerHeight, setContainerHeight] = useState(0);

  // Generate hearts only on client
  useEffect(() => {
    if (!containerRef.current) return;

    setContainerHeight(containerRef.current.offsetHeight);

    const generatedHearts = Array.from({ length: HEART_COUNT }).map(() => ({
      x: `${Math.random() * 90}%`,
      delay: Math.random() * 5,
      duration: 5 + Math.random() * 8,
      size: 20 + Math.random() * 15,
    }));

    setHearts(generatedHearts);
  }, []);

  return (
    <div ref={containerRef} className="relative overflow-hidden">
      {children}

      {containerHeight > 0 && (
        <div className="pointer-events-none absolute inset-0 z-0">
          {hearts.map((heart, i) => (
            <motion.div
              key={i}
              initial={{ y: containerHeight, opacity: 0 }} // start at bottom of section
              animate={{ y: -50, opacity: [0, 1, 0] }} // float above section
              transition={{
                duration: heart.duration,
                delay: heart.delay,
                repeat: Infinity,
                ease: "linear",
              }}
              style={{
                left: heart.x,
                fontSize: `${heart.size}px`,
                color: "#FF5C8D",
                position: "absolute",
              }}
            >
              <AiFillHeart />
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
