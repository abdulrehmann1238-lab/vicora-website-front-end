'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface IntroLoaderProps {
  onComplete: () => void;
}

export default function IntroLoader({ onComplete }: IntroLoaderProps) {
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    // Slow initial progress, then speed up near the end
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setIsDone(true);
            setTimeout(onComplete, 800); // Allow exit animations to complete
          }, 600);
          return 100;
        }
        // Incremental jump
        const jump = prev < 30 ? 1 : prev < 70 ? 2 : prev < 90 ? 4 : 8;
        return Math.min(100, prev + jump);
      });
    }, 45);

    return () => clearInterval(timer);
  }, [onComplete]);

  // Letters of the logo
  const logoLetters = ['V', 'I', 'C', 'O', 'R', 'A'];

  // Staggered letters variants
  const letterVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: (i: number) => ({
      y: 0,
      opacity: 1,
      transition: {
        delay: i * 0.12,
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1] as any, // Luxury cubic easing
      },
    }),
  };

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          className="fixed inset-0 z-9999 flex flex-col items-center justify-center bg-bg-primary overflow-hidden"
          exit={{
            opacity: 0,
            transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] }
          }}
        >
          {/* Subtle Ambient Morphing Shapes */}
          <motion.div
            className="absolute w-[600px] h-[600px] rounded-full bg-bg-secondary opacity-30 blur-3xl pointer-events-none"
            animate={{
              x: [0, 80, -50, 0],
              y: [0, -60, 40, 0],
              scale: [1, 1.15, 0.9, 1],
            }}
            transition={{
              duration: 15,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
          <motion.div
            className="absolute w-[500px] h-[500px] rounded-full bg-brand-gold/5 opacity-25 blur-3xl pointer-events-none"
            animate={{
              x: [0, -100, 60, 0],
              y: [0, 80, -40, 0],
              scale: [1, 0.85, 1.1, 1],
            }}
            transition={{
              duration: 18,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 2,
            }}
          />

          {/* Luxury Line Drawing Emblem */}
          <div className="relative mb-12 flex flex-col items-center justify-center">
            <svg
              width="90"
              height="90"
              viewBox="0 0 100 100"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="mb-8"
            >
              {/* Outer delicate circle */}
              <motion.circle
                cx="50"
                cy="50"
                r="45"
                stroke="#C5A880"
                strokeWidth="0.75"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.4 }}
                transition={{ duration: 1.8, ease: 'easeInOut' }}
              />
              {/* Geometric clean lines representing luxury hospitality */}
              <motion.path
                d="M30 35 L50 20 L70 35 L50 78 Z"
                stroke="#1E2A22"
                strokeWidth="1.25"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 2, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
              />
              <motion.path
                d="M30 35 H70 M50 20 V78"
                stroke="#C5A880"
                strokeWidth="0.75"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.6 }}
                transition={{ duration: 1.5, ease: 'easeInOut', delay: 0.6 }}
              />
            </svg>

            {/* Logo Typography Reveal */}
            <div className="flex space-x-4 tracking-[0.6em] text-2xl font-serif text-brand-green font-light pl-2">
              {logoLetters.map((letter, idx) => (
                <motion.span
                  key={idx}
                  custom={idx}
                  variants={letterVariants}
                  initial="hidden"
                  animate="visible"
                >
                  {letter}
                </motion.span>
              ))}
            </div>

            {/* Luxury Subheading */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 0.6, y: 0 }}
              transition={{ delay: 1.2, duration: 1 }}
              className="mt-3 text-[10px] uppercase tracking-[0.4em] font-sans text-brand-olive text-center"
            >
              The Editorial Venue Marketplace
            </motion.p>
          </div>

          {/* Elegant Linear Progress Bar */}
          <div className="relative w-64 h-[1px] bg-brand-gold/15 overflow-hidden">
            <motion.div
              className="absolute left-0 top-0 h-full bg-brand-gold"
              initial={{ width: '0%' }}
              animate={{ width: `${progress}%` }}
              transition={{ ease: 'easeOut' }}
            />
          </div>

          {/* Subtle Progress Counter */}
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            className="mt-3 text-[10px] font-sans font-light tracking-widest text-text-muted"
          >
            {Math.round(progress)}%
          </motion.span>

          {/* Cinematic Image Mask Reveal on exit */}
          <AnimatePresence>
            {progress > 85 && (
              <motion.div
                className="absolute inset-0 z-50 pointer-events-none flex items-center justify-center overflow-hidden"
                initial={{ clipPath: 'circle(0% at 50% 50%)', opacity: 0 }}
                animate={{ clipPath: 'circle(120% at 50% 50%)', opacity: 0.15 }}
                transition={{ duration: 1.5, ease: [0.76, 0, 0.24, 1] }}
              >
                <img
                  src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=1600"
                  alt="Luxury Chateau Background"
                  className="w-full h-full object-cover filter sepia-[15%] brightness-90"
                />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
