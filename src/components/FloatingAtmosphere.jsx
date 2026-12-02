import React from 'react';
import { motion } from 'framer-motion';

export default function FloatingAtmosphere() {
  return (
    <div
      className="pointer-events-none fixed inset-0 overflow-hidden z-0"
      aria-hidden="true"
    >
      {/* Soft pastel corner radial glows */}
      <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-lavender-soft/60 blur-3xl" />
      <div className="absolute top-1/3 -right-24 w-80 h-80 rounded-full bg-babypink-soft/60 blur-3xl" />
      <div className="absolute -bottom-24 left-1/4 w-96 h-96 rounded-full bg-mint-soft/55 blur-3xl" />

      {/* Floating Cloud 1 */}
      <motion.svg
        viewBox="0 0 140 70"
        className="absolute top-16 left-[6%] w-28 sm:w-36 opacity-50"
        animate={{ x: [0, 18, 0], y: [0, -6, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path
          d="M28 55 H112 C123 55 130 47 130 38 C130 29 122 22 113 22 C109 11 97 5 84 8 C76 2 62 3 54 12 C42 10 31 18 29 29 C19 30 12 37 12 45 C12 51 19 55 28 55 Z"
          fill="#FFFFFF"
        />
      </motion.svg>

      {/* Floating Cloud 2 */}
      <motion.svg
        viewBox="0 0 140 70"
        className="absolute top-28 right-[8%] w-24 sm:w-32 opacity-45"
        animate={{ x: [0, -16, 0], y: [0, 6, 0] }}
        transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path
          d="M28 55 H112 C123 55 130 47 130 38 C130 29 122 22 113 22 C109 11 97 5 84 8 C76 2 62 3 54 12 C42 10 31 18 29 29 C19 30 12 37 12 45 C12 51 19 55 28 55 Z"
          fill="#E6E6FA"
        />
      </motion.svg>

      {/* Twinkling Star 1 */}
      <motion.svg
        viewBox="0 0 40 40"
        className="absolute top-[22%] left-[18%] w-7 h-7 opacity-70"
        animate={{ scale: [0.8, 1.2, 0.8], rotate: [0, 20, 0], opacity: [0.4, 0.9, 0.4] }}
        transition={{ duration: 3.4, repeat: Infinity }}
      >
        <path
          d="M20 3 L24 15 L36 16 L26 23 L29 35 L20 28 L11 35 L14 23 L4 16 L16 15 Z"
          fill="#FEF08A"
          stroke="#FACC15"
          strokeWidth="1.5"
        />
      </motion.svg>

      {/* Twinkling Star 2 */}
      <motion.svg
        viewBox="0 0 40 40"
        className="absolute bottom-[28%] right-[12%] w-6 h-6 opacity-70"
        animate={{ scale: [1, 0.75, 1.15, 1], opacity: [0.5, 0.95, 0.5] }}
        transition={{ duration: 4.1, repeat: Infinity, delay: 0.7 }}
      >
        <path
          d="M20 4 L23 16 L35 20 L23 24 L20 36 L17 24 L5 20 L17 16 Z"
          fill="#C4B5FD"
        />
      </motion.svg>

      {/* Pastel Butterfly */}
      <motion.svg
        viewBox="0 0 60 50"
        className="hidden sm:block absolute bottom-[18%] left-[7%] w-12 h-10 opacity-60"
        animate={{ y: [0, -14, 0], x: [0, 10, 0], rotate: [-4, 6, -4] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <ellipse cx="20" cy="20" rx="13" ry="11" fill="#F9A8D4" />
        <ellipse cx="40" cy="20" rx="13" ry="11" fill="#F9A8D4" />
        <ellipse cx="22" cy="34" rx="9" ry="8" fill="#DDD6FE" />
        <ellipse cx="38" cy="34" rx="9" ry="8" fill="#DDD6FE" />
        <rect x="28" y="13" width="4" height="26" rx="2" fill="#6D5D6E" />
      </motion.svg>

      {/* Gentle Flower */}
      <motion.svg
        viewBox="0 0 50 50"
        className="hidden md:block absolute top-[55%] right-[5%] w-10 h-10 opacity-55"
        animate={{ rotate: [0, 12, -12, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      >
        <circle cx="25" cy="12" r="7" fill="#FBCFE8" />
        <circle cx="37" cy="21" r="7" fill="#FBCFE8" />
        <circle cx="32" cy="35" r="7" fill="#FBCFE8" />
        <circle cx="18" cy="35" r="7" fill="#FBCFE8" />
        <circle cx="13" cy="21" r="7" fill="#FBCFE8" />
        <circle cx="25" cy="24" r="6" fill="#FEF08A" />
      </motion.svg>
    </div>
  );
}
