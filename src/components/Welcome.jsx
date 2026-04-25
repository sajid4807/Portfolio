import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Heart, Code } from "lucide-react";

const Welcome = ({ isVisible, onComplete }) => {
  const [currentText, setCurrentText] = useState(0);

  const welcomeTexts = [
    "Welcome to My Portfolio",
    "I'm Sajid Hossen",
    "MERN Stack Developer"
  ];

  useEffect(() => {
    if (!isVisible) return;

    // Change text every 800ms
    const textInterval = setInterval(() => {
      setCurrentText(prev => (prev + 1) % welcomeTexts.length);
    }, 800);

    // Complete after 3 seconds
    const completeTimer = setTimeout(() => {
      onComplete();
    }, 3000);

    return () => {
      clearInterval(textInterval);
      clearTimeout(completeTimer);
    };
  }, [isVisible, onComplete]);

  const handleSkip = () => {
    onComplete();
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-black"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Particles Background */}
          <div className="absolute inset-0 overflow-hidden">
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 bg-purple-400 rounded-full"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                }}
                animate={{
                  y: [-20, -100],
                  opacity: [0, 1, 0],
                  scale: [0, 1, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  delay: i * 0.1,
                  ease: "easeOut"
                }}
              />
            ))}
          </div>

          {/* Main Content */}
          <div className="relative z-10 text-center px-4">
            {/* Logo / Icon */}
            <motion.div
              className="mb-8"
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{
                duration: 1,
                type: "spring",
                stiffness: 200,
                damping: 15
              }}
            >
              <div className="relative mx-auto w-24 h-24 flex items-center justify-center">
                <motion.div
                  className="bg-gradient-to-r from-purple-500 to-pink-500 p-6 rounded-full w-full h-full flex items-center justify-center"
                  animate={{
                    boxShadow: [
                      "0 0 20px rgba(147, 51, 234, 0.5)",
                      "0 0 40px rgba(147, 51, 234, 0.8)",
                      "0 0 20px rgba(147, 51, 234, 0.5)"
                    ]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <Code className="text-white" size={40} />
                </motion.div>

                {/* Orbiting icons */}
                <motion.div
                  className="absolute inset-0"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                >
                  <Sparkles 
                    className="absolute -top-2 left-1/2 transform -translate-x-1/2 text-yellow-400" 
                    size={16} 
                  />
                  <Heart 
                    className="absolute top-1/2 -right-2 transform -translate-y-1/2 text-red-400" 
                    size={16} 
                  />
                  <Sparkles 
                    className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 text-blue-400" 
                    size={16} 
                  />
                </motion.div>
              </div>
            </motion.div>

            {/* Welcome Text */}
            <motion.div
              className="h-20 flex items-center justify-center"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              <AnimatePresence mode="wait">
                <motion.h1
                  key={currentText}
                  className="text-3xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent"
                  initial={{ opacity: 0, y: 20, scale: 0.8 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -20, scale: 0.8 }}
                  transition={{ duration: 0.6 }}
                >
                  {welcomeTexts[currentText]}
                </motion.h1>
              </AnimatePresence>
            </motion.div>

            {/* Subtitle */}
            <motion.p
              className="text-gray-400 text-base md:text-lg mt-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1 }}
            >
              Creating amazing digital experiences
            </motion.p>

            {/* Skip Button */}
            <motion.button
              onClick={handleSkip}
              className="mt-6 text-sm md:text-base text-purple-400 underline hover:text-pink-400"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.5 }}
            >
              Skip
            </motion.button>
          </div>

          {/* Glow Effect */}
          <motion.div
            className="absolute inset-0"
            style={{
              background: "radial-gradient(circle, rgba(147, 51, 234, 0.2) 0%, transparent 70%)"
            }}
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.6, 0.3]
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Welcome;