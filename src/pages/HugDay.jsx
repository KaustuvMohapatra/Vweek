import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const HugDay = () => {
  const navigate = useNavigate();
  const [isHugging, setIsHugging] = useState(false);
  const [hugProgress, setHugProgress] = useState(0);
  const [hugComplete, setHugComplete] = useState(false);
  const timerRef = useRef(null);
  const progressRef = useRef(null);

  const startHug = () => {
    setIsHugging(true);
    setHugProgress(0);
    
    // Start progress animation
    const startTime = Date.now();
    const duration = 3000; // 3 seconds
    
    progressRef.current = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min((elapsed / duration) * 100, 100);
      setHugProgress(progress);
      
      if (progress >= 100) {
        clearInterval(progressRef.current);
        setHugComplete(true);
      }
    }, 16);
  };

  const endHug = () => {
    setIsHugging(false);
    if (progressRef.current) {
      clearInterval(progressRef.current);
    }
    if (hugProgress < 100) {
      setHugProgress(0);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blush-50 via-rose-50 to-cream-50 flex items-center justify-center p-4 relative overflow-hidden">
      
      {/* Warmth overlay when hugging */}
      <AnimatePresence>
        {isHugging && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.3 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-gradient-to-br from-rose-300 to-rose-400 pointer-events-none"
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

      {/* Floating hearts during hug */}
      {isHugging && Array.from({ length: 20 }).map((_, i) => (
        <motion.div
          key={i}
          initial={{ 
            x: window.innerWidth / 2,
            y: window.innerHeight / 2,
            opacity: 0,
            scale: 0
          }}
          animate={{
            x: window.innerWidth / 2 + (Math.random() - 0.5) * 400,
            y: window.innerHeight / 2 - Math.random() * 300,
            opacity: [0, 0.6, 0],
            scale: [0, 1, 0.5]
          }}
          transition={{
            duration: 2,
            delay: i * 0.1,
            repeat: Infinity,
            repeatDelay: 1
          }}
          className="absolute text-4xl pointer-events-none"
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
          Hug Day
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="font-script text-2xl text-rose-500 mb-12"
        >
          Warmth and closeness
        </motion.p>

        <AnimatePresence mode="wait">
          {!hugComplete ? (
            <motion.div
              key="hug-interactive"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {/* Interactive hug button */}
              <div className="mb-8">
                <motion.button
                  onMouseDown={startHug}
                  onMouseUp={endHug}
                  onMouseLeave={endHug}
                  onTouchStart={startHug}
                  onTouchEnd={endHug}
                  whileHover={{ scale: 1.05 }}
                  animate={isHugging ? {
                    scale: [1, 1.1, 1.05],
                  } : {}}
                  transition={{ duration: 0.3 }}
                  className="text-[160px] cursor-pointer filter drop-shadow-2xl touch-none select-none"
                >
                  🤗
                </motion.button>
              </div>

              {/* Progress bar */}
              <div className="max-w-md mx-auto mb-6">
                <div className="h-3 bg-rose-100 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-rose-400 to-rose-500"
                    style={{ width: `${hugProgress}%` }}
                  />
                </div>
              </div>

              {/* Instructions */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-xl"
              >
                <p className="font-body text-lg text-rose-700">
                  {isHugging 
                    ? "Hold tight... feel the warmth 💕" 
                    : "Press and hold for a warm hug"}
                </p>
              </motion.div>
            </motion.div>
          ) : (
            <motion.div
              key="hug-complete"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white/90 backdrop-blur-sm rounded-3xl p-12 shadow-2xl"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: [0, 1.2, 1] }}
                transition={{ duration: 0.6 }}
                className="text-8xl mb-6"
              >
                💖
              </motion.div>
              
              <h2 className="font-display text-4xl font-bold text-rose-700 mb-4">
                That was beautiful
              </h2>
              
              <p className="font-body text-lg text-rose-600 leading-relaxed mb-6">
                In your embrace, I've found my safe haven. Every hug reminds me that home isn't a place—it's wherever you are.
              </p>
              
              <p className="font-script text-3xl text-rose-500 mb-8">
                Forever in your arms 🤗
              </p>

              <button
                onClick={() => setHugComplete(false)}
                className="text-rose-500 hover:text-rose-600 font-body text-sm transition-colors"
              >
                Hug again?
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default HugDay;
