import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const KissDay = () => {
  const navigate = useNavigate();
  const [kissed, setKissed] = useState(false);
  const [showHearts, setShowHearts] = useState(false);

  const handleKiss = () => {
    setKissed(true);
    setShowHearts(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-100 via-blush-100 to-rose-50 flex items-center justify-center p-4 relative overflow-hidden">
      
      {/* Blur overlay on kiss */}
      <AnimatePresence>
        {kissed && (
          <motion.div
            initial={{ opacity: 0, backdropFilter: 'blur(0px)' }}
            animate={{ opacity: 1, backdropFilter: 'blur(8px)' }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-rose-200/30 z-10"
          />
        )}
      </AnimatePresence>

      {/* Back button */}
      <button
        onClick={() => navigate('/')}
        className="absolute top-6 left-6 text-rose-700 hover:text-rose-800 transition-colors z-30"
      >
        <span className="text-2xl">←</span> <span className="ml-2">Back</span>
      </button>

      {/* Cascading hearts */}
      {showHearts && Array.from({ length: 50 }).map((_, i) => (
        <motion.div
          key={i}
          initial={{ 
            x: Math.random() * window.innerWidth,
            y: -50,
            opacity: 1,
            scale: 0
          }}
          animate={{
            y: window.innerHeight + 50,
            opacity: [0, 1, 1, 0],
            scale: [0, 1, 1, 0.5],
            rotate: [0, Math.random() * 360]
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            delay: i * 0.05,
            ease: "linear"
          }}
          className="absolute text-4xl pointer-events-none z-20"
        >
          💕
        </motion.div>
      ))}

      <div className="text-center max-w-2xl relative z-20">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-display text-6xl md:text-7xl font-bold text-rose-700 mb-6"
        >
          Kiss Day
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="font-script text-2xl text-rose-500 mb-12"
        >
          Sealed with a kiss
        </motion.p>

        <AnimatePresence mode="wait">
          {!kissed ? (
            <motion.div
              key="before-kiss"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.button
                onClick={handleKiss}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="text-[180px] cursor-pointer filter drop-shadow-2xl mb-8"
              >
                💋
              </motion.button>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-xl max-w-md mx-auto"
              >
                <p className="font-body text-lg text-rose-700">
                  Every kiss tells a story of love, passion, and connection
                </p>
              </motion.div>

              <p className="text-rose-400 text-sm mt-6 animate-pulse-soft">
                Tap for a kiss
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="after-kiss"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 }}
              className="bg-white/95 backdrop-blur-sm rounded-3xl p-12 shadow-2xl"
            >
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", delay: 0.6 }}
                className="text-8xl mb-6"
              >
                ❤️
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="font-display text-4xl font-bold text-rose-700 mb-6"
              >
                Your kisses are my favorite poetry
              </motion.h2>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="font-body text-lg text-rose-600 leading-relaxed mb-4"
              >
                In every kiss, I find a universe where time stands still and hearts speak louder than words.
              </motion.p>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2 }}
                className="font-script text-3xl text-rose-500 mt-6"
              >
                Forever yours 💋
              </motion.p>

              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.4 }}
                onClick={() => {
                  setKissed(false);
                  setShowHearts(false);
                }}
                className="mt-8 text-rose-500 hover:text-rose-600 font-body text-sm transition-colors"
              >
                Kiss again?
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default KissDay;
