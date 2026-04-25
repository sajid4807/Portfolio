import { motion } from 'framer-motion';
import { GraduationCap, Calendar, Award, BookOpen } from 'lucide-react';

const Education = () => {
  const educationData = [
   {
  id: 1,
  degree: "Honours in Business Administration (BBA)",
  institution: "National University, Bangladesh",
  period: "2022 - 2028",
  status: "2nd Year Exams Completed",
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
    <section id="education" className=" bg-gray-950/70 relative overflow-hidden">
      {/* Floating particles background */}
      <motion.div className="absolute inset-0 pointer-events-none">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full"
            style={{
              left: `${12 + i * 12}%`,
              top: `${20 + (i % 3) * 25}%`,
            }}
            animate={{
              y: [-10, -20, -10],
              opacity: [0, 1, 0],
              scale: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 3.2,
              repeat: Infinity,
              delay: i * 0.7,
              ease: "easeInOut"
            }}
          />
        ))}
      </motion.div>

      <div className="max-w-4xl mx-auto px-4 relative z-10">
        <motion.h2 
          className="text-4xl md:text-5xl font-bold text-center mb-8 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Education
        </motion.h2>
        
        {/* Timeline Container */}
        <div className="relative">
          {/* Timeline Line - Hidden on mobile */}
          <motion.div
            className="hidden md:block absolute left-8 md:left-1/2 transform md:-translate-x-1/2 w-1 bg-gradient-to-b from-purple-500 via-pink-500 to-purple-500 rounded-full"
            style={{ height: '100%' }}
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 1.5, delay: 0.5 }}
          />

          {/* Timeline Items */}
          {educationData.map((edu, index) => (
            <motion.div
              key={edu.id}
              className={`relative flex items-center mb-8 md:mb-12 ${
                index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 + index * 0.2 }}
            >
              {/* Timeline Node - Hidden on mobile */}
              <motion.div
                className={`hidden md:block absolute left-8 md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 bg-gradient-to-r ${edu.color} rounded-full border-4 border-gray-950 z-10`}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.2 }}
                whileHover={{ scale: 1.5 }}
              />

              {/* Timeline Icon - Hidden on mobile */}
              <motion.div
                className={`hidden md:flex absolute left-6 md:left-1/2 transform md:-translate-x-1/2 w-8 h-8 bg-gradient-to-r ${edu.color} rounded-full items-center justify-center z-20`}
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ duration: 0.6, delay: 0.7 + index * 0.2 }}
                whileHover={{ rotate: 360, scale: 1.2 }}
              >
                <edu.icon size={16} className="text-white" />
              </motion.div>

              {/* Content Card */}
              <motion.div
                className={`w-full md:ml-0 ${
                  index % 2 === 0 
                    ? 'md:mr-8 md:text-right' 
                    : 'md:ml-8 md:text-left'
                } md:w-5/12`}
                whileHover={{ 
                  scale: 1.02,
                  y: -5,
                }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <div className="bg-gray-900/70 backdrop-blur-md rounded-2xl p-6 border border-purple-500/20 hover:border-purple-500/50 transition-all duration-300 group relative overflow-hidden">
                  {/* Background glow effect */}
                  <motion.div
                    className={`absolute inset-0 bg-gradient-to-r ${edu.color} opacity-0 group-hover:opacity-10 rounded-2xl blur-xl transition-opacity duration-500`}
                    initial={{ scale: 0.8 }}
                    whileHover={{ scale: 1.2 }}
                  />

                  {/* Mobile Icon - Only visible on mobile */}
                  <motion.div
                    className={`md:hidden flex items-center gap-3 mb-4`}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: 0.7 + index * 0.2 }}
                  >
                    <motion.div
                      className={`w-10 h-10 bg-gradient-to-r ${edu.color} rounded-full flex items-center justify-center`}
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                    >
                      <edu.icon size={20} className="text-white" />
                    </motion.div>
                    <span className={`text-sm font-medium bg-gradient-to-r ${edu.color} bg-clip-text text-transparent`}>
                      {edu.level}
                    </span>
                  </motion.div>

                  {/* Period Badge */}
                  <motion.div
                    className={`inline-flex items-center gap-1 bg-gradient-to-r ${edu.color} px-3 py-1 rounded-full text-white text-sm font-medium mb-4`}
                    whileHover={{ scale: 1.05 }}
                  >
                    <Calendar size={14} />
                    <span>{edu.period}</span>
                  </motion.div>

                  {/* Level Badge - Hidden on mobile since it's shown with icon */}
                  <div className="hidden md:block mb-3">
                    <span className={`text-xs font-medium bg-gradient-to-r ${edu.color} bg-clip-text text-transparent`}>
                      {edu.level}
                    </span>
                  </div>

                  {/* Degree Title */}
                  <motion.h3 
                    className="text-xl font-bold text-white mb-3 group-hover:text-purple-300 transition-colors duration-300"
                    whileHover={{ x: index % 2 === 0 ? -5 : 5 }}
                  >
                    {edu.degree}
                  </motion.h3>

                  {/* Institution */}
                  <motion.p 
                    className="text-gray-300 mb-4 group-hover:text-white transition-colors duration-300"
                    whileHover={{ x: index % 2 === 0 ? -3 : 3 }}
                  >
                    {edu.institution}
                  </motion.p>

                  {/* Status and GPA */}
                  <div className="space-y-2 mb-4">
                    <motion.div 
                      className="flex items-center justify-between"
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
                        className="flex items-center justify-between"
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
                      className="pt-4 border-t border-gray-700/50"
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
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Timeline End */}
        <motion.div
          className="flex justify-center mt-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
        >
          <div className="text-center">
            <motion.div
              className="w-6 h-6 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mx-auto mb-4"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.7, 1, 0.7]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            <motion.p 
              className="text-gray-400 text-lg"
              animate={{ 
                opacity: [0.7, 1, 0.7]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              Educational Journey
            </motion.p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;
