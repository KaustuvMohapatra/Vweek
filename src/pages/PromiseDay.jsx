import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const PromiseDay = () => {
  const navigate = useNavigate();
  const [promise, setPromise] = useState('');
  const [savedPromises, setSavedPromises] = useState([]);
  const [showSaved, setShowSaved] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('valentinePromises');
    if (saved) {
      setSavedPromises(JSON.parse(saved));
    }
  }, []);

  const handleSavePromise = () => {
    if (promise.trim()) {
      const newPromises = [...savedPromises, { text: promise, date: new Date().toLocaleDateString() }];
      setSavedPromises(newPromises);
      localStorage.setItem('valentinePromises', JSON.stringify(newPromises));
      setPromise('');
      setShowSaved(true);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-blush-50 to-cream-100 flex items-center justify-center p-4 relative overflow-hidden">
      
      {/* Back button */}
      <button
        onClick={() => navigate('/')}
        className="absolute top-6 left-6 text-rose-700 hover:text-rose-800 transition-colors z-20"
      >
        <span className="text-2xl">←</span> <span className="ml-2">Back</span>
      </button>

      <div className="max-w-2xl w-full">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="text-8xl mb-4">🤝</div>
          <h1 className="font-display text-6xl md:text-7xl font-bold text-rose-700 mb-4">
            Promise Day
          </h1>
          <p className="font-script text-2xl text-rose-500">
            Forever starts here
          </p>
        </motion.div>

        <AnimatePresence mode="wait">
          {!showSaved ? (
            <motion.div
              key="input"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-2xl"
            >
              <label className="block mb-4">
                <span className="font-body text-rose-700 text-lg block mb-3">
                  Make a promise from your heart:
                </span>
                <textarea
                  value={promise}
                  onChange={(e) => setPromise(e.target.value)}
                  placeholder="I promise to..."
                  className="w-full h-32 px-4 py-3 border-2 border-rose-200 rounded-xl focus:border-rose-400 focus:outline-none font-body text-rose-700 resize-none"
                />
              </label>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleSavePromise}
                disabled={!promise.trim()}
                className="w-full bg-gradient-to-r from-rose-400 to-rose-500 text-white font-body text-lg py-4 rounded-full shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                Seal this promise ❤️
              </motion.button>

              {savedPromises.length > 0 && (
                <button
                  onClick={() => setShowSaved(true)}
                  className="w-full mt-4 text-rose-500 hover:text-rose-600 font-body text-sm transition-colors"
                >
                  View my promises ({savedPromises.length})
                </button>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="saved"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="space-y-4"
            >
              <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-2xl">
                <h2 className="font-display text-3xl font-bold text-rose-700 mb-6 text-center">
                  My Promises
                </h2>
                
                <div className="space-y-4 max-h-96 overflow-y-auto">
                  {savedPromises.map((p, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="bg-rose-50 rounded-xl p-4 border-l-4 border-rose-400"
                    >
                      <p className="font-body text-rose-700 mb-2">{p.text}</p>
                      <p className="font-body text-rose-400 text-xs">{p.date}</p>
                    </motion.div>
                  ))}
                </div>
              </div>

              <button
                onClick={() => setShowSaved(false)}
                className="w-full bg-white/90 backdrop-blur-sm text-rose-600 font-body py-3 rounded-full shadow-lg hover:shadow-xl transition-all"
              >
                Make another promise
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-center text-rose-400 text-sm mt-8 italic"
        >
          Your promises are saved in your heart (and browser) 💕
        </motion.p>
      </div>
    </div>
  );
};

export default PromiseDay;
