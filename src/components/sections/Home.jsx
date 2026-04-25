import { motion } from 'framer-motion';
import { Github, Linkedin, Facebook, Download } from 'lucide-react';
import myImage from '../../assets/sajid.jpg';

const Home = ({ scrollToSection }) => {
  return (
    <section id="home" className="bg-gray-950/70 flex items-center justify-center px-4 pt-24 pb-12 relative overflow-hidden">
      {/* Floating particles background */}
      <motion.div className="absolute inset-0 pointer-events-none">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full"
            style={{
              left: `${10 + i * 8}%`,
              top: `${20 + (i % 3) * 30}%`,
            }}
            animate={{
              y: [-15, -25, -15],
              opacity: [0, 1, 0],
              scale: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              delay: i * 0.4,
              ease: "easeInOut"
            }}
          />
        ))}
      </motion.div>

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10">

        {/* Left Content */}
        <motion.div 
          className="space-y-6"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <motion.h1 
            className="text-5xl md:mt-0 md:text-7xl font-bold"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
          >
            Hi, I'm{' '}
            <motion.span 
              className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent"
              animate={{ 
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
              }}
              transition={{ 
                duration: 3, 
                repeat: Infinity, 
                ease: "linear" 
              }}
            >
              Md Sajid Hossen
            </motion.span>
          </motion.h1>
          
          <motion.h2 
            className="text-2xl md:text-3xl text-purple-300"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
          >
            MERN Stack Developer
          </motion.h2>
          
          <motion.p 
            className="text-lg text-gray-300"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1 }}
          >
            Building beautiful, functional, and user-friendly web applications with modern technologies.
          </motion.p>
          
          <motion.div 
            className="flex flex-wrap gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.3 }}
          >
            {/* Download Resume Button */}
            <motion.a
  href="/resume/Md-Sajid-Hossen.pdf"
  download
  target="_blank"
  rel="noopener noreferrer"
  className="touch-manipulation"
>
  <motion.div
    className="bg-gradient-to-r from-purple-600 to-pink-600 
               px-6 py-3 rounded-full flex items-center gap-2 
               font-medium text-white cursor-pointer"
    whileHover={{ 
      scale: 1.05,
      boxShadow: "0 10px 30px rgba(147, 51, 234, 0.4)"
    }}
    whileTap={{ scale: 0.95 }}
    transition={{ type: "spring", stiffness: 400, damping: 17 }}
  >
    <Download size={20} />
    Download Resume
  </motion.div>
</motion.a>

            
            {/* Social Links */}
            <div className="flex gap-3">
              {[
                { icon: Github, href: "https://github.com/sajid4807", color: "from-gray-600 to-gray-800", hoverColor: "from-gray-500 to-gray-700", name: "GitHub" },
                { icon: Linkedin, href: "https://www.linkedin.com/in/sajid-hossen", color: "from-blue-600 to-blue-800", hoverColor: "from-blue-500 to-blue-700", name: "LinkedIn" },
                // { icon: Twitter, href: "#", disabled: true, color: "from-sky-500 to-sky-700", hoverColor: "from-sky-400 to-sky-600", name: "Twitter" },
                { icon: Facebook, href: "https://www.facebook.com/md.sajid.516286#", color: "from-blue-700 to-blue-900", hoverColor: "from-blue-600 to-blue-800", name: "Facebook" }
              ].map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`relative bg-gradient-to-r ${social.color} p-3 rounded-full border border-purple-500/30 overflow-hidden group`}
                  whileHover={{ 
                    scale: 1.15,
                    y: -5,
                    boxShadow: "0 20px 40px rgba(147, 51, 234, 0.4)",
                  }}
                  whileTap={{ scale: 0.9 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ 
                    duration: 0.5, 
                    delay: 1.5 + index * 0.1,
                    type: "spring",
                    stiffness: 400,
                    damping: 17
                  }}
                >
                  {/* Background gradient overlay on hover */}
                  <motion.div
                    className={`absolute inset-0 bg-gradient-to-r ${social.hoverColor} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                  />
                  
                  {/* Glow effect */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-purple-600/0 to-pink-600/0 rounded-full blur-md opacity-0 group-hover:opacity-60 transition-opacity duration-300"
                    whileHover={{
                      background: "linear-gradient(to right, rgba(147, 51, 234, 0.6), rgba(236, 72, 153, 0.6))",
                    }}
                  />
                  
                  {/* Ripple effect */}
                  <motion.div
                    className="absolute inset-0 rounded-full border-2 border-white/20 opacity-0 group-hover:opacity-100"
                    initial={{ scale: 0.8, opacity: 0 }}
                    whileHover={{ 
                      scale: [0.8, 1.2, 1],
                      opacity: [0, 0.6, 0],
                    }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                  />
                  
                  {/* Icon */}
                  <motion.div
                    className="relative z-10"
                    whileHover={{ rotate: [0, -10, 10, 0] }}
                    transition={{ duration: 0.5 }}
                  >
                    <social.icon size={24} className="text-white drop-shadow-lg" />
                  </motion.div>
                  
                  {/* Tooltip */}
                  <motion.div
                    className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white px-2 py-1 rounded text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap"
                    initial={{ y: 10, opacity: 0 }}
                    whileHover={{ y: 0, opacity: 1 }}
                  >
                    {social.name}
                    <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900"></div>
                  </motion.div>
                </motion.a>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Right Content - Profile */}
        <motion.div 
          className="flex justify-center"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
        >
          <div className="relative">
            {/* Glowing Background */}
            <motion.div 
              className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full blur-3xl opacity-30 z-0"
              animate={{
                scale: [1, 1.1, 1],
                opacity: [0.3, 0.5, 0.3],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />

            {/* Profile Image */}
            <motion.img
              src={myImage}
              alt="Profile"
              className="relative w-64 h-64 md:w-80 md:h-80 rounded-full object-cover border-4 border-purple-500 shadow-2xl z-10"
              whileHover={{ 
                scale: 1.05,
                rotate: 5,
                borderColor: "rgba(236, 72, 153, 0.8)"
              }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Home;
