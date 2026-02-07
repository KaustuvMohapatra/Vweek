import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

// --- Sub-components ---

// 1. Background Floating Hearts (matches your CSS .heart-float theme)
const FloatingHearts = () => {
  // Generate random positions for background hearts
  const hearts = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    animationDuration: `${6 + Math.random() * 4}s`,
    delay: `${Math.random() * 5}s`,
    scale: 0.5 + Math.random() * 0.5,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="absolute text-rose-200/40 heart-float"
          style={{
            left: heart.left,
            bottom: '-20px',
            fontSize: `${heart.scale * 2}rem`,
            animation: `float ${heart.animationDuration} ease-in-out infinite`,
            animationDelay: heart.delay,
          }}
        >
          ♥
        </div>
      ))}
    </div>
  );
};

// 2. The Falling Petal Particle
const FallingPetal = ({ delay }) => {
  const randomX = Math.random() * 100 - 50; // Random start X variance
  
  return (
    <motion.div
      initial={{ 
        y: -50, 
        x: 0, 
        opacity: 0, 
        rotate: 0 
      }}
      animate={{ 
        y: 400, 
        x: [0, randomX, 0, randomX], // Swaying motion
        opacity: [0, 1, 1, 0], 
        rotate: [0, 45, -45, 90] 
      }}
      transition={{ 
        duration: 3, 
        delay: delay,
        ease: "linear",
        times: [0, 0.2, 0.8, 1]
      }}
      className="absolute text-2xl text-rose-400 drop-shadow-md z-20 pointer-events-none"
    >
      🌸
    </motion.div>
  );
};

// 3. The SVG Rose (Draws itself then blooms)
const DrawnRose = ({ isBloomed, onClick }) => {
  const pathVariants = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: { 
      pathLength: 1, 
      opacity: 1,
      transition: { duration: 1.5, ease: "easeInOut" }
    }
  };

  const fillVariants = {
    hidden: { fillOpacity: 0 },
    visible: { 
      fillOpacity: 1, 
      transition: { delay: 1.5, duration: 0.5 } 
    }
  };

  return (
    <motion.div 
      className="relative cursor-pointer z-10 w-64 h-64 flex items-center justify-center"
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <svg viewBox="0 0 200 200" className="w-full h-full overflow-visible drop-shadow-xl">
        {/* Stem */}
        <motion.path
          d="M100 180 Q 100 140 100 110"
          fill="transparent"
          stroke="#15803d" // green-700
          strokeWidth="4"
          strokeLinecap="round"
          variants={pathVariants}
          initial="hidden"
          animate="visible"
        />
        {/* Leaf Left */}
        <motion.path
          d="M100 150 Q 70 140 60 160 Q 70 165 100 155"
          fill="#22c55e"
          stroke="#15803d"
          strokeWidth="2"
          variants={pathVariants}
          initial="hidden"
          animate="visible"
        />
        <motion.path
            d="M100 150 Q 70 140 60 160 Q 70 165 100 155"
            variants={fillVariants}
            initial="hidden"
            animate={isBloomed ? "visible" : "hidden"}
            className="text-green-500 fill-current"
        />
        
        {/* Rose Head - Multiple layers for bloom effect */}
        <motion.g
          animate={isBloomed ? { scale: 1.1, y: -5 } : { scale: 1, y: 0 }}
          transition={{ type: "spring", bounce: 0.5 }}
        >
            {/* Outer Petals */}
            <motion.path
                d="M100 110 C 60 110 50 60 100 40 C 150 60 140 110 100 110"
                fill="#f43f5e" // rose-500
                stroke="#be123c" // rose-700
                strokeWidth="2"
                variants={pathVariants}
                initial="hidden"
                animate="visible"
            />
            <motion.path
                 d="M100 110 C 60 110 50 60 100 40 C 150 60 140 110 100 110"
                 variants={fillVariants}
                 initial="hidden"
                 animate={isBloomed ? "visible" : "hidden"}
                 className="text-rose-400 fill-current"
            />
            
            {/* Inner Spiral */}
            <motion.path
                d="M100 60 C 90 60 85 80 100 90 C 115 80 110 60 100 60"
                fill="#e11d48"
                stroke="#be123c"
                strokeWidth="2"
                variants={pathVariants}
                initial="hidden"
                animate="visible"
            />
             <motion.path
                d="M100 60 C 90 60 85 80 100 90 C 115 80 110 60 100 60"
                 variants={fillVariants}
                 initial="hidden"
                 animate={isBloomed ? "visible" : "hidden"}
                 className="text-rose-600 fill-current"
            />
        </motion.g>
      </svg>
      
      {!isBloomed && (
        <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute -bottom-8 text-rose-400 font-body text-sm tracking-wider uppercase animate-pulse-soft"
        >
            Click to Bloom
        </motion.div>
      )}
    </motion.div>
  );
};


