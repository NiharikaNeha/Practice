import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const BackgroundEffects = () => {
  const [hearts, setHearts] = useState([]);
  const [petals, setPetals] = useState([]);

  useEffect(() => {
    // Generate floating hearts
    const initialHearts = Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      size: Math.random() * 20 + 10,
      duration: Math.random() * 15 + 10,
      delay: Math.random() * 10,
    }));
    setHearts(initialHearts);

    // Generate rose petals
    const initialPetals = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      size: Math.random() * 15 + 10,
      duration: Math.random() * 20 + 15,
      delay: Math.random() * 12,
    }));
    setPetals(initialPetals);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Animated Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-pink-100 via-red-100 to-rose-200 animate-gradient-slow" />

      {/* Floating Hearts */}
      {hearts.map((heart) => (
        <motion.div
          key={`heart-${heart.id}`}
          className="absolute text-red-400 opacity-60"
          initial={{ y: "110vh", x: `${heart.x}vw`, scale: 0 }}
          animate={{
            y: "-10vh",
            scale: [0, 1, 1, 0.5],
            rotate: [0, 45, -45, 0],
          }}
          transition={{
            duration: heart.duration,
            repeat: Infinity,
            delay: heart.delay,
            ease: "linear",
          }}
          style={{ fontSize: heart.size }}
        >
          ❤️
        </motion.div>
      ))}

      {/* Floating Rose Petals */}
      {petals.map((petal) => (
        <motion.div
          key={`petal-${petal.id}`}
          className="absolute"
          initial={{ y: "-10vh", x: `${petal.x}vw`, rotate: 0 }}
          animate={{
            y: "110vh",
            rotate: 360,
            x: [`${petal.x}vw`, `${petal.x + 10}vw`, `${petal.x - 5}vw`],
          }}
          transition={{
            duration: petal.duration,
            repeat: Infinity,
            delay: petal.delay,
            ease: "easeInOut",
          }}
        >
          <svg
            width={petal.size}
            height={petal.size}
            viewBox="0 0 24 24"
            fill="#fb7185"
            className="opacity-40"
          >
            <path d="M12,21.35L10.55,20.03C5.4,15.36 2,12.27 2,8.5C2,5.41 4.41,3 7.5,3C9.24,3 10.91,3.81 12,5.08C13.09,3.81 14.76,3 16.5,3C19.59,3 22,5.41 22,8.5C22,12.27 18.6,15.36 13.45,20.03L12,21.35Z" />
          </svg>
        </motion.div>
      ))}

      {/* Glowing Particle Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_rgba(255,182,193,0.1)_100%)] mix-blend-overlay" />
    </div>
  );
};

export default BackgroundEffects;
