import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, BookOpen, CheckCircle2, Sparkles, Star, TreeDeciduous } from 'lucide-react';
import MascotBloomy from './MascotBloomy';
import { BADGE_DEFINITIONS } from '../utils/storage';
import { playGentleTryAgain, playPop, playSuccess } from '../utils/soundEffects';

const OPTION_THEMES = [
  'bg-lavender-soft border-lavender-rich hover:bg-lavender-mid/70',
  'bg-babypink-soft border-babypink-rich hover:bg-babypink-mid/70',
  'bg-mint-soft border-mint-rich hover:bg-mint-mid/70',
];

export default function StoryQuiz({
  book,
  muted = false,
  onQuizComplete,
  onBackToLibrary,
  onGoToDashboard,
}) {
  const questions = book.quiz || [];
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedWrongIdx, setSelectedWrongIdx] = useState(null);
  const [solvedCurrent, setSolvedCurrent] = useState(false);
  const [hadWrongOnCurrent, setHadWrongOnCurrent] = useState(false);
  const [firstTryScore, setFirstTryScore] = useState(0);
  const [feedbackText, setFeedbackText] = useState('');
  const [quizResult, setQuizResult] = useState(null);

  const currentQuestion = questions[currentIdx];

  const handleChooseOption = (optIdx) => {
    if (solvedCurrent || !currentQuestion) return;

    if (optIdx === currentQuestion.correctIndex) {
      playSuccess(muted);
      setSolvedCurrent(true);
      setSelectedWrongIdx(null);
      const earnedFirstTry = !hadWrongOnCurrent;
      const nextScore = earnedFirstTry ? firstTryScore + 1 : firstTryScore;
      if (earnedFirstTry) {
        setFirstTryScore(nextScore);
      }
      setFeedbackText(earnedFirstTry ? 'Amazing!' : 'Well Done!');

      setTimeout(() => {
        if (currentIdx + 1 < questions.length) {
          setCurrentIdx((prev) => prev + 1);
          setSolvedCurrent(false);
          setHadWrongOnCurrent(false);
          setFeedbackText('');
        } else {
          const isPerfect = nextScore === questions.length;
          const totalStarsEarned = book.starsReward + (isPerfect ? 2 : 0);
          const result = onQuizComplete({
            book,
            firstTryScore: nextScore,
            totalQuestions: questions.length,
            starsEarned: totalStarsEarned,
            isPerfect,
          });
          setQuizResult({
            starsEarned: totalStarsEarned,
            isPerfect,
            firstTryScore: nextScore,
            newlyUnlockedBadges: result?.newlyUnlocked || [],
          });
        }
      }, 1150);
    } else {
      playGentleTryAgain(muted);
      setHadWrongOnCurrent(true);
      setSelectedWrongIdx(optIdx);
      setFeedbackText('Try Again!');
    }
  };

  if (quizResult) {
    const unlockedDefs = BADGE_DEFINITIONS.filter((b) =>
      quizResult.newlyUnlockedBadges.includes(b.id)
    );

    return (
      <div className="mx-auto max-w-3xl px-4 py-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="clay-card bg-gradient-to-b from-butter-soft via-cream-warm to-mint-soft border-4 border-white p-6 sm:p-10 text-center"
        >
          <div className="flex justify-center mb-4">
            <MascotBloomy
              mood="cheering"
              size="lg"
              message={
                quizResult.isPerfect
                  ? 'Perfect score! You are a Superstar!'
                  : 'Hooray! You finished the story!'
              }
            />
          </div>

          <h1 className="text-3xl sm:text-4xl font-display font-bold text-cocoa-dark">
            Story Complete! 🎉
          </h1>
          <p className="text-base font-bold text-cocoa-soft mt-1">
            You finished <span className="text-lavender-deep">{book.title}</span> and answered{' '}
            {quizResult.firstTryScore} of {questions.length} on the first try!
          </p>

          {/* Earned Stars Banner */}
          <div className="mt-6 inline-flex items-center gap-2.5 rounded-3xl bg-butter-rich border-2 border-amber-300 px-6 py-3 shadow-clay-sm">
            <Star className="w-7 h-7 fill-amber-400 text-amber-600" />
            <span className="text-2xl font-display font-bold text-cocoa-dark">
              +{quizResult.starsEarned} Golden Stars Earned!
            </span>
          </div>

          {/* Newly Unlocked Badges */}
          {unlockedDefs.length > 0 && (
            <div className="mt-7">
              <h2 className="inline-flex items-center gap-2 text-lg font-display font-bold text-cocoa-dark mb-3">
                <Award className="w-5 h-5 text-babypink-deep" />
                <span>New Badges Unlocked!</span>
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-xl mx-auto">
                {unlockedDefs.map((badge) => (
                  <motion.div
                    key={badge.id}
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className={`rounded-2xl border-2 p-3 flex items-center gap-3 text-left ${badge.color}`}
                  >
                    <span className="text-3xl">{badge.emoji}</span>
                    <div>
                      <div className="font-display font-bold text-sm">{badge.title}</div>
                      <div className="text-xs font-semibold opacity-85">{badge.description}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                playPop(muted);
                onBackToLibrary();
              }}
              className="clay-button inline-flex items-center justify-center gap-2 rounded-2xl bg-lavender-rich px-6 py-3.5 font-display font-bold text-cocoa-dark border-2 border-white"
            >
              <BookOpen className="w-5 h-5" />
              <span>Pick Another Book</span>
            </button>
            <button
              type="button"
              onClick={() => {
                playPop(muted);
                onGoToDashboard();
              }}
              className="clay-button inline-flex items-center justify-center gap-2 rounded-2xl bg-mint-rich px-6 py-3.5 font-display font-bold text-cocoa-dark border-2 border-white"
            >
              <TreeDeciduous className="w-5 h-5" />
              <span>Visit My Treehouse</span>
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-6 sm:py-10">
      <div className="clay-card bg-cream-warm border-4 border-white p-5 sm:p-8">
        {/* Quiz Header */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-babypink-soft border border-babypink-rich px-3 py-1 text-xs font-bold text-babypink-deep mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{book.title}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-display font-bold text-cocoa-dark">
              Let&apos;s Play a Little Quiz!
            </h1>
            <p className="text-sm font-bold text-cocoa-soft mt-0.5">
              Question {currentIdx + 1} of {questions.length}
            </p>
          </div>

          <MascotBloomy
            mood={solvedCurrent ? 'cheering' : 'encouraging'}
            size="sm"
            message={
              feedbackText
                ? feedbackText === 'Try Again!'
                  ? 'Almost! Give another button a tap!'
                  : `${feedbackText} Keep going!`
                : 'You remember this story! Pick an answer!'
            }
          />
        </div>

        {/* Question Card */}
        {currentQuestion && (
          <motion.div
            key={currentIdx}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-3xl bg-white border-2 border-lavender-soft p-5 sm:p-6 shadow-clay-sm"
          >
            <h2 className="text-xl sm:text-2xl font-display font-bold text-cocoa-dark mb-5">
              {currentQuestion.question}
            </h2>

            <div className="space-y-3">
              {currentQuestion.options.map((opt, idx) => {
                const isCorrectSolved = solvedCurrent && idx === currentQuestion.correctIndex;
                const isWrongSelected = selectedWrongIdx === idx;

                return (
                  <motion.button
                    key={opt}
                    type="button"
                    animate={
                      isWrongSelected
                        ? { x: [0, -10, 10, -8, 8, 0] }
                        : isCorrectSolved
                        ? { scale: [1, 1.03, 1] }
                        : {}
                    }
                    transition={{ duration: 0.4 }}
                    onClick={() => handleChooseOption(idx)}
                    className={`w-full text-left rounded-2xl border-2 px-5 py-4 font-display font-bold text-base sm:text-lg flex items-center justify-between gap-3 transition-all shadow-clay-sm ${
                      isCorrectSolved
                        ? 'bg-mint-rich border-mint-deep text-cocoa-dark ring-4 ring-mint-soft'
                        : isWrongSelected
                        ? 'bg-babypink-mid border-babypink-deep text-cocoa-dark'
                        : OPTION_THEMES[idx % OPTION_THEMES.length]
                    }`}
                  >
                    <span>{opt}</span>
                    {isCorrectSolved && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-xs font-bold text-mint-deep">
                        <CheckCircle2 className="w-4 h-4" />
                        {feedbackText}
                      </span>
                    )}
                    {isWrongSelected && !solvedCurrent && (
                      <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-babypink-deep">
                        Try Again!
                      </span>
                    )}
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        )}

        <div className="mt-5 flex justify-between items-center">
          <button
            type="button"
            onClick={() => {
              playPop(muted);
              onBackToLibrary();
            }}
            className="text-xs sm:text-sm font-bold text-cocoa-soft hover:text-lavender-deep underline"
          >
            Skip quiz & return to shelves
          </button>

          <div className="flex gap-1.5">
            {questions.map((_, idx) => (
              <span
                key={idx}
                className={`w-3 h-3 rounded-full transition-colors ${
                  idx < currentIdx
                    ? 'bg-mint-deep'
                    : idx === currentIdx
                    ? 'bg-lavender-deep'
                    : 'bg-lavender-soft'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
