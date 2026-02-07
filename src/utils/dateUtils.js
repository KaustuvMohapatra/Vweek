// Valentine Week Days Configuration
export const VALENTINE_DAYS = [
  {
    id: 'rose',
    name: 'Rose Day',
    date: '2026-02-07',
    emoji: '🌹',
    color: 'from-rose-400 to-rose-500',
    description: 'A symbol of love and passion'
  },
  {
    id: 'propose',
    name: 'Propose Day',
    date: '2026-02-08',
    emoji: '💍',
    color: 'from-rose-300 to-rose-400',
    description: 'Express your heart'
  },
  {
    id: 'chocolate',
    name: 'Chocolate Day',
    date: '2026-02-09',
    emoji: '🍫',
    color: 'from-amber-400 to-rose-400',
    description: 'Sweet moments to share'
  },
  {
    id: 'teddy',
    name: 'Teddy Day',
    date: '2026-02-10',
    emoji: '🧸',
    color: 'from-blush-300 to-blush-400',
    description: 'Cuddles and comfort'
  },
  {
    id: 'promise',
    name: 'Promise Day',
    date: '2026-02-11',
    emoji: '🤝',
    color: 'from-rose-200 to-rose-300',
    description: 'Forever starts here'
  },
  {
    id: 'hug',
    name: 'Hug Day',
    date: '2026-02-12',
    emoji: '🤗',
    color: 'from-blush-200 to-blush-300',
    description: 'Warmth and closeness'
  },
  {
    id: 'kiss',
    name: 'Kiss Day',
    date: '2026-02-13',
    emoji: '💋',
    color: 'from-rose-400 to-rose-500',
    description: 'Sealed with a kiss'
  },
  {
    id: 'valentine',
    name: "Valentine's Day",
    date: '2026-02-14',
    emoji: '❤️',
    color: 'from-rose-500 to-rose-600',
    description: 'Celebrate love together'
  }
];

// Dev mode flag - set to true to unlock all days for testing
export const DEV_MODE = false;

/**
 * Get day status (locked, unlocked, past)
 */
export const getDayStatus = (dayDate) => {
  if (DEV_MODE) return 'unlocked';
  
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  const targetDate = new Date(dayDate);
  targetDate.setHours(0, 0, 0, 0);
  
  if (targetDate > today) return 'locked';
  if (targetDate < today) return 'past';
  return 'unlocked';
};

/**
 * Check if a day is accessible
 */
export const isDayAccessible = (dayDate) => {
  const status = getDayStatus(dayDate);
  return status === 'unlocked' || status === 'past';
};

/**
 * Get current active day
 */
export const getCurrentDay = () => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  return VALENTINE_DAYS.find(day => {
    const dayDate = new Date(day.date);
    dayDate.setHours(0, 0, 0, 0);
    return dayDate.getTime() === today.getTime();
  });
};

/**
 * Get days remaining until a date
 */
export const getDaysUntil = (dayDate) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  const targetDate = new Date(dayDate);
  targetDate.setHours(0, 0, 0, 0);
  
  const diffTime = targetDate - today;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  return diffDays;
};

/**
 * Format date beautifully
 */
export const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { 
    month: 'long', 
    day: 'numeric' 
  });
};
