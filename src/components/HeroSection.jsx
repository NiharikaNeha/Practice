import React, { useState } from "react";
import { motion } from "framer-motion";
import { Heart, Music, Music2 } from "lucide-react";

const HeroSection = ({ onOpen, isMusicPlaying, toggleMusic }) => {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center z-10 p-4">
      {/* Music Toggle */}
      <button
        onClick={toggleMusic}
        className="fixed top-6 right-6 p-3 bg-white/30 backdrop-blur-lg border border-white/40 rounded-full text-romantic-red hover:bg-white/50 transition-all z-50 shadow-lg"
      >
        {isMusicPlaying ? (
          <Music className="w-6 h-6 animate-bounce" />
        ) : (
          <Music2 className="w-6 h-6" />
        )}
      </button>

      {/* Main Beating Heart */}
      <motion.div
        initial={{ scale: 0, rotate: -15 }}
        animate={{
          scale: [1, 1.15, 1],
          rotate: [0, 5, -5, 0],
        }}
        transition={{
          scale: { duration: 1.2, repeat: Infinity, ease: "easeInOut" },
          rotate: { duration: 4, repeat: Infinity, ease: "easeInOut" },
        }}
        className="relative cursor-pointer group"
        onClick={onOpen}
      >
        <div className="absolute inset-0 bg-romantic-glow blur-2xl opacity-40 group-hover:opacity-60 transition-opacity rounded-full scale-150" />
        <Heart
          fill="#e11d48"
          className="w-48 h-48 md:w-64 md:h-64 text-romantic-red drop-shadow-2xl relative z-10"
        />
        <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
          <span className="text-white font-cursive text-2xl md:text-3xl glow-text">
            Love
          </span>
        </div>
      </motion.div>

      {/* Hero Text */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 1 }}
        className="text-center mt-12 space-y-4"
      >
        <h1 className="text-5xl md:text-7xl font-cursive text-romantic-red drop-shadow-sm">
          Happy Valentine's Day
        </h1>
        <h2 className="text-2xl md:text-3xl font-serif text-romantic-deep/80 italic">
          My Husband Ji ❤️
        </h2>
      </motion.div>

      {/* CTA Button */}
      <motion.button
        whileHover={{
          scale: 1.05,
          boxShadow: "0 0 25px rgba(225, 29, 72, 0.4)",
        }}
        whileTap={{ scale: 0.95 }}
        onClick={onOpen}
        className="mt-12 px-10 py-4 bg-romantic-red text-white flex items-center gap-2 rounded-full font-modern font-semibold shadow-xl hover:bg-romantic-glow transition-all group relative overflow-hidden"
      >
        <span className="relative z-10">Click to Open My Heart ❤️</span>
        <div className="absolute inset-0 shimmer opacity-30 pointer-events-none" />
        <div className="absolute inset-x-0 bottom-0 h-1 bg-white/20 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
      </motion.button>

      {/* Bottom Glowing Text */}
      <motion.p
        animate={{ opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 3, repeat: Infinity }}
        className="fixed bottom-8 text-romantic-deep font-modern tracking-widest text-sm md:text-base uppercase"
      >
        I Love You Forever ❤️
      </motion.p>
    </div>
  );
};

export default HeroSection;
