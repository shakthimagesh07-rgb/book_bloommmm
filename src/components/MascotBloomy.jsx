import React from 'react';
import { motion } from 'framer-motion';

/**
 * MascotBloomy — Original tiny pastel sprout-sprite with rosy cheeks,
 * expressive blinking eyes, a blooming flower bud on its head, and floating sparkles.
 *
 * Props:
 * - mood: 'waving' | 'cheering' | 'reading' | 'sleeping' | 'happy' | 'encouraging'
 * - message: optional speech bubble string
 * - bubblePosition: 'top' | 'left' | 'right'
 * - size: 'sm' | 'md' | 'lg'
 * - className: additional wrapper classes
 */
export default function MascotBloomy({
  mood = 'happy',
  message = '',
  bubblePosition = 'top',
  size = 'md',
  className = '',
}) {
  const sizeMap = {
    sm: 'w-20 h-20',
    md: 'w-28 h-28',
    lg: 'w-36 h-36',
  };

  const bodyBounce =
    mood === 'cheering'
      ? { y: [0, -10, 0, -6, 0], rotate: [0, -4, 4, -2, 0] }
      : mood === 'sleeping'
      ? { y: [0, 2, 0], scaleY: [1, 0.97, 1] }
      : { y: [0, -5, 0] };

  const bodyTransition =
    mood === 'cheering'
      ? { duration: 1.4, repeat: Infinity, ease: 'easeInOut' }
      : mood === 'sleeping'
      ? { duration: 3.2, repeat: Infinity, ease: 'easeInOut' }
      : { duration: 2.6, repeat: Infinity, ease: 'easeInOut' };

  return (
    <div className={`relative inline-flex flex-col items-center select-none ${className}`}>
      {message && (
        <motion.div
          key={message}
          initial={{ opacity: 0, scale: 0.88, y: 6 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 280, damping: 20 }}
          className={`z-20 max-w-[230px] rounded-2xl border-2 border-lavender-rich/60 bg-white/95 px-3.5 py-2 text-center text-xs sm:text-sm font-bold text-cocoa-dark shadow-clay-sm ${
            bubblePosition === 'left'
              ? 'mb-2 sm:mb-0 sm:mr-3 sm:order-first'
              : bubblePosition === 'right'
              ? 'mt-2 sm:mt-0 sm:ml-3'
              : 'mb-2'
          }`}
        >
          <span>{message}</span>
        </motion.div>
      )}

      <motion.div
        animate={bodyBounce}
        transition={bodyTransition}
        className={`relative ${sizeMap[size] || sizeMap.md}`}
        aria-label="Bloomy the BookBloom sprout sprite"
      >
        {/* Floating Sparkles */}
        <motion.svg
          viewBox="0 0 160 160"
          className="w-full h-full overflow-visible"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Soft glow halo */}
          <circle cx="80" cy="92" r="54" fill="#D1FAE5" opacity="0.55" />

          {/* Floating Sparkle 1 */}
          <motion.path
            d="M22 48 L25 40 L28 48 L36 51 L28 54 L25 62 L22 54 L14 51 Z"
            fill="#FDE047"
            animate={{ scale: [0.8, 1.2, 0.8], opacity: [0.5, 1, 0.5], rotate: [0, 15, 0] }}
            transition={{ duration: 2.2, repeat: Infinity }}
            style={{ transformOrigin: '25px 51px' }}
          />
          {/* Floating Sparkle 2 */}
          <motion.path
            d="M133 38 L135 32 L137 38 L143 40 L137 42 L135 48 L133 42 L127 40 Z"
            fill="#F9A8D4"
            animate={{ scale: [1, 0.75, 1.15, 1], opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 2.7, repeat: Infinity, delay: 0.4 }}
            style={{ transformOrigin: '135px 40px' }}
          />
          {/* Floating Sparkle 3 */}
          <motion.circle
            cx="138"
            cy="95"
            r="4"
            fill="#C4B5FD"
            animate={{ y: [0, -8, 0], opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 2.4, repeat: Infinity, delay: 0.8 }}
          />

          {/* Sprout Stem & Leaves on Head */}
          <motion.g
            animate={{ rotate: mood === 'cheering' ? [-6, 6, -6] : [-2, 2, -2] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '80px 46px' }}
          >
            <path
              d="M80 48 C80 34, 83 26, 80 18"
              stroke="#34D399"
              strokeWidth="5"
              strokeLinecap="round"
            />
            {/* Sprout leaves */}
            <path
              d="M80 36 C68 34, 61 25, 67 19 C73 14, 80 26, 80 36 Z"
              fill="#6EE7B7"
              stroke="#10B981"
              strokeWidth="2"
            />
            <path
              d="M80 34 C92 31, 99 22, 93 17 C87 12, 80 25, 80 34 Z"
              fill="#A7F3D0"
              stroke="#10B981"
              strokeWidth="2"
            />
            {/* Blooming Flower Bud */}
            <circle cx="80" cy="16" r="8" fill="#F9A8D4" stroke="#EC4899" strokeWidth="2" />
            <circle cx="74" cy="14" r="5" fill="#FBCFE8" />
            <circle cx="86" cy="14" r="5" fill="#FBCFE8" />
            <circle cx="80" cy="16" r="3.5" fill="#FEF08A" />
          </motion.g>

          {/* Left Arm */}
          <motion.path
            d="M44 92 C30 88, 22 78, 26 70"
            stroke="#6EE7B7"
            strokeWidth="10"
            strokeLinecap="round"
            animate={
              mood === 'waving' || mood === 'cheering'
                ? { rotate: [0, -28, 12, -24, 0] }
                : { rotate: [0, 4, 0] }
            }
            transition={{
              duration: mood === 'waving' || mood === 'cheering' ? 1.2 : 3,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{ transformOrigin: '44px 92px' }}
          />
          <circle cx="26" cy="70" r="5" fill="#A7F3D0" />

          {/* Right Arm */}
          <motion.path
            d="M116 92 C130 88, 136 80, 132 72"
            stroke="#6EE7B7"
            strokeWidth="10"
            strokeLinecap="round"
            animate={
              mood === 'cheering'
                ? { rotate: [0, 26, -10, 22, 0] }
                : { rotate: [0, -4, 0] }
            }
            transition={{
              duration: mood === 'cheering' ? 1.2 : 3,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{ transformOrigin: '116px 92px' }}
          />

          {/* Little Feet */}
          <ellipse cx="64" cy="136" rx="11" ry="7" fill="#34D399" />
          <ellipse cx="96" cy="136" rx="11" ry="7" fill="#34D399" />

          {/* Chubby Mint Sprite Body */}
          <path
            d="M40 94 C40 62, 56 46, 80 46 C104 46, 120 62, 120 94 C120 122, 102 134, 80 134 C58 134, 40 122, 40 94 Z"
            fill="#A7F3D0"
            stroke="#34D399"
            strokeWidth="3"
          />
          {/* Soft Belly Highlight */}
          <ellipse cx="80" cy="105" rx="24" ry="18" fill="#ECFDF5" opacity="0.85" />

          {/* Rosy Cheeks */}
          <ellipse cx="56" cy="91" rx="8" ry="5" fill="#F9A8D4" opacity="0.75" />
          <ellipse cx="104" cy="91" rx="8" ry="5" fill="#F9A8D4" opacity="0.75" />

          {/* Expressive Eyes */}
          {mood === 'sleeping' ? (
            <>
              <path
                d="M57 82 Q63 87 69 82"
                stroke="#3D314A"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                d="M91 82 Q97 87 103 82"
                stroke="#3D314A"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <motion.text
                x="116"
                y="58"
                fill="#7C3AED"
                fontSize="14"
                fontWeight="bold"
                animate={{ y: [58, 48], opacity: [0, 1, 0] }}
                transition={{ duration: 2.2, repeat: Infinity }}
              >
                z
              </motion.text>
            </>
          ) : (
            <motion.g
              animate={{ scaleY: [1, 1, 0.1, 1, 1] }}
              transition={{ duration: 4.2, repeat: Infinity, times: [0, 0.45, 0.48, 0.51, 1] }}
              style={{ transformOrigin: '80px 80px' }}
            >
              <circle cx="63" cy="80" r="6.5" fill="#3D314A" />
              <circle cx="65" cy="78" r="2.2" fill="#FFFFFF" />
              <circle cx="97" cy="80" r="6.5" fill="#3D314A" />
              <circle cx="99" cy="78" r="2.2" fill="#FFFFFF" />
            </motion.g>
          )}

          {/* Mouth based on mood */}
          {mood === 'cheering' ? (
            <path
              d="M71 91 Q80 103 89 91 Z"
              fill="#F472B6"
              stroke="#3D314A"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
          ) : mood === 'sleeping' ? (
            <circle cx="80" cy="93" r="3" fill="#F472B6" />
          ) : (
            <path
              d="M72 91 Q80 98 88 91"
              stroke="#3D314A"
              strokeWidth="3"
              strokeLinecap="round"
            />
          )}

          {/* Tiny open book when reading */}
          {mood === 'reading' && (
            <g transform="translate(54, 104)">
              <path
                d="M2 8 Q14 2 26 8 L26 26 Q14 20 2 26 Z"
                fill="#FFFBEB"
                stroke="#C4B5FD"
                strokeWidth="2"
              />
              <path
                d="M26 8 Q38 2 50 8 L50 26 Q38 20 26 26 Z"
                fill="#FEF9C3"
                stroke="#C4B5FD"
                strokeWidth="2"
              />
              <line x1="8" y1="14" x2="20" y2="12" stroke="#A78BFA" strokeWidth="1.8" strokeLinecap="round" />
              <line x1="32" y1="12" x2="44" y2="14" stroke="#A78BFA" strokeWidth="1.8" strokeLinecap="round" />
            </g>
          )}
        </motion.svg>
      </motion.div>
    </div>
  );
}
