import React, { useState, useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Heart,
  Pause,
  Play,
  Sparkles,
  Volume2,
} from 'lucide-react';
import SceneIllustration from './SceneIllustrations';
import ColoringCanvas from './ColoringCanvas';
import MascotBloomy from './MascotBloomy';
import { playPageTurn, playPop } from '../utils/soundEffects';

function splitIntoSentences(text) {
  if (!text) return [];
  return text
    .split(/(?<=[.!?/])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);
}

export default function BookReader({
  book,
  initialPage = 0,
  isFavorite = false,
  coloringWorks = {},
  muted = false,
  onBack,
  onToggleFavorite,
  onPageChange,
  onColorShape,
  onResetColorPage,
  onStartQuiz,
}) {
  const [pageIndex, setPageIndex] = useState(
    Math.min(initialPage, Math.max(0, book.pages.length - 1))
  );
  const [direction, setDirection] = useState(1);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [activeSentenceIdx, setActiveSentenceIdx] = useState(-1);

  const speechRunIdRef = useRef(0);

  const currentPage = book.pages[pageIndex];
  const totalPages = book.pages.length;
  const isLastPage = pageIndex === totalPages - 1;
  const sentences = useMemo(() => splitIntoSentences(currentPage?.text), [currentPage]);

  const stopSpeech = () => {
    speechRunIdRef.current += 1;
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
    setActiveSentenceIdx(-1);
  };

  useEffect(() => {
    return () => {
      speechRunIdRef.current += 1;
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  useEffect(() => {
    onPageChange(book.id, pageIndex);
  }, [book.id, pageIndex, onPageChange]);

  const speakSentenceAt = (idx, runId) => {
    if (runId !== speechRunIdRef.current) return;
    if (
      typeof window === 'undefined' ||
      !('speechSynthesis' in window) ||
      idx >= sentences.length
    ) {
      setIsSpeaking(false);
      setActiveSentenceIdx(-1);
      return;
    }

    setActiveSentenceIdx(idx);
    const utterance = new SpeechSynthesisUtterance(sentences[idx]);
    utterance.rate = 0.92;
    utterance.pitch = 1.08;

    utterance.onend = () => {
      if (runId === speechRunIdRef.current) {
        speakSentenceAt(idx + 1, runId);
      }
    };
    utterance.onerror = () => {
      if (runId === speechRunIdRef.current) {
        setIsSpeaking(false);
        setActiveSentenceIdx(-1);
      }
    };

    window.speechSynthesis.speak(utterance);
  };

  const handleToggleReadAloud = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return;
    }
    if (isSpeaking) {
      stopSpeech();
    } else {
      window.speechSynthesis.cancel();
      const newRunId = speechRunIdRef.current + 1;
      speechRunIdRef.current = newRunId;
      setIsSpeaking(true);
      speakSentenceAt(0, newRunId);
    }
  };

  const goToPage = (nextIdx) => {
    if (nextIdx < 0 || nextIdx >= totalPages) return;
    stopSpeech();
    setDirection(nextIdx > pageIndex ? 1 : -1);
    playPageTurn(muted);
    setPageIndex(nextIdx);
  };

  const bloomyMood =
    book.type === 'coloring'
      ? 'happy'
      : isLastPage
      ? 'cheering'
      : pageIndex === totalPages - 2
      ? 'sleeping'
      : 'reading';

  const bloomyTip =
    book.type === 'coloring'
      ? 'Tap a pastel color, then tap any shape!'
      : isSpeaking
      ? 'Listening carefully! Look at the yellow highlight.'
      : isLastPage
      ? 'Woohoo! Ready for a fun little quiz?'
      : 'Take your time or tap Read Aloud!';

  const progressPct = Math.round(((pageIndex + 1) / totalPages) * 100);

  return (
    <div className="mx-auto max-w-6xl px-3 sm:px-6 pt-3 pb-14">
      {/* Top Reader Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <button
          type="button"
          onClick={() => {
            stopSpeech();
            playPop(muted);
            onBack();
          }}
          className="clay-button inline-flex items-center gap-2 rounded-2xl bg-white px-4 py-2.5 text-sm font-display font-bold text-cocoa-dark border-2 border-lavender-soft"
        >
          <ArrowLeft className="w-4 h-4 text-lavender-deep" />
          <span>Back to Shelves</span>
        </button>

        <div className="flex items-center gap-2">
          {/* Read Aloud Control */}
          <button
            type="button"
            onClick={handleToggleReadAloud}
            className={`clay-button inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-display font-bold border-2 ${
              isSpeaking
                ? 'bg-butter-rich border-amber-400 text-cocoa-dark'
                : 'bg-mint-soft border-mint-rich text-mint-deep'
            }`}
          >
            {isSpeaking ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            <span>{isSpeaking ? 'Pause Story' : 'Read Aloud'}</span>
            <Volume2 className="w-4 h-4 opacity-75" />
          </button>

          {/* Favorite Toggle */}
          <button
            type="button"
            onClick={() => {
              playPop(muted);
              onToggleFavorite(book.id);
            }}
            aria-label={isFavorite ? 'Remove favorite' : 'Favorite this book'}
            className="p-2.5 rounded-2xl bg-white border-2 border-babypink-mid shadow-clay-sm hover:scale-105 transition-transform"
          >
            <Heart
              className={`w-5 h-5 ${
                isFavorite ? 'fill-babypink-deep text-babypink-deep' : 'text-cocoa-soft'
              }`}
            />
          </button>
        </div>
      </div>

      {/* Book Title & Progress Bar */}
      <div className="mb-4 rounded-3xl bg-white/85 border-2 border-lavender-soft px-5 py-3 shadow-clay-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-lavender-deep">
              {book.category} • Ages {book.ageGroup}
            </span>
            <h1 className="text-xl sm:text-2xl font-display font-bold text-cocoa-dark">
              {book.title}
            </h1>
          </div>
          <div className="rounded-full bg-lavender-soft px-3.5 py-1 text-xs sm:text-sm font-display font-bold text-lavender-deep">
            Page {pageIndex + 1} of {totalPages}
          </div>
        </div>
        <div className="w-full h-3 rounded-full bg-lavender-soft/70 overflow-hidden">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-lavender-rich via-babypink-rich to-mint-rich"
            initial={false}
            animate={{ width: `${progressPct}%` }}
            transition={{ duration: 0.35 }}
          />
        </div>
      </div>

      {/* Open-Book Spread */}
      <div className="relative rounded-4xl bg-gradient-to-br from-lavender-soft via-cream-warm to-babypink-soft p-2.5 sm:p-4 shadow-book border-4 border-white">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={pageIndex}
            custom={direction}
            initial={{ opacity: 0, rotateY: direction > 0 ? 12 : -12, x: direction * 24 }}
            animate={{ opacity: 1, rotateY: 0, x: 0 }}
            exit={{ opacity: 0, rotateY: direction > 0 ? -12 : 12, x: direction * -24 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="grid grid-cols-1 lg:grid-cols-2 rounded-3xl overflow-hidden bg-cream-warm border-2 border-lavender-mid/60"
          >
            {/* Left Page: Illustration or Coloring Canvas */}
            <div className="book-spine-left p-4 sm:p-6 flex flex-col items-center justify-center border-b-2 lg:border-b-0 lg:border-r-2 border-lavender-mid/40 bg-white/75 min-h-[290px] sm:min-h-[360px]">
              {book.type === 'coloring' ? (
                <ColoringCanvas
                  template={currentPage.coloringTemplate}
                  savedColors={coloringWorks?.[book.id]?.[pageIndex] || {}}
                  muted={muted}
                  onColorChange={(shapeId, colorHex) =>
                    onColorShape(book.id, pageIndex, shapeId, colorHex)
                  }
                  onResetPage={() => onResetColorPage(book.id, pageIndex)}
                />
              ) : (
                <div className="w-full max-w-md rounded-3xl overflow-hidden border-4 border-white shadow-clay">
                  <SceneIllustration sceneId={currentPage.sceneId} className="w-full h-auto" />
                </div>
              )}
            </div>

            {/* Right Page: Story Text & Bloomy Corner Buddy */}
            <div className="book-spine-right p-5 sm:p-8 flex flex-col justify-between bg-cream-soft min-h-[290px] sm:min-h-[360px]">
              <div>
                <div className="inline-block rounded-full bg-babypink-soft border border-babypink-mid px-3 py-1 text-xs font-display font-bold text-babypink-deep mb-3">
                  {currentPage.title}
                </div>

                <div className="text-lg sm:text-xl md:text-[22px] leading-relaxed font-body font-bold text-cocoa-dark space-y-2">
                  {sentences.map((sentence, idx) => {
                    const highlighted = isSpeaking && activeSentenceIdx === idx;
                    return (
                      <span
                        key={idx}
                        className={`inline transition-colors duration-200 rounded-lg px-1 ${
                          highlighted
                            ? 'bg-butter-rich text-cocoa-dark shadow-sm'
                            : ''
                        }`}
                      >
                        {sentence}{' '}
                      </span>
                    );
                  })}
                </div>
              </div>

              {/* Corner Bloomy + Navigation */}
              <div className="mt-6 pt-4 border-t-2 border-dashed border-lavender-mid/60 flex flex-col sm:flex-row items-center justify-between gap-4">
                <MascotBloomy
                  mood={bloomyMood}
                  size="sm"
                  message={bloomyTip}
                  bubblePosition="right"
                />

                <div className="flex items-center gap-2.5 self-end sm:self-center">
                  <button
                    type="button"
                    disabled={pageIndex === 0}
                    onClick={() => goToPage(pageIndex - 1)}
                    className={`clay-button inline-flex items-center gap-1 rounded-2xl px-4 py-3 font-display font-bold text-sm border-2 ${
                      pageIndex === 0
                        ? 'bg-gray-100 border-gray-200 text-gray-400 cursor-not-allowed shadow-none'
                        : 'bg-white border-lavender-mid text-cocoa-dark hover:bg-lavender-soft'
                    }`}
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Prev</span>
                  </button>

                  {!isLastPage ? (
                    <button
                      type="button"
                      onClick={() => goToPage(pageIndex + 1)}
                      className="clay-button inline-flex items-center gap-1 rounded-2xl bg-lavender-rich px-5 py-3 font-display font-bold text-sm text-cocoa-dark border-2 border-white hover:brightness-105"
                    >
                      <span>Next</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        stopSpeech();
                        playPop(muted);
                        onStartQuiz(book);
                      }}
                      className="clay-button inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-butter-rich via-babypink-rich to-mint-rich px-5 py-3 font-display font-bold text-sm sm:text-base text-cocoa-dark border-2 border-white hover:brightness-105"
                    >
                      <Sparkles className="w-4 h-4" />
                      <span>Play Story Quiz!</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
