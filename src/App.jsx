import React, { useState, useEffect, useRef } from "react";
import { AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import BackgroundEffects from "./components/BackgroundEffects";
import HeroSection from "./components/HeroSection";
import MessageCard from "./components/MessageCard";

function App() {
  const [isOpened, setIsOpened] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const audioRef = useRef(null);

  // Heart Confetti on Load
  useEffect(() => {
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min, max) => Math.random() * (max - min) + min;

    const interval = setInterval(function () {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);

      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
        colors: ["#ff4d6d", "#ffb3c1", "#ff758f", "#ffffff"],
        shapes: ["circle"],
      });
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
        colors: ["#ff4d6d", "#ffb3c1", "#ff758f", "#ffffff"],
        shapes: ["circle"],
      });
    }, 250);

    // Create hidden audio element for music
    // Note: User needs to interact with the page first for most browsers to play audio
    const audio = new Audio(
      "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    ); // Placeholder romantic music
    audio.loop = true;
    audioRef.current = audio;

    return () => clearInterval(interval);
  }, []);

  const toggleMusic = () => {
    if (isMusicPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current
        .play()
        .catch((e) => console.log("Audio play failed:", e));
    }
    setIsMusicPlaying(!isMusicPlaying);
  };

  const handleOpenHeart = () => {
    setIsOpened(true);
    // Extra confetti when opening
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#e11d48", "#ff4d6d", "#fb7185"],
    });
  };

  return (
    <div className="relative min-h-screen font-modern select-none">
      <BackgroundEffects />

      <HeroSection
        onOpen={handleOpenHeart}
        isMusicPlaying={isMusicPlaying}
        toggleMusic={toggleMusic}
      />

      <AnimatePresence>
        {isOpened && <MessageCard onClose={() => setIsOpened(false)} />}
      </AnimatePresence>

      {/* Subtle light shimmer overlay */}
      <div className="fixed inset-0 pointer-events-none z-40 bg-[linear-gradient(45deg,rgba(255,255,255,0)_0%,rgba(255,255,255,0.05)_50%,rgba(255,255,255,0)_100%)] animate-shimmer" />
    </div>
  );
}

export default App;
