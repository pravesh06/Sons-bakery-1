import React from "react";
import { motion } from "motion/react";
import { LampContainer } from "./ui/lamp";

export function LampDemo() {
  return (
    <section id="lamps" className="relative w-full bg-surface-deep overflow-hidden">
      <LampContainer>
        <motion.h1
          initial={{ opacity: 0.5, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.3,
            duration: 0.8,
            ease: "easeInOut",
          }}
          className="mt-8 bg-gradient-to-br from-on-surface to-on-surface-variant/40 py-4 bg-clip-text text-center text-4xl font-serif font-medium tracking-tight text-transparent md:text-7xl leading-tight"
        >
          Baking Masterpieces <br /> Under Perfect Light
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-6 text-on-surface-variant text-center font-sans tracking-widest uppercase text-xs md:text-sm max-w-lg"
        >
          Every custom confectionery at Sons Bakery is designed under meticulous light and crafted to perfection.
        </motion.p>
      </LampContainer>
    </section>
  );
}
