"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";

/**
 * ClientBanner — Infinite horizontal scrolling banner of client logos.
 * Reads images from /clients/ folder: 1.png, 2.png, 3.png, etc.
 * Configure the count below to match the number of logos you place in public/clients/.
 */
const CLIENT_COUNT = 6; // <-- EDIT THIS to match the number of logos in public/clients/

export default function ClientBanner() {
  const [logos, setLogos] = useState<string[]>([]);

  useEffect(() => {
    const items: string[] = [];
    for (let i = 1; i <= CLIENT_COUNT; i++) {
      items.push(`/clients/${i}.png`);
    }
    setLogos(items);
  }, []);

  if (logos.length === 0) return null;

  // Duplicate logos for seamless infinite scroll
  const allLogos = [...logos, ...logos];

  return (
    <section className="py-20 w-full border-t border-white/5 overflow-hidden">
      <div className="container mx-auto px-6 mb-12 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold mb-3"
        >
          Our Clients
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-neutral-400"
        >
          Trusted by leading organizations across industries.
        </motion.p>
      </div>

      {/* Infinite scroll track */}
      <div className="relative w-full">
        <div className="flex animate-scroll-left hover:[animation-play-state:paused] w-max gap-16 items-center">
          {allLogos.map((src, idx) => (
            <div
              key={idx}
              className="shrink-0 w-40 h-20 relative transition-all duration-500"
            >
              <Image
                src={src}
                alt={`Client ${(idx % logos.length) + 1}`}
                fill
                className="object-contain"
                sizes="160px"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
