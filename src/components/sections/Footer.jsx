import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <footer className="bg-black border-t border-purple-500/20 py-8 px-4 relative overflow-hidden">
      {/* Floating particles background */}
      <motion.div className="absolute inset-0 pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full"
            style={{
              left: `${15 + i * 14}%`,
              top: `${30 + (i % 2) * 40}%`,
            }}
            animate={{
              y: [-8, -16, -8],
              opacity: [0, 1, 0],
              scale: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 2.8,
              repeat: Infinity,
              delay: i * 0.8,
              ease: "easeInOut"
            }}
          />
        ))}
      </motion.div>

      <div className="max-w-7xl mx-auto text-center relative z-10">
        <p className="text-gray-400">© 2024 Your Name. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;