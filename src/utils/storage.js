const STORAGE_KEY = 'bookbloom_library_state_v1';

export const BADGE_DEFINITIONS = [
  {
    id: 'first_story',
    title: 'First Story Finished',
    emoji: '🌱',
    description: 'Finished reading your very first BookBloom story!',
    color: 'bg-mint-soft border-mint-rich text-mint-deep',
  },
  {
    id: 'quiz_whiz',
    title: 'Quiz Whiz',
    emoji: '🌟',
    description: 'Got every question right on the first try in a story quiz!',
    color: 'bg-butter-soft border-butter-rich text-butter-deep',
  },
  {
    id: 'coloring_artist',
    title: 'Coloring Artist',
    emoji: '🎨',
    description: 'Painted shapes in a Drawing & Colouring book!',
    color: 'bg-babypink-soft border-babypink-rich text-babypink-deep',
  },
  {
    id: 'alphabet_ace',
    title: 'Alphabet Ace',
    emoji: '🔤',
    description: 'Completed an Alphabet Book adventure!',
    color: 'bg-lavender-soft border-lavender-rich text-lavender-deep',
  },
  {
    id: 'rhyme_star',
    title: 'Rhyme Time Star',
    emoji: '🎵',
    description: 'Sang along through a Nursery Rhyme book!',
    color: 'bg-babypink-soft border-babypink-rich text-babypink-deep',
  },
  {
    id: 'fairy_dreamer',
    title: 'Fairy Tale Dreamer',
    emoji: '🧚',
    description: 'Visited an Enchanted Fairy Tale kingdom!',
    color: 'bg-lavender-soft border-lavender-rich text-lavender-deep',
  },
  {
    id: 'bookworm_explorer',
    title: 'Bookworm Explorer',
    emoji: '📚',
    description: 'Finished 3 or more magical books!',
    color: 'bg-mint-soft border-mint-rich text-mint-deep',
  },
  {
    id: 'super_star',
    title: 'Super Star Reader',
    emoji: '🏆',
    description: 'Collected 25 or more golden stars!',
    color: 'bg-butter-soft border-butter-rich text-butter-deep',
  },
];

export const DEFAULT_STATE = {
  profile: null, // { nickname, avatar, ageGroup, gender }
  stars: 0,
  badges: [],
  favorites: [],
  completedBooks: [],
  readingProgress: {},
  recentlyRead: [],
  quizScores: {},
  coloringWorks: {},
  soundMuted: false,
};

export function loadLibraryState() {
  if (typeof window === 'undefined') return DEFAULT_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_STATE,
      ...parsed,
      readingProgress: parsed.readingProgress || {},
      quizScores: parsed.quizScores || {},
      coloringWorks: parsed.coloringWorks || {},
      badges: Array.isArray(parsed.badges) ? parsed.badges : [],
      favorites: Array.isArray(parsed.favorites) ? parsed.favorites : [],
      completedBooks: Array.isArray(parsed.completedBooks) ? parsed.completedBooks : [],
      recentlyRead: Array.isArray(parsed.recentlyRead) ? parsed.recentlyRead : [],
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function saveLibraryState(state) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function clearLibraryState() {
  if (typeof window === 'undefined') return DEFAULT_STATE;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore
  }
  return DEFAULT_STATE;
}

export function computeNewBadges(state, { book, perfectQuiz = false, coloredAny = false } = {}) {
  const earned = new Set(state.badges || []);
  const newlyUnlocked = [];

  const grant = (id) => {
    if (!earned.has(id)) {
      earned.add(id);
      newlyUnlocked.push(id);
    }
  };

  if ((state.completedBooks || []).length >= 1) grant('first_story');
  if (perfectQuiz) grant('quiz_whiz');
  if (coloredAny || Object.keys(state.coloringWorks || {}).length > 0) grant('coloring_artist');
  if (book?.category === 'Alphabet Books') grant('alphabet_ace');
  if (book?.category === 'Nursery Rhymes') grant('rhyme_star');
  if (book?.category === 'Enchanted Fairy Tales') grant('fairy_dreamer');
  if ((state.completedBooks || []).length >= 3) grant('bookworm_explorer');
  if ((state.stars || 0) >= 25) grant('super_star');

  return {
    allBadges: Array.from(earned),
    newlyUnlocked,
  };
}
