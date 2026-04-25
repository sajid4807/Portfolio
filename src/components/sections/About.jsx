import { motion } from "framer-motion";
import myImage2 from '../../assets/sajid.jpg';

const About = () => {
  return (
    <section
      id="about"
      className="px-4 bg-gray-950/70 relative overflow-hidden"
    >
      {/* Floating particles background */}
      <motion.div className="absolute inset-0 pointer-events-none">
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full"
            style={{
              left: `${15 + i * 9}%`,
              top: `${25 + (i % 2) * 35}%`,
            }}
            animate={{
              y: [-12, -22, -12],
              opacity: [0, 1, 0],
              scale: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 3.5,
              repeat: Infinity,
              delay: i * 0.6,
              ease: "easeInOut"
            }}
          />
        ))}
      </motion.div>

      <div className="max-w-7xl mx-auto relative z-10">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-8 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
          About Me
        </h2>

        <div className="grid md:grid-cols-[1fr_2fr] gap-12 items-center">
          {/* Profile Image - Left Side */}
          <motion.div
            className="hidden md:flex justify-center"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            <div className="relative">
              {/* Glowing Background */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl blur-2xl opacity-20"
                animate={{ scale: [1, 1.05, 1], opacity: [0.2, 0.3, 0.2] }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              {/* Profile Image */}
              <motion.img
                src={myImage2}
                alt="About Me"
                className="relative w-80 h-80 rounded-2xl object-cover border-4 border-purple-500/30 shadow-2xl"
                whileHover={{
                  scale: 1.02,
                  borderColor: "rgba(147, 51, 234, 0.6)",
                  boxShadow: "0 25px 50px rgba(147, 51, 234, 0.3)",
                }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              />
            </div>
          </motion.div>

          {/* About Text - Right Side */}
          <motion.div
            className="bg-gray-900/70 backdrop-blur-md rounded-2xl p-8 space-y-6 border border-purple-500/30 text-gray-200"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            <motion.p
              className="text-lg leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
            >
              My programming journey started about 1.5 years ago when I first
              learned{" "}
              <span className="font-semibold text-purple-300">HTML</span> and{" "}
              <span className="font-semibold text-purple-300">CSS</span> to
              build simple web pages. Over time, I expanded my skills to{" "}
              <span className="font-semibold text-purple-300">
                JavaScript, React, Node.js, and MongoDB
              </span>
              , diving into full-stack web development.
            </motion.p>
            <motion.p
              className="text-lg leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.9 }}
            >
              I enjoy working on projects where I can create{" "}
              <span className="font-semibold text-purple-300">
                user-friendly
              </span>{" "}
              and interactive web applications. Building scalable and responsive
              solutions using modern technologies is something I find both
              challenging and rewarding.
            </motion.p>
            <motion.p
              className="text-lg leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.1 }}
            >
              Outside of programming, I love playing football and reading books
              during weekends. I also enjoy keeping up with the latest
              technology trends and learning new tools. Friends describe me as a{" "}
              <span className="font-semibold text-purple-300">
                patient, curiosity-driven problem solver
              </span>
              .
            </motion.p>
            <motion.p
              className="text-lg leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.3 }}
            >
              In short, I don't just write code; I love taking on challenges,
              continuously learning, and adding my personal touch to every
              project to make it both efficient and engaging.
            </motion.p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
