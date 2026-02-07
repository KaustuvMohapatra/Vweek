import { motion } from 'framer-motion';
import DayCard from '../components/DayCard';
import FloatingHearts from '../components/FloatingHearts';
import { VALENTINE_DAYS, getCurrentDay } from '../utils/dateUtils';

const Home = () => {
  const currentDay = getCurrentDay();

  return (
    <div className="min-h-screen bg-gradient-to-br from-cream-50 via-blush-50 to-rose-50 relative">
      <FloatingHearts />
      
      <div className="relative z-10 container mx-auto px-4 py-12 max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="font-display text-6xl md:text-7xl font-bold text-rose-700 mb-4">
            Valentine Week
          </h1>
          <p className="font-script text-2xl md:text-3xl text-rose-500 mb-6">
            Eight days of love
          </p>
          
          {currentDay && (
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="inline-block bg-white/80 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg"
            >
              <p className="text-rose-600 font-medium">
                Today is <span className="font-display font-semibold">{currentDay.name}</span> {currentDay.emoji}
              </p>
            </motion.div>
          )}
        </motion.div>

        {/* Days Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {VALENTINE_DAYS.map((day, index) => (
            <DayCard key={day.id} day={day} index={index} />
          ))}
        </div>

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-center text-rose-400 text-sm"
        >
          <p className="font-script text-lg mb-2">Made with ❤️</p>
          <p className="text-xs text-rose-300">
            Each day unlocks at midnight • Come back tomorrow
          </p>
        </motion.footer>
      </div>
    </div>
  );
};

export default Home;
