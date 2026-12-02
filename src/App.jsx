import React, { useState, useEffect, useCallback } from 'react';
import { BOOKS_DATA } from './data/booksData';
import FloatingAtmosphere from './components/FloatingAtmosphere';
import WelcomeModal from './components/WelcomeModal';
import LibraryEntrance from './components/LibraryEntrance';
import Navbar from './components/Navbar';
import BookshelfCategory from './components/BookshelfCategory';
import BookReader from './components/BookReader';
import StoryQuiz from './components/StoryQuiz';
import ChildDashboard from './components/ChildDashboard';
import {
  clearLibraryState,
  computeNewBadges,
  DEFAULT_STATE,
  loadLibraryState,
  saveLibraryState,
} from './utils/storage';
import { playPop } from './utils/soundEffects';

export default function App() {
  const [libraryState, setLibraryState] = useState(() => loadLibraryState());
  const [showEntrance, setShowEntrance] = useState(false);
  const [editingProfile, setEditingProfile] = useState(false);
  const [view, setView] = useState('library'); // 'library' | 'dashboard' | 'reader' | 'quiz'
  const [activeBookId, setActiveBookId] = useState(null);

  useEffect(() => {
    saveLibraryState(libraryState);
  }, [libraryState]);

  const activeBook = BOOKS_DATA.find((b) => b.id === activeBookId) || null;
  const muted = Boolean(libraryState.soundMuted);

  const handleProfileSave = (newProfile) => {
    const isFirstVisit = !libraryState.profile;
    setLibraryState((prev) => ({
      ...prev,
      profile: newProfile,
    }));
    setEditingProfile(false);
    if (isFirstVisit) {
      setShowEntrance(true);
    }
  };

  const handleToggleMute = () => {
    setLibraryState((prev) => {
      const nextMuted = !prev.soundMuted;
      if (!nextMuted) playPop(false);
      return { ...prev, soundMuted: nextMuted };
    });
  };

  const handleToggleFavorite = (bookId) => {
    setLibraryState((prev) => {
      const exists = prev.favorites.includes(bookId);
      const favorites = exists
        ? prev.favorites.filter((id) => id !== bookId)
        : [bookId, ...prev.favorites];
      return { ...prev, favorites };
    });
  };

  const handleSelectBook = (book) => {
    setActiveBookId(book.id);
    setLibraryState((prev) => ({
      ...prev,
      recentlyRead: [book.id, ...prev.recentlyRead.filter((id) => id !== book.id)].slice(0, 6),
    }));
    setView('reader');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePageChange = useCallback((bookId, pageIdx) => {
    setLibraryState((prev) => {
      if (prev.readingProgress[bookId] === pageIdx) return prev;
      return {
        ...prev,
        readingProgress: {
          ...prev.readingProgress,
          [bookId]: pageIdx,
        },
      };
    });
  }, []);

  const handleColorShape = (bookId, pageIdx, shapeId, colorHex) => {
    setLibraryState((prev) => {
      const prevBookColors = prev.coloringWorks[bookId] || {};
      const prevPageColors = prevBookColors[pageIdx] || {};
      const nextState = {
        ...prev,
        coloringWorks: {
          ...prev.coloringWorks,
          [bookId]: {
            ...prevBookColors,
            [pageIdx]: {
              ...prevPageColors,
              [shapeId]: colorHex,
            },
          },
        },
      };
      const { allBadges } = computeNewBadges(nextState, { coloredAny: true });
      return { ...nextState, badges: allBadges };
    });
  };

  const handleResetColorPage = (bookId, pageIdx) => {
    setLibraryState((prev) => {
      const prevBookColors = { ...(prev.coloringWorks[bookId] || {}) };
      delete prevBookColors[pageIdx];
      return {
        ...prev,
        coloringWorks: {
          ...prev.coloringWorks,
          [bookId]: prevBookColors,
        },
      };
    });
  };

  const handleQuizComplete = ({ book, firstTryScore, totalQuestions, starsEarned, isPerfect }) => {
    let newlyUnlockedBadges = [];
    setLibraryState((prev) => {
      const completedBooks = prev.completedBooks.includes(book.id)
        ? prev.completedBooks
        : [...prev.completedBooks, book.id];
      const nextStars = prev.stars + starsEarned;
      const nextDraft = {
        ...prev,
        stars: nextStars,
        completedBooks,
        quizScores: {
          ...prev.quizScores,
          [book.id]: {
            score: firstTryScore,
            total: totalQuestions,
            bestStars: Math.max(prev.quizScores[book.id]?.bestStars || 0, starsEarned),
          },
        },
      };
      const { allBadges, newlyUnlocked } = computeNewBadges(nextDraft, {
        book,
        perfectQuiz: isPerfect,
      });
      newlyUnlockedBadges = newlyUnlocked;
      return {
        ...nextDraft,
        badges: allBadges,
      };
    });

    // Also compute synchronously so StoryQuiz celebration modal displays newly unlocked badges right away
    const previewCompleted = libraryState.completedBooks.includes(book.id)
      ? libraryState.completedBooks
      : [...libraryState.completedBooks, book.id];
    const previewDraft = {
      ...libraryState,
      stars: libraryState.stars + starsEarned,
      completedBooks: previewCompleted,
    };
    const previewBadges = computeNewBadges(previewDraft, {
      book,
      perfectQuiz: isPerfect,
    });

    return {
      newlyUnlocked:
        newlyUnlockedBadges.length > 0 ? newlyUnlockedBadges : previewBadges.newlyUnlocked,
    };
  };

  const handleResetProfile = () => {
    const fresh = clearLibraryState();
    setLibraryState({ ...DEFAULT_STATE, ...fresh });
    setActiveBookId(null);
    setView('library');
    setShowEntrance(false);
  };

  // First visit onboarding
  if (!libraryState.profile) {
    return (
      <div className="relative min-h-screen">
        <FloatingAtmosphere />
        <WelcomeModal muted={muted} onComplete={handleProfileSave} />
      </div>
    );
  }

  // Animated Double-Door Library Entrance
  if (showEntrance) {
    return (
      <div className="relative min-h-screen">
        <FloatingAtmosphere />
        <LibraryEntrance
          profile={libraryState.profile}
          muted={muted}
          onEnterComplete={() => {
            setShowEntrance(false);
            setView('library');
          }}
        />
      </div>
    );
  }

  return (
    <div className="relative min-h-screen flex flex-col">
      <FloatingAtmosphere />

      <div className="relative z-10 flex-1">
        <Navbar
          profile={libraryState.profile}
          stars={libraryState.stars}
          activeView={view === 'dashboard' ? 'dashboard' : 'library'}
          onNavigate={(nextView) => {
            setView(nextView);
            if (nextView !== 'reader' && nextView !== 'quiz') {
              setActiveBookId(null);
            }
          }}
          muted={muted}
          onToggleMute={handleToggleMute}
          onReplayEntrance={() => setShowEntrance(true)}
        />

        {view === 'library' && (
          <BookshelfCategory
            books={BOOKS_DATA}
            profile={libraryState.profile}
            favorites={libraryState.favorites}
            completedBooks={libraryState.completedBooks}
            muted={muted}
            onSelectBook={handleSelectBook}
            onToggleFavorite={handleToggleFavorite}
          />
        )}

        {view === 'reader' && activeBook && (
          <BookReader
            book={activeBook}
            initialPage={libraryState.readingProgress[activeBook.id] || 0}
            isFavorite={libraryState.favorites.includes(activeBook.id)}
            coloringWorks={libraryState.coloringWorks}
            muted={muted}
            onBack={() => setView('library')}
            onToggleFavorite={handleToggleFavorite}
            onPageChange={handlePageChange}
            onColorShape={handleColorShape}
            onResetColorPage={handleResetColorPage}
            onStartQuiz={() => setView('quiz')}
          />
        )}

        {view === 'quiz' && activeBook && (
          <StoryQuiz
            book={activeBook}
            muted={muted}
            onQuizComplete={handleQuizComplete}
            onBackToLibrary={() => {
              setActiveBookId(null);
              setView('library');
            }}
            onGoToDashboard={() => {
              setActiveBookId(null);
              setView('dashboard');
            }}
          />
        )}

        {view === 'dashboard' && (
          <ChildDashboard
            profile={libraryState.profile}
            books={BOOKS_DATA}
            stars={libraryState.stars}
            badges={libraryState.badges}
            favorites={libraryState.favorites}
            completedBooks={libraryState.completedBooks}
            recentlyRead={libraryState.recentlyRead}
            muted={muted}
            onSelectBook={handleSelectBook}
            onEditProfile={() => setEditingProfile(true)}
            onResetProfile={handleResetProfile}
          />
        )}
      </div>

      {editingProfile && (
        <WelcomeModal
          initialProfile={libraryState.profile}
          isEditing
          muted={muted}
          onComplete={handleProfileSave}
          onCancel={() => setEditingProfile(false)}
        />
      )}
    </div>
  );
}
