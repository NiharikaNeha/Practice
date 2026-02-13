import React from "react";
import { motion } from "framer-motion";
import Typewriter from "typewriter-effect";
import { X, Heart } from "lucide-react";

const MessageCard = ({ onClose }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 50 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, y: 50 }}
      className="fixed inset-0 flex items-center justify-center z-[100] p-4 bg-red-900/40 backdrop-blur-sm"
    >
      <div className="relative w-full max-w-2xl glass p-8 md:p-12 overflow-hidden">
        {/* Background glow */}
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-romantic-glow rounded-full blur-[100px] opacity-20" />
        <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-64 h-64 bg-romantic-red rounded-full blur-[100px] opacity-20" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 text-romantic-red hover:bg-romantic-red/10 rounded-full transition-colors z-50"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Content */}
        <div className="relative z-10 space-y-8">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="flex items-center gap-4 text-romantic-red"
          >
            <Heart className="w-8 h-8 fill-current" />
            <h3 className="text-4xl md:text-5xl font-cursive">
              My Dearest Husband Ji,
            </h3>
          </motion.div>

          <div className="text-romantic-deep/90 text-lg md:text-xl font-serif leading-relaxed min-h-[300px]">
            <Typewriter
              options={{
                delay: 5,
                cursor: "❤️",
                autoStart: true,
                loop: false,
                wrapperClassName: "typing-text",
              }}
              onInit={(typewriter) => {
                typewriter
                  .typeString(
                    "You are the most beautiful blessing in my life. Every day with you feels like a dream wrapped in love and happiness. Your smile is my favorite sunrise, and your arms are my safest home.<br/><br/>",
                  )
                  .pauseFor(2)
                  .typeString(
                    "Thank you for loving me, protecting me, and standing beside me through every moment. I am so grateful to walk this journey of life with you.<br/><br/>",
                  )
                  .pauseFor(2)
                  .typeString(
                    "You are my forever, my always, and my heartbeat. I love you more than words can ever express.<br/><br/>",
                  )
                  .pauseFor(2)
                  .typeString(
                    "<span class='text-2xl font-bold font-modern text-romantic-red'>Happy Valentine’s Day, my love.</span>",
                  )
                  .start();
              }}
            />
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 15 }} // Reveal after message finishes roughly
            className="pt-8 border-t border-romantic-red/10 text-center"
          >
            <p className="font-modern uppercase tracking-[0.3em] text-sm text-romantic-red glow-text animate-pulse">
              Forever Yours ❤️
            </p>
          </motion.div>
        </div>

        {/* Floating candle effect dots */}
        <div className="absolute bottom-4 right-8 flex gap-2">
          <div className="w-2 h-2 bg-yellow-400 rounded-full blur-[2px] animate-pulse" />
          <div className="w-1 h-1 bg-yellow-200 rounded-full blur-[1px] animate-pulse delay-75" />
        </div>
      </div>
    </motion.div>
  );
};

export default MessageCard;
