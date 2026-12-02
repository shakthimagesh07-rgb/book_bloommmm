import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Award,
  BookOpen,
  Clock,
  Heart,
  Lock,
  Palette,
  RotateCcw,
  Sparkles,
  Star,
  Pencil,
} from 'lucide-react';
import { AvatarIcon } from './Avatars';
import MascotBloomy from './MascotBloomy';
import SceneIllustration from './SceneIllustrations';
import { BADGE_DEFINITIONS } from '../utils/storage';
import { playPop } from '../utils/soundEffects';

function MiniShelf({ title, icon: Icon, iconColor, books, emptyText, muted, onSelectBook }) {
  return (
    <div className="clay-card bg-white/90 border-2 border-white p-5">
      <h2 className="text-lg sm:text-xl font-display font-bold text-cocoa-dark flex items-center gap-2 mb-4">
        <Icon className={`w-5 h-5 ${iconColor}`} />
        <span>{title}</span>
      </h2>

      {books.length === 0 ? (
        <div className="rounded-2xl bg-cream-warm border-2 border-dashed border-lavender-mid p-6 text-center text-sm font-bold text-cocoa-soft">
          {emptyText}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {books.map((book) => (
            <motion.div
              key={book.id}
              whileHover={{ y: -3 }}
              className={`rounded-2xl bg-gradient-to-br ${book.coverTheme} border-2 border-white p-3.5 shadow-clay-sm flex items-center gap-3`}
            >
              <div className="w-20 h-20 rounded-xl overflow-hidden border-2 border-white shrink-0 bg-white">
                <SceneIllustration sceneId={book.coverScene} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-[11px] font-bold text-lavender-deep">
                  Ages {book.ageGroup}
                </div>
                <h3 className="font-display font-bold text-sm text-cocoa-dark truncate">
                  {book.title}
                </h3>
                <button
                  type="button"
                  onClick={() => {
                    playPop(muted);
                    onSelectBook(book);
                  }}
                  className="mt-2 inline-flex items-center gap-1 rounded-xl bg-white px-3 py-1.5 text-xs font-display font-bold text-cocoa-dark shadow-sm hover:bg-butter-soft"
                >
                  {book.type === 'coloring' ? (
                    <Palette className="w-3.5 h-3.5 text-babypink-deep" />
                  ) : (
                    <BookOpen className="w-3.5 h-3.5 text-lavender-deep" />
                  )}
                  <span>{book.type === 'coloring' ? 'Color' : 'Read'}</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function ChildDashboard({
  profile,
  books = [],
  stars = 0,
  badges = [],
  favorites = [],
  completedBooks = [],
  recentlyRead = [],
  muted = false,
  onSelectBook,
  onEditProfile,
  onResetProfile,
}) {
  const [confirmReset, setConfirmReset] = useState(false);

  const favoriteBooks = books.filter((b) => favorites.includes(b.id));
  const recentBooks = recentlyRead
    .map((id) => books.find((b) => b.id === id))
    .filter(Boolean);
  const recommendedBooks = books.filter((b) => b.ageGroup === profile?.ageGroup);

  const progressPct =
    books.length > 0 ? Math.round((completedBooks.length / books.length) * 100) : 0;

  return (
    <section className="mx-auto max-w-6xl px-4 sm:px-6 pt-4 pb-16 space-y-7">
      {/* Treehouse Hero Card */}
      <div className="clay-card bg-gradient-to-br from-mint-soft via-cream-warm to-lavender-soft border-4 border-white p-5 sm:p-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
            <div className="p-2 rounded-3xl bg-white border-4 border-babypink-rich shadow-clay-sm">
              <AvatarIcon avatarId={profile?.avatar || 'bunny'} className="w-20 h-20 sm:w-24 sm:h-24" />
            </div>
            <div>
              <span className="inline-block rounded-full bg-white/90 border border-mint-rich px-3 py-1 text-xs font-bold text-mint-deep mb-1.5">
                My Reading Treehouse 🌳
              </span>
              <h1 className="text-2xl sm:text-3xl font-display font-bold text-cocoa-dark">
                Hello, {profile?.nickname || 'Little Reader'}!
              </h1>
              <p className="text-sm font-bold text-cocoa-soft mt-0.5">
                Age Group: {profile?.ageGroup || '6–8'}
                {profile?.gender && profile.gender !== 'Prefer not to say'
                  ? ` • ${profile.gender}`
                  : ''}
              </p>

              {/* Profile Action Buttons */}
              <div className="mt-3 flex flex-wrap justify-center sm:justify-start gap-2">
                <button
                  type="button"
                  onClick={() => {
                    playPop(muted);
                    onEditProfile();
                  }}
                  className="inline-flex items-center gap-1.5 rounded-2xl bg-white px-3.5 py-2 text-xs font-display font-bold text-lavender-deep border-2 border-lavender-mid hover:border-lavender-rich shadow-sm"
                >
                  <Pencil className="w-3.5 h-3.5" />
                  <span>Edit Profile</span>
                </button>

                {!confirmReset ? (
                  <button
                    type="button"
                    onClick={() => {
                      playPop(muted);
                      setConfirmReset(true);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-2xl bg-white px-3.5 py-2 text-xs font-display font-bold text-cocoa-soft border-2 border-babypink-mid hover:text-babypink-deep shadow-sm"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Switch / Reset Reader</span>
                  </button>
                ) : (
                  <div className="inline-flex items-center gap-1.5 rounded-2xl bg-babypink-soft border-2 border-babypink-rich px-3 py-1.5">
                    <span className="text-xs font-bold text-babypink-deep">Start fresh?</span>
                    <button
                      type="button"
                      onClick={() => {
                        playPop(muted);
                        setConfirmReset(false);
                        onResetProfile();
                      }}
                      className="rounded-xl bg-babypink-deep px-2.5 py-1 text-xs font-bold text-white"
                    >
                      Yes, Reset
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmReset(false)}
                      className="rounded-xl bg-white px-2.5 py-1 text-xs font-bold text-cocoa-dark"
                    >
                      No
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          <MascotBloomy
            mood="happy"
            size="md"
            message={`You have ${stars} golden stars, ${profile?.nickname}!`}
            bubblePosition="left"
          />
        </div>

        {/* Stats & Progress Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
          <div className="rounded-3xl bg-butter-soft border-2 border-butter-rich p-4 flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center shadow-sm">
              <Star className="w-7 h-7 fill-amber-400 text-amber-500" />
            </div>
            <div>
              <div className="text-2xl font-display font-bold text-cocoa-dark">{stars}</div>
              <div className="text-xs font-bold text-butter-deep">Total Golden Stars</div>
            </div>
          </div>

          <div className="rounded-3xl bg-babypink-soft border-2 border-babypink-rich p-4 flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center shadow-sm">
              <Award className="w-7 h-7 text-babypink-deep" />
            </div>
            <div>
              <div className="text-2xl font-display font-bold text-cocoa-dark">
                {badges.length} / {BADGE_DEFINITIONS.length}
              </div>
              <div className="text-xs font-bold text-babypink-deep">Badges Unlocked</div>
            </div>
          </div>

          <div className="rounded-3xl bg-white/95 border-2 border-lavender-mid p-4 flex flex-col justify-center">
            <div className="flex items-center justify-between text-xs font-bold text-cocoa-dark mb-2">
              <span>Library Reading Progress</span>
              <span className="text-lavender-deep">
                {completedBooks.length} / {books.length} Books ({progressPct}%)
              </span>
            </div>
            <div className="w-full h-3.5 rounded-full bg-lavender-soft overflow-hidden">
              <motion.div
                initial={false}
                animate={{ width: `${progressPct}%` }}
                transition={{ duration: 0.5 }}
                className="h-full rounded-full bg-gradient-to-r from-mint-rich via-lavender-rich to-babypink-rich"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Badges Showcase */}
      <div className="clay-card bg-white/90 border-2 border-white p-5 sm:p-6">
        <h2 className="text-lg sm:text-xl font-display font-bold text-cocoa-dark flex items-center gap-2 mb-4">
          <Award className="w-5 h-5 text-babypink-deep" />
          <span>My Collectible Badges</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {BADGE_DEFINITIONS.map((badge) => {
            const unlocked = badges.includes(badge.id);
            return (
              <div
                key={badge.id}
                className={`rounded-2xl border-2 p-3.5 flex items-start gap-3 transition-all ${
                  unlocked
                    ? `${badge.color} shadow-clay-sm`
                    : 'bg-gray-50/80 border-gray-200 text-gray-400 opacity-75'
                }`}
              >
                <div className="text-2xl shrink-0">
                  {unlocked ? badge.emoji : <Lock className="w-6 h-6 mt-0.5 text-gray-400" />}
                </div>
                <div>
                  <div className="font-display font-bold text-sm leading-tight">{badge.title}</div>
                  <div className="text-xs font-semibold mt-1 leading-snug">
                    {badge.description}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Recently Read Shelf */}
      <MiniShelf
        title="Recently Read"
        icon={Clock}
        iconColor="text-lavender-deep"
        books={recentBooks}
        emptyText="Open any book from the Bookshelves to start your reading adventure!"
        muted={muted}
        onSelectBook={onSelectBook}
      />

      {/* Favorites Shelf */}
      <MiniShelf
        title="My Favorite Books"
        icon={Heart}
        iconColor="text-babypink-deep"
        books={favoriteBooks}
        emptyText="Tap the heart icon on any story you love to save it right here!"
        muted={muted}
        onSelectBook={onSelectBook}
      />

      {/* Recommended For You Shelf */}
      <MiniShelf
        title={`Recommended For Ages ${profile?.ageGroup || '6–8'}`}
        icon={Sparkles}
        iconColor="text-amber-500"
        books={recommendedBooks}
        emptyText="Explore all shelves to discover new stories!"
        muted={muted}
        onSelectBook={onSelectBook}
      />
    </section>
  );
}
