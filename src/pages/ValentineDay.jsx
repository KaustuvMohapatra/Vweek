import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const ValentineDay = () => {
  const navigate = useNavigate();
  const [showMessage, setShowMessage] = useState(false);
  const [confetti, setConfetti] = useState([]);
  const [musicPlaying, setMusicPlaying] = useState(false);

  useEffect(() => {
    // Show message after initial animation
    const timer = setTimeout(() => setShowMessage(true), 1000);
    
    // Generate confetti
    const newConfetti = Array.from({ length: 100 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      delay: Math.random() * 2,
      duration: 3 + Math.random() * 2,
      rotation: Math.random() * 360,
      color: ['#f43f5e', '#fb7185', '#fda4af', '#fecdd3'][Math.floor(Math.random() * 4)]
    }));
    setConfetti(newConfetti);

    return () => clearTimeout(timer);
  }, []);

  const words = [
    { text: "Thank you", delay: 0 },
    { text: "for being", delay: 0.3 },
    { text: "my forever", delay: 0.6 },
    { text: "❤️", delay: 0.9 }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-100 via-rose-50 to-blush-50 flex items-center justify-center p-4 relative overflow-hidden">
      
      {/* Confetti */}
      {confetti.map((piece) => (
        <motion.div
          key={piece.id}
          className="absolute w-3 h-3 rounded-full pointer-events-none"
          style={{
            left: `${piece.x}%`,
            backgroundColor: piece.color,
            top: '-10px'
          }}
          animate={{
            y: [0, window.innerHeight + 50],
            x: [0, (Math.random() - 0.5) * 200],
            rotate: [0, piece.rotation],
            opacity: [1, 1, 0]
          }}
          transition={{
            duration: piece.duration,
            delay: piece.delay,
            repeat: Infinity,
            ease: "linear"
          }}
        />
      ))}

      {/* Back button */}
      <button
        onClick={() => navigate('/')}
        className="absolute top-6 left-6 text-rose-700 hover:text-rose-800 transition-colors z-30"
      >
        <span className="text-2xl">←</span> <span className="ml-2">Back</span>
      </button>

      {/* Music toggle */}
      <button
        onClick={() => setMusicPlaying(!musicPlaying)}
        className="absolute top-6 right-6 bg-white/90 backdrop-blur-sm text-rose-600 px-4 py-2 rounded-full shadow-lg hover:shadow-xl transition-all z-30 text-sm"
      >
        {musicPlaying ? '🔊 Music On' : '🔇 Music Off'}
      </button>

      <div className="text-center max-w-4xl relative z-20">
        {/* Main title */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", duration: 1 }}
          className="text-9xl mb-8"
        >
          ❤️
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="font-display text-7xl md:text-8xl font-bold text-rose-700 mb-8"
        >
          Happy Valentine's Day
        </motion.h1>

        {/* Animated words */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {words.map((word, index) => (
            <motion.span
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: word.delay + 0.5 }}
              className="font-script text-4xl md:text-5xl text-rose-500"
            >
              {word.text}
            </motion.span>
          ))}
        </div>

        {/* Main message */}
        <AnimatePresence>
          {showMessage && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring" }}
              className="bg-white/95 backdrop-blur-sm rounded-3xl p-12 shadow-2xl max-w-3xl mx-auto"
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <p className="font-body text-xl text-rose-700 leading-relaxed mb-6">
                  Eight days have passed, each one a beautiful chapter in our love story. From roses to promises, from chocolates to kisses—every moment has been a reminder of why my heart chose you.
                </p>
                
                <p className="font-body text-xl text-rose-700 leading-relaxed mb-6">
                  You are my safe haven, my adventure, my comfort, and my joy. In your eyes, I've found home. In your smile, I've found my favorite sunrise. In your love, I've found my forever.
                </p>

                <p className="font-body text-xl text-rose-700 leading-relaxed mb-8">
                  Today, on Valentine's Day, I celebrate not just our love, but the incredible journey we're on together—a journey that gets more beautiful with every passing day.
                </p>

                <div className="border-t border-rose-200 pt-8 mt-8">
                  <p className="font-script text-4xl text-rose-600 mb-4">
                    I love you more than words can say
                  </p>
                  <p className="font-body text-lg text-rose-500">
                    Today, tomorrow, and always ❤️
                  </p>
                </div>
              </motion.div>

              {/* Hearts decoration */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="flex justify-center gap-3 mt-8 text-4xl"
              >
                {['💕', '❤️', '💖', '💗', '💕'].map((heart, i) => (
                  <motion.span
                    key={i}
                    animate={{ 
                      y: [0, -10, 0],
                      scale: [1, 1.2, 1]
                    }}
                    transition={{
                      duration: 2,
                      delay: i * 0.2,
                      repeat: Infinity,
                      repeatDelay: 1
                    }}
                  >
                    {heart}
                  </motion.span>
                ))}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Week recap */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="mt-12 grid grid-cols-4 md:grid-cols-8 gap-4 max-w-2xl mx-auto"
        >
          {['🌹', '💍', '🍫', '🧸', '🤝', '🤗', '💋', '❤️'].map((emoji, i) => (
            <motion.div
              key={i}
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 2 + i * 0.1, type: "spring" }}
              whileHover={{ scale: 1.2, rotate: 5 }}
              className="text-5xl cursor-pointer"
            >
              {emoji}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default ValentineDay;
