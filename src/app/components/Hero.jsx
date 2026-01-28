"use client";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative h-screen w-full bg-charcoal-900 overflow-hidden flex items-end pb-12 md:pb-24">
      {/* Background Gradient for overall mood */}
      <div className="absolute inset-0 bg-gradient-to-br from-charcoal-900 via-[#151515] to-black z-0 pointer-events-none" />

      {/* Architectural Image - Positioned to the right/center with a cantilever feel */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="absolute top-0 right-0 w-[90%] h-[90%] md:w-[75%] md:h-[95%] z-0"
      >
        <div className="relative w-full h-full">
          {/* The Image - Using the generated facade image */}
          <img
            src="/images/facade.png"
            alt="Modern Architecture"
            className="w-full h-full object-cover object-left md:object-center opacity-70"
          />
          {/* Gradient overlays to feather the image into the dark background */}
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal-900 via-transparent to-transparent w-full" />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900 via-transparent to-transparent h-1/2 bottom-0 top-auto" />
          <div className="absolute inset-0 bg-gradient-to-l from-black/20 via-transparent to-transparent" />
        </div>
      </motion.div>

      <div className="container mx-auto px-6 md:px-12 relative z-10 flex flex-col md:flex-row items-end justify-between w-full h-full pb-10">
        {/* HUGE Gold Typography - Bottom Left */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="md:w-2/3 mt-auto"
        >
          <h1 className="font-sans font-black text-6xl md:text-8xl lg:text-[10rem] xl:text-[12rem] leading-[0.8] tracking-tight text-[#E3C076] uppercase">
            Varun <br />
            Thakur
          </h1>
        </motion.div>

        {/* Scroll Indicator - Bottom Right */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute right-12 bottom-12 flex flex-col items-center gap-4 hidden md:flex"
        >
          <span className="text-[10px] uppercase tracking-[0.3em] text-gray-400 mb-2">
            Scroll
          </span>
          <div className="w-px h-12 bg-gray-700 relative overflow-hidden">
            <motion.div
              animate={{ y: ["-100%", "100%"] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
              className="w-full h-full bg-[#E3C076]"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