// --- Main Component ---

const RoseDay = () => {
  const [bloomed, setBloomed] = useState(false);
  const [petals, setPetals] = useState([]);
  const navigate = useNavigate();

  // Handle the interaction
  const handleRoseClick = () => {
    if (!bloomed) {
      setBloomed(true);
      
      // Trigger haptic feedback if available on mobile
      if (navigator.vibrate) navigator.vibrate(50);

      // Generate falling petals
      const newPetals = Array.from({ length: 25 }, (_, i) => ({
        id: i,
        delay: Math.random() * 1.5 // Staggered release
      }));
      setPetals(newPetals);
    }
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center p-4 overflow-hidden bg-gradient-to-br from-rose-50 via-blush-50 to-cream-50">
      
      {/* Background Ambience */}
      <FloatingHearts />
      
      {/* Back Button */}
      <motion.button
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        onClick={() => navigate('/')}
        className="absolute top-6 left-6 z-30 group flex items-center gap-2 px-4 py-2 rounded-full bg-white/50 hover:bg-white/80 backdrop-blur-sm transition-all text-rose-700 hover:text-rose-900 shadow-sm hover:shadow-md"
      >
        <span className="text-xl transition-transform group-hover:-translate-x-1">←</span>
        <span className="font-body font-medium">Back</span>
      </motion.button>

      <div className="relative z-10 w-full max-w-lg text-center">
        
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <h1 className="font-display text-5xl md:text-7xl font-bold text-rose-800 drop-shadow-sm mb-2">
            Rose Day
          </h1>
          <p className="font-script text-2xl md:text-3xl text-rose-500 opacity-90">
            A symbol of my love for you
          </p>
        </motion.div>

        {/* The Rose Interaction */}
        <div className="relative h-80 flex items-center justify-center my-4">
          <DrawnRose isBloomed={bloomed} onClick={handleRoseClick} />
          
          {/* Falling Petals Container */}
          <div className="absolute inset-0 pointer-events-none">
            {petals.map((petal) => (
              <FallingPetal key={petal.id} delay={petal.delay} />
            ))}
          </div>
        </div>

        {/* Message Card */}
        <AnimatePresence>
          {bloomed && (
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ type: "spring", bounce: 0.3, delay: 0.2 }}
              className="bg-white/70 backdrop-blur-md border border-white/50 rounded-3xl p-8 shadow-2xl relative overflow-hidden"
            >
              {/* Decorative Corner Glints */}
              <div className="absolute top-0 right-0 -mt-4 -mr-4 w-16 h-16 bg-gradient-to-br from-rose-200 to-transparent rounded-full opacity-50 blur-xl" />
              <div className="absolute bottom-0 left-0 -mb-4 -ml-4 w-16 h-16 bg-gradient-to-tr from-rose-200 to-transparent rounded-full opacity-50 blur-xl" />

              <div className="space-y-4 relative z-10">
                <motion.p 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 }}
                  className="font-body text-lg text-gray-700 leading-relaxed"
                >
                  Like a rose needs rain to bloom,<br/>
                  I need you in every moment.
                </motion.p>
                
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.2 }}
                  className="w-16 h-0.5 bg-rose-200 mx-auto my-4" 
                />

                <motion.p 
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.5, type: "spring" }}
                  className="font-script text-3xl text-rose-600 font-bold"
                >
                  You are my forever bloom 🌹
                </motion.p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default RoseDay;