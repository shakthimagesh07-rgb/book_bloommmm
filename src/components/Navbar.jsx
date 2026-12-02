import React from 'react';
import { BookOpen, Sparkles, Star, TreeDeciduous, Volume2, VolumeX } from 'lucide-react';
import { AvatarIcon } from './Avatars';
import { playPop } from '../utils/soundEffects';

export default function Navbar({
  profile,
  stars = 0,
  activeView = 'library',
  onNavigate,
  muted = false,
  onToggleMute,
  onReplayEntrance,
}) {
  return (
    <header className="sticky top-0 z-30 px-3 sm:px-6 pt-3 pb-2">
      <div className="mx-auto max-w-6xl rounded-3xl bg-white/90 backdrop-blur-md border-2 border-lavender-soft clay-card px-4 py-2.5 flex flex-wrap items-center justify-between gap-3">
        {/* Brand */}
        <button
          type="button"
          onClick={() => {
            playPop(muted);
            onNavigate('library');
          }}
          className="flex items-center gap-2.5 text-left group"
        >
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-lavender-rich via-babypink-rich to-mint-rich flex items-center justify-center shadow-clay-sm group-hover:rotate-6 transition-transform">
            <BookOpen className="w-5 h-5 text-cocoa-dark" />
          </div>
          <div>
            <div className="font-display font-bold text-lg sm:text-xl leading-none text-cocoa-dark">
              BookBloom
            </div>
            <div className="hidden md:block text-[11px] font-bold text-cocoa-soft mt-0.5">
              Where Little Minds Bloom Through Stories!
            </div>
          </div>
        </button>

        {/* Nav Pills */}
        <nav className="flex items-center gap-2 order-3 sm:order-2 w-full sm:w-auto justify-center">
          <button
            type="button"
            onClick={() => {
              playPop(muted);
              onNavigate('library');
            }}
            className={`inline-flex items-center gap-1.5 rounded-2xl px-4 py-2 text-xs sm:text-sm font-display font-bold transition-all ${
              activeView === 'library'
                ? 'bg-lavender-soft border-2 border-lavender-rich text-lavender-deep shadow-sm'
                : 'bg-cream-warm/80 border-2 border-transparent text-cocoa-soft hover:bg-lavender-soft/50'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Bookshelves</span>
          </button>

          <button
            type="button"
            onClick={() => {
              playPop(muted);
              onNavigate('dashboard');
            }}
            className={`inline-flex items-center gap-1.5 rounded-2xl px-4 py-2 text-xs sm:text-sm font-display font-bold transition-all ${
              activeView === 'dashboard'
                ? 'bg-mint-soft border-2 border-mint-rich text-mint-deep shadow-sm'
                : 'bg-cream-warm/80 border-2 border-transparent text-cocoa-soft hover:bg-mint-soft/50'
            }`}
          >
            <TreeDeciduous className="w-4 h-4" />
            <span>My Treehouse</span>
          </button>
        </nav>

        {/* Right Controls: Stars, Sound, Profile */}
        <div className="flex items-center gap-2 order-2 sm:order-3">
          {/* Star Counter */}
          <div
            className="inline-flex items-center gap-1.5 rounded-2xl bg-butter-soft border-2 border-butter-rich px-3 py-1.5 font-display font-bold text-sm text-butter-deep"
            title="Total Earned Stars"
          >
            <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
            <span>{stars}</span>
          </div>

          {/* Sound Toggle */}
          <button
            type="button"
            onClick={onToggleMute}
            aria-label={muted ? 'Unmute gentle sound effects' : 'Mute gentle sound effects'}
            title={muted ? 'Sound Muted (Tap to Unmute)' : 'Sound On (Tap to Mute)'}
            className={`p-2 rounded-2xl border-2 transition-colors ${
              muted
                ? 'bg-gray-100 border-gray-200 text-gray-500'
                : 'bg-babypink-soft border-babypink-rich text-babypink-deep'
            }`}
          >
            {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>

          {/* Replay Door Entrance */}
          {onReplayEntrance && (
            <button
              type="button"
              onClick={() => {
                playPop(muted);
                onReplayEntrance();
              }}
              title="Replay Magical Library Entrance"
              className="hidden md:inline-flex items-center gap-1 p-2 rounded-2xl bg-lavender-soft border-2 border-lavender-mid text-lavender-deep hover:border-lavender-rich"
            >
              <Sparkles className="w-4 h-4" />
            </button>
          )}

          {/* Profile Chip */}
          <button
            type="button"
            onClick={() => {
              playPop(muted);
              onNavigate('dashboard');
            }}
            className="inline-flex items-center gap-2 rounded-2xl bg-cream-warm border-2 border-babypink-mid pl-1.5 pr-3 py-1 hover:border-babypink-rich transition-colors"
          >
            <AvatarIcon avatarId={profile?.avatar || 'bunny'} className="w-7 h-7" />
            <span className="hidden sm:inline text-xs font-display font-bold text-cocoa-dark max-w-[90px] truncate">
              {profile?.nickname || 'Reader'}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
