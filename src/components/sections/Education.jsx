import { motion } from 'framer-motion';
import { GraduationCap, Calendar, Award, BookOpen } from 'lucide-react';

const Education = () => {
  const educationData = [
    {
      id: 1,
      degree: "Honours in Business Administration (BBA)",
      institution: "National University, Bangladesh",
      period: "2022 - 2028",
      status: "Exams Completed",
      gpa: null,
      coursework: "Accounting",
      icon: GraduationCap,
      color: "from-purple-500 to-pink-500",
      level: "Bachelor's"
    },
    {
      id: 2,
      degree: "Higher Secondary Certificate (HSC)",
      institution: "Uttar Sandwip Degree College",
      period: "2021",
      status: "Completed",
      gpa: "4.17/5.00",
      coursework: null,
      icon: BookOpen,
      color: "from-blue-500 to-cyan-500",
      level: "Higher Secondary"
    },
    {
      id: 3,
      degree: "Secondary School Certificate (SSC)",
      institution: "Katgor G N High School",
      period: "2019",
      status: "Completed",
      gpa: "3.72/5.00",
      coursework: null,
      icon: Award,
      color: "from-green-500 to-emerald-500",
      level: "Secondary"
    }
  ];

  return (
    <section id="education" className=" px-4 bg-gray-950/70">
      <div className="max-w-7xl mx-auto">
        <motion.h2 
          className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Education
        </motion.h2>
        
        {/* Desktop: Grid Layout, Mobile: Stack Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8">
          {educationData.map((edu, index) => (
            <motion.div
              key={edu.id}
              className="bg-gray-900/70 backdrop-blur-md rounded-2xl p-6 sm:p-8 border border-purple-500/20 hover:border-purple-500/50 transition-all duration-300 group relative overflow-hidden"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              whileHover={{ 
                scale: 1.02,
                y: -5,
                boxShadow: "0 20px 40px rgba(147, 51, 234, 0.3)"
              }}
            >
              {/* Background glow effect */}
              <motion.div
                className={`absolute inset-0 bg-gradient-to-r ${edu.color} opacity-0 group-hover:opacity-10 rounded-2xl blur-xl transition-opacity duration-500`}
                initial={{ scale: 0.8 }}
                whileHover={{ scale: 1.2 }}
              />

              {/* Header with Icon and Level */}
              <div className="flex items-start justify-between mb-6">
                <motion.div
                  className="flex items-center gap-3"
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                >
                  <motion.div
                    className={`bg-gradient-to-r ${edu.color} p-3 rounded-full`}
                    whileHover={{ 
                      rotate: 360,
                      scale: 1.1
                    }}
                    transition={{ duration: 0.6 }}
                  >
                    <edu.icon className="text-white" size={24} />
                  </motion.div>
                  <div className="hidden sm:block">
                    <span className={`text-sm font-medium bg-gradient-to-r ${edu.color} bg-clip-text text-transparent`}>
                      {edu.level}
                    </span>
                  </div>
                </motion.div>

                {/* Period Badge */}
                <motion.div
                  className="flex items-center gap-1 bg-gray-800/50 px-3 py-1 rounded-full"
                  whileHover={{ scale: 1.05 }}
                >
                  <Calendar size={14} className="text-gray-400" />
                  <span className="text-sm text-gray-300">{edu.period}</span>
                </motion.div>
              </div>

              {/* Degree Title */}
              <motion.h3 
                className="text-lg sm:text-xl lg:text-2xl font-bold text-white mb-3 group-hover:text-purple-300 transition-colors duration-300 leading-tight"
                whileHover={{ x: 5 }}
              >
                {edu.degree}
              </motion.h3>

              {/* Institution */}
              <motion.p 
                className="text-base sm:text-lg text-gray-300 mb-4 group-hover:text-white transition-colors duration-300"
                whileHover={{ x: 3 }}
              >
                {edu.institution}
              </motion.p>

              {/* Status and GPA */}
              <div className="space-y-2 mb-4">
                <motion.div 
                  className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
                  whileHover={{ scale: 1.02 }}
                >
                  <span className="text-sm text-gray-400">Status:</span>
                  <span className={`text-sm font-medium px-2 py-1 rounded-full ${
                    edu.status === 'Completed' 
                      ? 'bg-green-500/20 text-green-400' 
                      : 'bg-blue-500/20 text-blue-400'
                  }`}>
                    {edu.status}
                  </span>
                </motion.div>

                {edu.gpa && (
                  <motion.div 
                    className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
                    whileHover={{ scale: 1.02 }}
                  >
                    <span className="text-sm text-gray-400">GPA:</span>
                    <span className="text-sm font-bold text-yellow-400">{edu.gpa}</span>
                  </motion.div>
                )}
              </div>

              {/* Coursework */}
              {edu.coursework && (
                <motion.div 
                  className="mt-4 pt-4 border-t border-gray-700/50"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  <p className="text-sm text-gray-400 mb-1">Relevant Coursework:</p>
                  <p className="text-sm text-purple-300 font-medium">{edu.coursework}</p>
                </motion.div>
              )}

              {/* Hover ripple effect */}
              <motion.div
                className="absolute inset-0 rounded-2xl"
                initial={{ scale: 0, opacity: 0.5 }}
                whileHover={{ 
                  scale: 1,
                  opacity: 0,
                  transition: { duration: 0.6 }
                }}
                style={{
                  background: `radial-gradient(circle, ${
                    edu.color.includes('purple') ? 'rgba(147, 51, 234, 0.3)' : 
                    edu.color.includes('blue') ? 'rgba(59, 130, 246, 0.3)' : 
                    'rgba(34, 197, 94, 0.3)'
                  } 0%, transparent 70%)`
                }}
              />
            </motion.div>
          ))}
        </div>

        {/* Timeline connector for larger screens */}
        <div className="hidden xl:block">
          <motion.div
            className="flex justify-center mt-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
          >
            <div className="text-center">
              <motion.p 
                className="text-gray-400 text-lg mb-4"
                animate={{ 
                  opacity: [0.7, 1, 0.7]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                Continuous Learning Journey
              </motion.p>
              <motion.div
                className="w-32 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full"
                animate={{
                  scaleX: [1, 1.2, 1]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Education;
