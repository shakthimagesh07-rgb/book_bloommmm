import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Dices, Sparkles } from 'lucide-react';
import MascotBloomy from './MascotBloomy';
import { AVATAR_OPTIONS, AvatarIcon } from './Avatars';
import { playPop } from '../utils/soundEffects';

const FUN_NICKNAMES = [
  'Sunny Sprout',
  'Clover Bunny',
  'Pippin Star',
  'Maple Whiskers',
  'Dewdrop Dreamer',
  'Bramble Bear',
  'Starlight Owl',
  'Honeybee Fox',
  'Buttercup Boo',
  'Moonbeam Puff',
];

const AGE_GROUPS = [
  { id: '3–5', label: '3–5 Years', hint: 'Little Sprouts' },
  { id: '6–8', label: '6–8 Years', hint: 'Story Explorers' },
  { id: '9–12', label: '9–12 Years', hint: 'Dream Weavers' },
];

const GENDER_OPTIONS = ['Girl', 'Boy', 'Non-binary', 'Prefer not to say'];

export default function WelcomeModal({
  initialProfile = null,
  isEditing = false,
  muted = false,
  onComplete,
  onCancel,
}) {
  const [nickname, setNickname] = useState(initialProfile?.nickname || '');
  const [avatar, setAvatar] = useState(initialProfile?.avatar || 'bunny');
  const [ageGroup, setAgeGroup] = useState(initialProfile?.ageGroup || '6–8');
  const [gender, setGender] = useState(initialProfile?.gender || 'Prefer not to say');
  const [error, setError] = useState('');

  const handleRandomName = () => {
    playPop(muted);
    const others = FUN_NICKNAMES.filter((n) => n !== nickname);
    const picked = others[Math.floor(Math.random() * others.length)] || FUN_NICKNAMES[0];
    setNickname(picked);
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleaned = nickname.trim();
    if (!cleaned) {
      setError('Please enter a fun nickname or roll the dice!');
      return;
    }
    playPop(muted);
    onComplete({
      nickname: cleaned,
      avatar,
      ageGroup,
      gender,
      createdAt: initialProfile?.createdAt || new Date().toISOString(),
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-lavender-deep/20 backdrop-blur-sm overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 240, damping: 22 }}
        className="relative w-full max-w-2xl bg-cream-warm border-4 border-white clay-card p-5 sm:p-8 my-auto"
      >
        {/* Header with Logo & Bloomy */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
          <div className="text-center sm:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-lavender-soft border border-lavender-rich text-lavender-deep font-display font-semibold text-sm mb-2">
              <BookOpen className="w-4 h-4" />
              <span>BookBloom 📚</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-display font-bold text-cocoa-dark">
              {isEditing ? 'Update Reader Profile' : 'Welcome, Little Reader!'}
            </h1>
            <p className="text-sm text-cocoa-soft font-semibold mt-0.5">
              Where Little Minds Bloom Through Stories!
            </p>
          </div>

          <MascotBloomy
            mood="waving"
            size="sm"
            message={isEditing ? 'Changing your look?' : "Hi! I'm Bloomy!"}
            bubblePosition="top"
          />
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Nickname + Random Generator */}
          <div>
            <label
              htmlFor="nickname-input"
              className="block text-sm font-bold text-cocoa-dark mb-1.5"
            >
              Your Magical Nickname
            </label>
            <div className="flex flex-col sm:flex-row gap-2.5">
              <input
                id="nickname-input"
                type="text"
                maxLength={22}
                value={nickname}
                onChange={(e) => {
                  setNickname(e.target.value);
                  setError('');
                }}
                placeholder="e.g., Sunny Sprout"
                className="flex-1 rounded-2xl border-2 border-lavender-mid bg-white px-4 py-3 text-base font-bold text-cocoa-dark placeholder:text-cocoa-soft/50 focus:border-lavender-deep focus:outline-none shadow-inner"
              />
              <button
                type="button"
                onClick={handleRandomName}
                className="clay-button inline-flex items-center justify-center gap-2 rounded-2xl bg-butter-rich px-4 py-3 text-sm font-display font-bold text-cocoa-dark hover:bg-butter-soft"
              >
                <Dices className="w-4 h-4 text-butter-deep" />
                <span>Surprise Me!</span>
              </button>
            </div>
            {error && <p className="mt-1.5 text-xs font-bold text-babypink-deep">{error}</p>}
          </div>

          {/* Avatar Picker */}
          <div>
            <span className="block text-sm font-bold text-cocoa-dark mb-2">
              Pick Your Story Buddy Avatar
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {AVATAR_OPTIONS.map((opt) => {
                const selected = avatar === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      playPop(muted);
                      setAvatar(opt.id);
                    }}
                    className={`flex flex-col items-center p-3 rounded-3xl transition-all ${
                      selected
                        ? `${opt.bg} ${opt.border} border-2 ring-4 ring-lavender-rich/50 scale-[1.03] shadow-clay-sm`
                        : 'bg-white/80 border-2 border-lavender-soft hover:border-lavender-rich'
                    }`}
                  >
                    <AvatarIcon avatarId={opt.id} className="w-16 h-16" />
                    <span className="mt-1.5 text-xs font-display font-bold text-cocoa-dark">
                      {opt.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Age Group */}
          <div>
            <span className="block text-sm font-bold text-cocoa-dark mb-2">
              Select Age Group
            </span>
            <div className="grid grid-cols-3 gap-2.5">
              {AGE_GROUPS.map((grp) => {
                const selected = ageGroup === grp.id;
                return (
                  <button
                    key={grp.id}
                    type="button"
                    onClick={() => {
                      playPop(muted);
                      setAgeGroup(grp.id);
                    }}
                    className={`rounded-2xl px-3 py-2.5 text-center border-2 transition-all ${
                      selected
                        ? 'bg-mint-soft border-mint-deep text-mint-deep shadow-clay-sm scale-[1.02]'
                        : 'bg-white/80 border-lavender-soft text-cocoa-soft hover:border-mint-rich'
                    }`}
                  >
                    <div className="font-display font-bold text-sm sm:text-base">{grp.label}</div>
                    <div className="text-[11px] font-semibold opacity-80">{grp.hint}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Optional Gender */}
          <div>
            <span className="block text-sm font-bold text-cocoa-dark mb-2">
              Gender <span className="text-xs font-semibold text-cocoa-soft">(Optional)</span>
            </span>
            <div className="flex flex-wrap gap-2">
              {GENDER_OPTIONS.map((opt) => {
                const selected = gender === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => {
                      playPop(muted);
                      setGender(opt);
                    }}
                    className={`rounded-full px-3.5 py-1.5 text-xs sm:text-sm font-bold border-2 transition-all ${
                      selected
                        ? 'bg-babypink-soft border-babypink-rich text-babypink-deep shadow-sm'
                        : 'bg-white/75 border-lavender-soft text-cocoa-soft hover:border-babypink-mid'
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            {isEditing && onCancel && (
              <button
                type="button"
                onClick={onCancel}
                className="clay-button rounded-2xl bg-white px-6 py-3.5 font-display font-bold text-cocoa-soft border-2 border-lavender-soft hover:bg-lavender-soft/40"
              >
                Cancel
              </button>
            )}
            <button
              type="submit"
              className="clay-button flex-1 inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-lavender-rich via-babypink-rich to-mint-rich px-6 py-4 font-display text-lg font-bold text-cocoa-dark hover:brightness-105"
            >
              <Sparkles className="w-5 h-5" />
              <span>{isEditing ? 'Save My Profile' : 'Enter My Magical Library'}</span>
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
