import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const TeddyDay = () => {
  const navigate = useNavigate();
  const [hugs, setHugs] = useState(0);
  const [isHugging, setIsHugging] = useState(false);

  const handleTeddyClick = () => {
    setHugs(hugs + 1);
    setIsHugging(true);
    setTimeout(() => setIsHugging(false), 600);
  };

  const getTeddyMessage = () => {
    if (hugs === 0) return "Give me a hug!";
    if (hugs < 5) return "That felt amazing! 💕";
    if (hugs < 10) return "You're the best hugger! 🤗";
    if (hugs < 15) return "I never want to let go! 💖";
    return "Forever in your arms! ❤️";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blush-50 via-cream-50 to-rose-50 flex items-center justify-center p-4 relative overflow-hidden">
      
      {/* Back button */}
      <button
        onClick={() => navigate('/')}
        className="absolute top-6 left-6 text-rose-700 hover:text-rose-800 transition-colors z-20"
      >
        <span className="text-2xl">←</span> <span className="ml-2">Back</span>
      </button>

      {/* Floating hearts on hug */}
      {isHugging && Array.from({ length: 8 }).map((_, i) => (
        <motion.div
          key={`heart-${hugs}-${i}`}
          initial={{ 
            x: window.innerWidth / 2,
            y: window.innerHeight / 2,
            scale: 0,
            opacity: 1 
          }}
          animate={{
            x: window.innerWidth / 2 + (Math.cos(i * Math.PI / 4) * 200),
            y: window.innerHeight / 2 + (Math.sin(i * Math.PI / 4) * 200),
            scale: 1,
            opacity: 0
          }}
          transition={{ duration: 1 }}
          className="absolute text-3xl pointer-events-none"
        >
          💕
        </motion.div>
      ))}

      <div className="text-center max-w-2xl">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-display text-6xl md:text-7xl font-bold text-rose-700 mb-6"
        >
          Teddy Day
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="font-script text-2xl text-rose-500 mb-12"
        >
          Cuddles and comfort
        </motion.p>

        {/* Interactive Teddy */}
        <div className="mb-8">
          <motion.button
            onClick={handleTeddyClick}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            animate={isHugging ? {
              scale: [1, 1.2, 1],
              rotate: [0, -5, 5, 0]
            } : {}}
            transition={{ duration: 0.6 }}
            className="text-[180px] cursor-pointer filter drop-shadow-2xl inline-block"
          >
            🧸
          </motion.button>
        </div>

        {/* Message bubble */}
        <motion.div
          key={getTeddyMessage()}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-xl inline-block mb-8"
        >
          <p className="font-body text-xl text-rose-700">
            {getTeddyMessage()}
          </p>
        </motion.div>

        {/* Hug counter */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-rose-400 text-sm mb-8"
        >
          Hugs: {hugs} 🤗
        </motion.div>

        {/* Special message after many hugs */}
        {hugs >= 20 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-gradient-to-br from-rose-100 to-blush-100 rounded-3xl p-8 shadow-2xl"
          >
            <div className="text-6xl mb-4">💖</div>
            <h2 className="font-display text-3xl font-bold text-rose-700 mb-3">
              You're my comfort zone
            </h2>
            <p className="font-body text-lg text-rose-600 leading-relaxed">
              In your arms, I've found my home. Every hug reminds me that I'm exactly where I belong.
            </p>
          </motion.div>
        )}

        {hugs === 0 && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-rose-400 text-sm animate-pulse-soft"
          >
            Tap the teddy for a warm hug
          </motion.p>
        )}
      </div>
    </div>
  );
};

export default TeddyDay;
