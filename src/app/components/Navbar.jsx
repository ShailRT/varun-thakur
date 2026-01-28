"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8 }}
        className="fixed top-8 left-0 right-0 z-50 px-6 md:px-12 flex justify-between items-center pointer-events-none"
      >
        {/* Logo Area */}
        <div className="flex-1 pointer-events-auto z-50">
          <Link
            href="/"
            className="flex items-center gap-2 group"
            onClick={() => setMobileMenuOpen(false)}
          >
            <div className="relative w-10 h-10 border border-[#E3C076]/30 group-hover:border-[#E3C076] transition-colors duration-500 flex items-center justify-center bg-black/50 backdrop-blur-sm">
              <span className="font-sans font-black text-[#E3C076] text-lg tracking-tighter leading-none translate-y-px">
                VT
              </span>
            </div>
            <div className="hidden lg:flex flex-col">
              <span className="text-white text-sm font-bold tracking-[0.2em] leading-none uppercase">
                Varun
              </span>
              <span className="text-[#E3C076] text-[10px] tracking-[0.3em] leading-none uppercase mt-1">
                Thakur
              </span>
            </div>
          </Link>
        </div>

        {/* Desktop Nav - Centered Pill */}
        <nav
          className={`hidden md:block pointer-events-auto bg-white/5 backdrop-blur-md border border-white/10 rounded-full px-8 py-3 transition-colors duration-300 ${scrolled ? "bg-black/60" : ""}`}
        >
          <ul className="flex space-x-6 md:space-x-8">
            {["Work", "Studio", "News", "Contact"].map((item) => (
              <li key={item}>
                <Link
                  href={`#${item.toLowerCase()}`}
                  className="text-xs uppercase tracking-[0.2em] text-gray-300 hover:text-[#E3C076] transition-colors duration-300 font-medium"
                >
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Right Area: Award Badge + Mobile Toggle */}
        <div className="flex-1 flex justify-end items-center gap-4 pointer-events-auto z-50">
          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden w-10 h-10 flex flex-col justify-center items-center gap-1.5 bg-white/5 border border-white/10 backdrop-blur-sm rounded-full text-white"
          >
            <motion.span
              animate={
                mobileMenuOpen ? { rotate: 45, y: 5 } : { rotate: 0, y: 0 }
              }
              className="w-5 h-px bg-current block origin-center transition-transform"
            />
            <motion.span
              animate={mobileMenuOpen ? { opacity: 0 } : { opacity: 1 }}
              className="w-5 h-px bg-current block transition-opacity"
            />
            <motion.span
              animate={
                mobileMenuOpen ? { rotate: -45, y: -5 } : { rotate: 0, y: 0 }
              }
              className="w-5 h-px bg-current block origin-center transition-transform"
            />
          </button>

          {/* Award Badge */}
          <div className="flex items-center space-x-2 bg-white/5 border border-white/10 backdrop-blur-sm rounded-full px-4 py-2">
            <div className="w-6 h-6 rounded-full bg-[#E3C076] flex items-center justify-center text-black font-bold text-xs">
              A+
            </div>
            <span className="hidden lg:inline text-xs text-gray-300 uppercase tracking-wider font-medium">
              Award 2024
            </span>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: "-100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-100%" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 bg-black/95 backdrop-blur-xl flex flex-col items-center justify-center"
          >
            <nav className="flex flex-col items-center gap-8">
              {["Work", "Studio", "News", "Contact"].map((item, i) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.1 }}
                >
                  <Link
                    href={`#${item.toLowerCase()}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-3xl font-serif text-white hover:text-[#E3C076] transition-colors"
                  >
                    {item}
                  </Link>
                </motion.div>
              ))}
            </nav>
            {/* Decoration in menu */}
            <div className="absolute bottom-12 left-0 right-0 p-6 text-center">
              <p className="text-[#E3C076] text-xs uppercase tracking-[0.3em]">
                Varun Thakur
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
