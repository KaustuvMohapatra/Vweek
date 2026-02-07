import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

// --- Sub-components ---

// 1. Background Ambience (Floating Cocoa/Hearts)
const FloatingParticles = () => {
  const particles = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    duration: 10 + Math.random() * 10,
    delay: Math.random() * 5,
    scale: 0.5 + Math.random() * 0.5,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute text-amber-900/10 blur-[1px]"
          style={{
            left: p.left,
            bottom: '-50px',
            fontSize: `${p.scale * 2}rem`,
            animation: `float ${p.duration}s linear infinite`,
            animationDelay: `${p.delay}s`,
          }}
        >
          {p.id % 2 === 0 ? '♥' : '🍫'}
        </div>
      ))}
    </div>
  );
};

// 2. The Chocolate Card Component
const ChocolateCard = ({ id, message, isUnwrapped, onUnwrap }) => {
  return (
    <div className="relative w-full h-40 md:h-48 perspective-1000">
      <AnimatePresence mode="wait">
        {!isUnwrapped ? (
          // --- WRAPPED STATE ---
          <motion.button
            key="wrapped"
            onClick={() => onUnwrap(id)}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 1.1, opacity: 0, rotate: 5 }}
            whileHover={{ scale: 1.05, rotate: -2 }}
            whileTap={{ scale: 0.95 }}
            className="absolute inset-0 w-full h-full flex items-center justify-center cursor-pointer group shadow-xl rounded-xl overflow-hidden"
          >
            {/* Foil Texture Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-amber-600 via-amber-700 to-amber-900" />
            
            {/* Shiny Gold/Foil Effect */}
            <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.2)_50%,transparent_75%)] bg-[length:250%_250%] group-hover:animate-shine" />
            
            {/* Ribbon */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-full h-8 bg-rose-500/90 shadow-sm transform -rotate-12 absolute" />
              <div className="w-8 h-full bg-rose-500/90 shadow-sm transform -rotate-12 absolute" />
            </div>

            {/* Label */}
            <div className="relative z-10 bg-cream-50 px-4 py-2 rounded-full shadow-lg border-2 border-amber-800/20">
              <span className="font-display font-bold text-amber-900 text-lg">Tap to Unwrap</span>
            </div>
          </motion.button>
        ) : (
          // --- UNWRAPPED STATE ---
          <motion.div
            key="unwrapped"
            initial={{ rotateX: 90, opacity: 0 }}
            animate={{ rotateX: 0, opacity: 1 }}
            transition={{ type: "spring", bounce: 0.4 }}
            className="absolute inset-0 w-full h-full bg-white/80 backdrop-blur-md rounded-xl border border-white/50 shadow-inner p-6 flex flex-col items-center justify-center text-center group"
          >
            {/* Chocolate Piece Decor */}
            <div className="absolute top-2 right-2 text-2xl opacity-50 group-hover:scale-110 transition-transform">🍫</div>
            
            <p className="font-body text-gray-700 text-lg leading-snug">
              {message}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// --- Main Component ---

const ChocolateDay = () => {
  const navigate = useNavigate();
  const [unwrapped, setUnwrapped] = useState([]);

  const chocolates = [
    { id: 1, message: "You're sweeter than the finest truffle. 🍬" },
    { id: 2, message: "Life with you is absolutely delicious. 🍰" },
    { id: 3, message: "You melt my heart every single day. ❤️" },
    { id: 4, message: "My forever favorite treat. 🍩" },
  ];

  const handleUnwrap = (id) => {
    if (!unwrapped.includes(id)) {
      // Add haptic feedback if available
      if (navigator.vibrate) navigator.vibrate(50);
      setUnwrapped([...unwrapped, id]);
    }
  };

  const allUnwrapped = unwrapped.length === chocolates.length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-rose-50 to-amber-50 flex items-center justify-center p-4 relative overflow-hidden">
      
      {/* Background Ambience */}
      <FloatingParticles />

      {/* Back button */}
      <motion.button
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        onClick={() => navigate('/')}
        className="absolute top-6 left-6 z-30 group flex items-center gap-2 px-4 py-2 rounded-full bg-white/50 hover:bg-white/80 backdrop-blur-sm transition-all text-amber-800 hover:text-amber-900 shadow-sm"
      >
        <span className="text-xl transition-transform group-hover:-translate-x-1">←</span>
        <span className="font-body font-medium">Back</span>
      </motion.button>

      <div className="relative z-10 max-w-4xl w-full flex flex-col items-center">
        
        {/* Header */}
        <div className="text-center mb-10">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-5xl md:text-7xl font-bold text-amber-900 mb-3 drop-shadow-sm"
          >
            Chocolate Day
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="font-script text-2xl md:text-3xl text-amber-700/80"
          >
            Unwrap sweet moments together
          </motion.p>
        </div>

        {/* The Grid - Replaces Absolute Positioning */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-3xl px-4 mb-8">
          {chocolates.map((chocolate, index) => (
            <motion.div
              key={chocolate.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <ChocolateCard 
                id={chocolate.id}
                message={chocolate.message}
                isUnwrapped={unwrapped.includes(chocolate.id)}
                onUnwrap={handleUnwrap}
              />
            </motion.div>
          ))}
        </div>

        {/* Bottom Message / Final Reveal */}
        <div className="h-24 w-full flex items-center justify-center">
          <AnimatePresence mode="wait">
            {!allUnwrapped ? (
              <motion.p
                key="instruction"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-amber-800/60 font-body animate-pulse-soft"
              >
                Tap the chocolates to open them...
              </motion.p>
            ) : (
              <motion.div
                key="final-message"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: "spring", bounce: 0.5 }}
                className="bg-white/60 backdrop-blur-sm px-8 py-4 rounded-2xl shadow-lg border border-white"
              >
                <div className="flex items-center gap-3">
                  <span className="text-3xl">💝</span>
                  <div>
                    <h3 className="font-display text-xl font-bold text-amber-900">
                      You are my favorite flavor
                    </h3>
                    <p className="font-script text-lg text-rose-600">
                      Happy Chocolate Day!
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
};

export default ChocolateDay;