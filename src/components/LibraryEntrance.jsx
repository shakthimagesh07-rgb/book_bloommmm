import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, DoorOpen } from 'lucide-react';
import MascotBloomy from './MascotBloomy';
import { AvatarIcon } from './Avatars';
import { playDoorChime } from '../utils/soundEffects';

const BURST_STARS = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  angle: (i / 14) * Math.PI * 2,
  distance: 95 + (i % 3) * 45,
  color: ['#FEF08A', '#F9A8D4', '#C4B5FD', '#6EE7B7'][i % 4],
  size: 14 + (i % 3) * 6,
}));

export default function LibraryEntrance({ profile, muted = false, onEnterComplete }) {
  const [doorsOpen, setDoorsOpen] = useState(false);

  const triggerOpenDoors = () => {
    if (doorsOpen) return;
    setDoorsOpen(true);
    playDoorChime(muted);
  };

  useEffect(() => {
    if (!doorsOpen) return undefined;
    const timer = setTimeout(() => {
      onEnterComplete();
    }, 2400);
    return () => clearTimeout(timer);
  }, [doorsOpen, onEnterComplete]);

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center px-4 py-8 overflow-hidden">
      {/* Banner */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-6 z-20"
      >
        <div className="inline-flex items-center gap-2 rounded-full bg-butter-soft border-2 border-butter-rich px-4 py-1.5 text-xs sm:text-sm font-bold text-butter-deep mb-3 shadow-sm">
          <Sparkles className="w-4 h-4" />
          <span>BookBloom Magical Library Gates</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-display font-bold text-cocoa-dark">
          {doorsOpen
            ? 'Your story adventure begins here!'
            : `Welcome, ${profile?.nickname || 'Little Reader'}!`}
        </h1>
        <p className="text-sm sm:text-base text-cocoa-soft font-semibold mt-1">
          {doorsOpen
            ? 'Stepping inside the enchanted bookshelves...'
            : 'Tap the pastel library doors to step inside!'}
        </p>
      </motion.div>

      {/* Entrance Stage */}
      <div className="relative flex flex-col items-center justify-center w-full max-w-xl">
        {/* Glow behind doors */}
        <AnimatePresence>
          {doorsOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1.15 }}
              transition={{ duration: 0.9 }}
              className="absolute inset-0 flex items-center justify-center pointer-events-none"
            >
              <div className="w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-gradient-to-tr from-butter-rich/70 via-babypink-soft/70 to-lavender-rich/70 blur-2xl" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Burst of Floating Stars when doors open */}
        {doorsOpen && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-30">
            {BURST_STARS.map((star) => (
              <motion.svg
                key={star.id}
                viewBox="0 0 24 24"
                style={{ width: star.size, height: star.size }}
                className="absolute"
                initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
                animate={{
                  x: Math.cos(star.angle) * star.distance * 1.4,
                  y: Math.sin(star.angle) * star.distance * 1.2 - 20,
                  scale: [0, 1.3, 0.9],
                  opacity: [1, 1, 0],
                  rotate: 180,
                }}
                transition={{ duration: 1.6, ease: 'easeOut' }}
              >
                <path
                  d="M12 2 L14.8 8.5 L22 9.3 L16.5 14 L18.2 21 L12 17.3 L5.8 21 L7.5 14 L2 9.3 L9.2 8.5 Z"
                  fill={star.color}
                />
              </motion.svg>
            ))}
          </div>
        )}

        {/* Ornate Pastel Double Doors with 3D Perspective */}
        <div
          onClick={triggerOpenDoors}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') triggerOpenDoors();
          }}
          aria-label="Open Magical Library Doors"
          style={{ perspective: '1200px' }}
          className="relative w-72 h-80 sm:w-80 sm:h-96 cursor-pointer group select-none"
        >
          {/* Outer Ornate Archway */}
          <div className="absolute inset-0 rounded-t-[160px] rounded-b-3xl border-[10px] border-lavender-rich bg-gradient-to-b from-butter-soft via-cream-warm to-mint-soft shadow-clay overflow-hidden flex">
            {/* Revealed Inner Library Scene */}
            <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-gradient-to-b from-butter-soft via-cream-warm to-lavender-soft">
              <MascotBloomy
                mood="cheering"
                size="md"
                message={`Hooray, ${profile?.nickname || 'Friend'}! Let's read!`}
              />
            </div>

            {/* Left 3D Swinging Door */}
            <motion.div
              initial={{ rotateY: 0 }}
              animate={{ rotateY: doorsOpen ? -112 : 0 }}
              transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: 'left center', transformStyle: 'preserve-3d' }}
              className="relative z-10 w-1/2 h-full bg-gradient-to-br from-lavender-soft via-lavender-mid to-babypink-mid border-r-2 border-white/80 rounded-tl-[148px] flex flex-col items-center justify-center p-3 shadow-inner"
            >
              <div className="w-full h-4/5 border-4 border-white/70 rounded-t-[100px] rounded-b-2xl flex flex-col items-center justify-center gap-4">
                <span className="text-2xl">🌸</span>
                <div className="w-3.5 h-3.5 rounded-full bg-butter-rich border-2 border-butter-deep self-end mr-2 shadow-sm" />
                <span className="text-xl">✨</span>
              </div>
            </motion.div>

            {/* Right 3D Swinging Door */}
            <motion.div
              initial={{ rotateY: 0 }}
              animate={{ rotateY: doorsOpen ? 112 : 0 }}
              transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: 'right center', transformStyle: 'preserve-3d' }}
              className="relative z-10 w-1/2 h-full bg-gradient-to-bl from-babypink-soft via-babypink-mid to-lavender-mid border-l-2 border-white/80 rounded-tr-[148px] flex flex-col items-center justify-center p-3 shadow-inner"
            >
              <div className="w-full h-4/5 border-4 border-white/70 rounded-t-[100px] rounded-b-2xl flex flex-col items-center justify-center gap-4">
                <span className="text-2xl">🌙</span>
                <div className="w-3.5 h-3.5 rounded-full bg-butter-rich border-2 border-butter-deep self-start ml-2 shadow-sm" />
                <span className="text-xl">📚</span>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Child Avatar & Bloomy Standing Before the Doors */}
        <div className="relative z-20 -mt-10 flex items-end justify-center gap-6">
          <motion.div
            animate={doorsOpen ? { y: -12, scale: 0.9 } : { y: [0, -4, 0] }}
            transition={{ duration: 2.2, repeat: doorsOpen ? 0 : Infinity }}
            className="flex flex-col items-center bg-white/95 rounded-3xl px-4 py-2.5 border-2 border-babypink-rich shadow-clay-sm"
          >
            <AvatarIcon avatarId={profile?.avatar || 'bunny'} className="w-16 h-16" />
            <span className="text-xs font-display font-bold text-cocoa-dark mt-1">
              {profile?.nickname || 'Reader'}
            </span>
          </motion.div>

          {!doorsOpen && (
            <div className="hidden sm:block">
              <MascotBloomy
                mood="waving"
                size="sm"
                message={`Ready to explore, ${profile?.nickname}?`}
              />
            </div>
          )}
        </div>

        {/* Action Button */}
        {!doorsOpen && (
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            onClick={triggerOpenDoors}
            className="clay-button mt-6 inline-flex items-center gap-2.5 rounded-2xl bg-gradient-to-r from-butter-rich via-babypink-rich to-lavender-rich px-7 py-3.5 font-display text-lg font-bold text-cocoa-dark"
          >
            <DoorOpen className="w-5 h-5" />
            <span>Open the Library Doors!</span>
          </motion.button>
        )}
      </div>
    </div>
  );
}
