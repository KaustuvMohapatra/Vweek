import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { getDayStatus, getDaysUntil, formatDate } from '../utils/dateUtils';

const DayCard = ({ day, index }) => {
  const navigate = useNavigate();
  const status = getDayStatus(day.date);
  const isLocked = status === 'locked';
  const daysUntil = getDaysUntil(day.date);

  const handleClick = () => {
    if (!isLocked) {
      navigate(`/day/${day.id}`);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={!isLocked ? { scale: 1.03, y: -5 } : {}}
      whileTap={!isLocked ? { scale: 0.98 } : {}}
      onClick={handleClick}
      className={`
        relative overflow-hidden rounded-2xl p-6 
        ${isLocked ? 'cursor-not-allowed' : 'cursor-pointer'}
        ${isLocked ? 'opacity-60' : 'opacity-100'}
        backdrop-blur-sm
        transition-all duration-300
      `}
      style={{
        background: isLocked 
          ? 'linear-gradient(135deg, rgba(254, 226, 226, 0.3), rgba(252, 231, 231, 0.3))'
          : `linear-gradient(135deg, var(--tw-gradient-stops))`
      }}
    >
      {/* Lock overlay */}
      {isLocked && (
        <div className="absolute inset-0 backdrop-blur-[2px] flex items-center justify-center bg-white/20 z-10">
          <div className="text-center">
            <div className="text-4xl mb-2">🔒</div>
            <p className="text-sm text-rose-600 font-medium">
              {daysUntil === 1 ? 'Tomorrow' : `In ${daysUntil} days`}
            </p>
          </div>
        </div>
      )}

      {/* Card content */}
      <div className="relative z-0">
        <div className="text-5xl mb-3">{day.emoji}</div>
        <h3 className="font-display text-2xl font-semibold text-rose-800 mb-2">
          {day.name}
        </h3>
        <p className="text-sm text-rose-600/80 mb-3">
          {formatDate(day.date)}
        </p>
        <p className="text-sm text-rose-700/70 italic">
          {day.description}
        </p>

        {/* Status indicator */}
        {status === 'unlocked' && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute top-4 right-4 w-3 h-3 bg-rose-500 rounded-full animate-pulse-soft"
          />
        )}
      </div>

      {/* Decorative gradient overlay */}
      <div className={`absolute inset-0 bg-gradient-to-br ${day.color} opacity-10 -z-10`} />
    </motion.div>
  );
};

export default DayCard;
