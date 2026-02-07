import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const ProposeDay = () => {
  const [answered, setAnswered] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState('');
  const navigate = useNavigate();

  const answers = [
    { text: 'Yes! 💕', emoji: '✨' },
    { text: 'Of course! 💖', emoji: '🎉' },
    { text: 'Always! 💗', emoji: '🌟' }
  ];

  const handleAnswer = (answer) => {
    setSelectedAnswer(answer.text);
    setAnswered(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-100 via-blush-100 to-rose-50 flex items-center justify-center p-4 relative overflow-hidden">
      
      {/* Floating hearts */}
      {answered && Array.from({ length: 30 }).map((_, i) => (
        <motion.div
          key={i}
          initial={{ 
            x: window.innerWidth / 2, 
            y: window.innerHeight / 2,
            scale: 0,
            opacity: 1 
          }}
          animate={{
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            scale: [0, 1.5, 1],
            opacity: [1, 1, 0]
          }}
          transition={{
            duration: 2,
            delay: i * 0.05,
            ease: "easeOut"
          }}
          className="absolute text-4xl pointer-events-none z-0"
        >
          ❤️
        </motion.div>
      ))}

      {/* Back button */}
      <button
        onClick={() => navigate('/')}
        className="absolute top-6 left-6 text-rose-700 hover:text-rose-800 transition-colors z-20"
      >
        <span className="text-2xl">←</span> <span className="ml-2">Back</span>
      </button>

      <div className="text-center max-w-2xl relative z-10">
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", duration: 1 }}
          className="text-9xl mb-8"
        >
          💍
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-display text-6xl md:text-7xl font-bold text-rose-800 mb-6"
        >
          Propose Day
        </motion.h1>

        <AnimatePresence mode="wait">
          {!answered ? (
            <motion.div
              key="question"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <p className="font-script text-3xl text-rose-600 mb-12">
                Will you be mine forever?
              </p>

              <div className="space-y-4">
                {answers.map((answer, index) => (
                  <motion.button
                    key={answer.text}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 + 0.3 }}
                    whileHover={{ scale: 1.05, x: 10 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleAnswer(answer)}
                    className="w-full max-w-md bg-white/90 backdrop-blur-sm hover:bg-white text-rose-700 font-body text-xl py-4 px-8 rounded-full shadow-lg hover:shadow-xl transition-all"
                  >
                    {answer.text}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="response"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring" }}
              className="bg-white/90 backdrop-blur-sm rounded-3xl p-12 shadow-2xl"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: [0, 1.3, 1] }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="text-7xl mb-6"
              >
                💖
              </motion.div>
              
              <h2 className="font-display text-4xl font-bold text-rose-700 mb-4">
                You said "{selectedAnswer}"
              </h2>
              
              <p className="font-body text-lg text-rose-600 leading-relaxed mb-6">
                And that makes this the most beautiful day of my life.
              </p>
              
              <p className="font-script text-3xl text-rose-500">
                Forever starts now ✨
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default ProposeDay;
