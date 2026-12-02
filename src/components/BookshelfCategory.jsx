import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, CheckCircle2, Heart, Palette, Sparkles, Star } from 'lucide-react';
import { BOOK_CATEGORIES } from '../data/booksData';
import SceneIllustration from './SceneIllustrations';
import MascotBloomy from './MascotBloomy';
import { playPop } from '../utils/soundEffects';

export default function BookshelfCategory({
  books = [],
  profile,
  favorites = [],
  completedBooks = [],
  muted = false,
  onSelectBook,
  onToggleFavorite,
}) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const visibleCategories =
    selectedCategory === 'All'
      ? BOOK_CATEGORIES
      : BOOK_CATEGORIES.filter((c) => c.id === selectedCategory);

  const childAge = profile?.ageGroup || '6–8';

  return (
    <section className="mx-auto max-w-6xl px-4 sm:px-6 pb-16 pt-4">
      {/* Welcome Banner with Bloomy */}
      <div className="clay-card bg-gradient-to-r from-lavender-soft/90 via-cream-warm to-mint-soft/90 border-2 border-white p-5 sm:p-6 mb-7 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-center md:text-left">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-lavender-deep border border-lavender-mid mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Picked for Age {childAge} • All Shelves Unlocked!</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-cocoa-dark">
            Explore the Magical Bookshelves
          </h1>
          <p className="text-sm sm:text-base text-cocoa-soft font-semibold mt-1">
            Tap any book to read, listen aloud, paint coloring pages, and earn golden stars!
          </p>
        </div>

        <MascotBloomy
          mood="happy"
          size="sm"
          message={`Books with a sparkle match age ${childAge}!`}
          bubblePosition="left"
        />
      </div>

      {/* Category Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6">
        <button
          type="button"
          onClick={() => {
            playPop(muted);
            setSelectedCategory('All');
          }}
          className={`shrink-0 rounded-2xl px-4 py-2.5 text-xs sm:text-sm font-display font-bold border-2 transition-all ${
            selectedCategory === 'All'
              ? 'bg-butter-rich border-amber-300 text-cocoa-dark shadow-clay-sm'
              : 'bg-white/85 border-lavender-soft text-cocoa-soft hover:border-lavender-rich'
          }`}
        >
          📚 All Shelves ({books.length})
        </button>

        {BOOK_CATEGORIES.map((cat) => {
          const active = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                playPop(muted);
                setSelectedCategory(cat.id);
              }}
              className={`shrink-0 inline-flex items-center gap-1.5 rounded-2xl px-4 py-2.5 text-xs sm:text-sm font-display font-bold border-2 transition-all ${
                active
                  ? `${cat.accentBg} ${cat.accentBorder} text-cocoa-dark shadow-clay-sm`
                  : 'bg-white/85 border-lavender-soft text-cocoa-soft hover:border-lavender-rich'
              }`}
            >
              <span>{cat.emoji}</span>
              <span>{cat.label}</span>
            </button>
          );
        })}
      </div>

      {/* Bookshelf Sections */}
      <div className="space-y-10">
        {visibleCategories.map((category) => {
          const shelfBooks = books.filter((b) => b.category === category.id);
          return (
            <div key={category.id} className="relative">
              {/* Shelf Header */}
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-1 mb-4 px-1">
                <div>
                  <h2 className="text-xl sm:text-2xl font-display font-bold text-cocoa-dark flex items-center gap-2">
                    <span>{category.emoji}</span>
                    <span>{category.label}</span>
                  </h2>
                  <p className="text-xs sm:text-sm font-semibold text-cocoa-soft">
                    {category.description}
                  </p>
                </div>
              </div>

              {/* Books Grid sitting atop illustrated wooden/pastel shelf */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 px-2 sm:px-4">
                {shelfBooks.map((book, idx) => {
                  const isRecommended = book.ageGroup === childAge;
                  const isFavorite = favorites.includes(book.id);
                  const isCompleted = completedBooks.includes(book.id);
                  const isColoring = book.type === 'coloring';

                  return (
                    <motion.article
                      key={book.id}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.08 }}
                      whileHover={{ y: -5 }}
                      className={`relative clay-card bg-gradient-to-br ${book.coverTheme} border-4 border-white p-4 sm:p-5 flex flex-col sm:flex-row gap-4 ${
                        isRecommended ? 'ring-4 ring-butter-rich/80' : ''
                      }`}
                    >
                      {/* Top Badges */}
                      <div className="flex items-center justify-between sm:hidden mb-1">
                        {isRecommended ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-butter-rich px-2.5 py-0.5 text-[11px] font-bold text-cocoa-dark shadow-sm">
                            <Sparkles className="w-3 h-3 text-amber-600" />
                            Recommended
                          </span>
                        ) : (
                          <span />
                        )}
                        <button
                          type="button"
                          onClick={() => {
                            playPop(muted);
                            onToggleFavorite(book.id);
                          }}
                          aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
                          className="p-2 rounded-full bg-white/90 shadow-sm"
                        >
                          <Heart
                            className={`w-4 h-4 ${
                              isFavorite
                                ? 'fill-babypink-deep text-babypink-deep'
                                : 'text-cocoa-soft'
                            }`}
                          />
                        </button>
                      </div>

                      {/* Book Cover Illustration */}
                      <div className="relative w-full sm:w-44 h-44 shrink-0 rounded-2xl overflow-hidden border-2 border-white/90 shadow-clay-sm bg-white">
                        <SceneIllustration sceneId={book.coverScene} className="w-full h-full object-cover" />
                        {isCompleted && (
                          <div className="absolute bottom-2 left-2 inline-flex items-center gap-1 rounded-full bg-mint-soft/95 border border-mint-deep px-2.5 py-0.5 text-[11px] font-bold text-mint-deep">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Read!</span>
                          </div>
                        )}
                      </div>

                      {/* Book Metadata & CTA */}
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <div className="hidden sm:flex items-center justify-between gap-2 mb-2">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="rounded-full bg-white/90 px-2.5 py-0.5 text-xs font-bold text-lavender-deep border border-lavender-mid">
                                Ages {book.ageGroup}
                              </span>
                              {isRecommended && (
                                <span className="inline-flex items-center gap-1 rounded-full bg-butter-rich px-2.5 py-0.5 text-[11px] font-bold text-cocoa-dark shadow-sm">
                                  <Sparkles className="w-3 h-3 text-amber-600" />
                                  For You
                                </span>
                              )}
                            </div>

                            <button
                              type="button"
                              onClick={() => {
                                playPop(muted);
                                onToggleFavorite(book.id);
                              }}
                              aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
                              className="p-2 rounded-full bg-white/90 hover:scale-110 transition-transform shadow-sm"
                            >
                              <Heart
                                className={`w-4 h-4 ${
                                  isFavorite
                                    ? 'fill-babypink-deep text-babypink-deep'
                                    : 'text-cocoa-soft'
                                }`}
                              />
                            </button>
                          </div>

                          <h3 className="text-lg sm:text-xl font-display font-bold text-cocoa-dark leading-snug">
                            {book.title}
                          </h3>
                          <p className="text-xs font-bold text-cocoa-soft/80 mt-0.5">
                            by {book.author} • {book.pages.length} pages
                          </p>
                          <p className="text-xs sm:text-sm font-semibold text-cocoa-soft mt-2 line-clamp-2">
                            {book.tagline}
                          </p>
                        </div>

                        <div className="mt-4 flex items-center justify-between gap-2">
                          <div className="inline-flex items-center gap-1 rounded-xl bg-white/85 px-2.5 py-1 text-xs font-display font-bold text-butter-deep border border-butter-rich">
                            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                            <span>+{book.starsReward} Stars</span>
                          </div>

                          <button
                            type="button"
                            onClick={() => {
                              playPop(muted);
                              onSelectBook(book);
                            }}
                            className="clay-button inline-flex items-center gap-1.5 rounded-2xl bg-white px-4 py-2.5 text-sm font-display font-bold text-cocoa-dark hover:bg-butter-soft"
                          >
                            {isColoring ? (
                              <>
                                <Palette className="w-4 h-4 text-babypink-deep" />
                                <span>Color Now</span>
                              </>
                            ) : (
                              <>
                                <BookOpen className="w-4 h-4 text-lavender-deep" />
                                <span>Read Now</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </div>

              {/* Illustrated Wooden/Pastel Bookshelf Ledge */}
              <div className="mt-4 h-5 rounded-full bookshelf-ledge mx-1" aria-hidden="true" />
            </div>
          );
        })}
      </div>
    </section>
  );
}
