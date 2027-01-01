"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function HeroImage() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);

  const image = (
    <Image
      src="/images/cars/gle-450-front-night.jpg"
      alt="White Mercedes-Benz GLE 450 photographed at night"
      fill
      preload
      fetchPriority="high"
      quality={90}
      sizes="100vw"
      className="object-cover object-[58%_center] sm:object-center"
    />
  );

  if (reduce) {
    return (
      <div ref={ref} className="absolute inset-0">
        {image}
      </div>
    );
  }

  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden">
      <motion.div
        style={{ y }}
        className="absolute inset-x-0 -top-[8%] h-[116%]"
      >
        <motion.div
          data-reveal
          className="absolute inset-0"
          initial={{ scale: 1.12, opacity: 0.55 }}
          animate={{ scale: 1.04, opacity: 1 }}
          transition={{ duration: 2, ease: EASE }}
        >
          {image}
        </motion.div>
      </motion.div>
    </div>
  );
}
