import { Code, Database, Wrench } from 'lucide-react';
import { motion } from 'framer-motion';

const Skills = () => {
  const skills = {
    frontend: [
      { name: "React", level: 90 },
      { name: "JavaScript", level: 85 },
      { name: "HTML/CSS", level: 95 },
      { name: "Tailwind CSS", level: 88 }
    ],
    backend: [
      { name: "Node.js", level: 80 },
      { name: "Express", level: 75 },
      { name: "MongoDB", level: 70 },
      { name: "REST API", level: 85 }
    ],
    tools: [
      { name: "Git/GitHub", level: 85 },
      { name: "VS Code", level: 90 },
      { name: "Figma", level: 65 },
      { name: "Postman", level: 75 }
    ]
  };

  const skillCategories = [
    { 
      key: 'frontend', 
      title: 'Frontend', 
      icon: Code, 
      color: 'from-cyan-500 to-blue-600',
      hoverColor: 'from-cyan-400 to-blue-500',
      borderColor: 'border-cyan-500/30',
      hoverBorderColor: 'hover:border-cyan-400/60'
    },
    { 
      key: 'backend', 
      title: 'Backend', 
      icon: Database, 
      color: 'from-green-500 to-emerald-600',
      hoverColor: 'from-green-400 to-emerald-500',
      borderColor: 'border-green-500/30',
      hoverBorderColor: 'hover:border-green-400/60'
    },
    { 
      key: 'tools', 
      title: 'Tools', 
      icon: Wrench, 
      color: 'from-orange-500 to-red-600',
      hoverColor: 'from-orange-400 to-red-500',
      borderColor: 'border-orange-500/30',
      hoverBorderColor: 'hover:border-orange-400/60'
    }
  ];

  return (
    <section id="skills" className="py-20 px-4 bg-gray-950/70">
      <div className="max-w-7xl mx-auto">
        <motion.h2 
          className="text-4xl md:text-5xl font-bold text-center mb-12 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Skills
        </motion.h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.key}
              className={`bg-gray-900/70 backdrop-blur-md rounded-2xl p-6 border ${category.borderColor} ${category.hoverBorderColor} transition-all duration-300 group`}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: categoryIndex * 0.2 }}
              whileHover={{ 
                scale: 1.02,
                y: -5,
                boxShadow: "0 20px 40px rgba(0, 0, 0, 0.3)"
              }}
            >
              {/* Header with Icon */}
              <motion.div 
                className="flex items-center gap-3 mb-6"
                whileHover={{ x: 5 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                <motion.div
                  whileHover={{ 
                    rotate: 360,
                    scale: 1.1
                  }}
                  transition={{ duration: 0.6, ease: "easeInOut" }}
                >
                  <category.icon className={`bg-gradient-to-r ${category.color} bg-clip-text text-transparent`} size={32} />
                </motion.div>
                <motion.h3 
                  className="text-2xl font-bold"
                  whileHover={{ 
                    backgroundImage: `linear-gradient(to right, var(--tw-gradient-stops))`,
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent"
                  }}
                >
                  {category.title}
                </motion.h3>
              </motion.div>

              {/* Skills List */}
              <div className="space-y-4">
                {skills[category.key].map((skill, skillIndex) => (
                  <motion.div 
                    key={skillIndex}
                    className="group/skill"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: (categoryIndex * 0.2) + (skillIndex * 0.1) }}
                    whileHover={{ x: 10 }}
                  >
                    {/* Skill Name and Percentage */}
                    <motion.div 
                      className="flex justify-between mb-2"
                      whileHover={{ scale: 1.02 }}
                    >
                      <motion.span 
                        className="font-medium group-hover/skill:text-white transition-colors duration-300"
                        whileHover={{ 
                          color: `rgb(${category.color.includes('cyan') ? '6 182 212' : 
                                      category.color.includes('green') ? '34 197 94' : 
                                      '249 115 22'})` 
                        }}
                      >
                        {skill.name}
                      </motion.span>
                      <motion.span 
                        className={`bg-gradient-to-r ${category.color} bg-clip-text text-transparent font-bold`}
                        whileHover={{ scale: 1.1 }}
                        transition={{ type: "spring", stiffness: 400, damping: 17 }}
                      >
                        {skill.level}%
                      </motion.span>
                    </motion.div>

                    {/* Progress Bar Container */}
                    <motion.div 
                      className="bg-gray-800 rounded-full h-2 overflow-hidden group-hover/skill:bg-gray-700 transition-colors duration-300"
                      whileHover={{ scale: 1.02, height: "10px" }}
                      transition={{ duration: 0.3 }}
                    >
                      {/* Progress Bar Fill */}
                      <motion.div
                        className={`bg-gradient-to-r ${category.color} h-full rounded-full relative overflow-hidden`}
                        initial={{ width: "0%" }}
                        animate={{ 
                          width: `${skill.level}%`
                        }}
                        transition={{ 
                          width: {
                            duration: 1.5, 
                            delay: (categoryIndex * 0.2) + (skillIndex * 0.1) + 0.5,
                            ease: "easeOut"
                          }
                        }}
                        whileHover={{ 
                          boxShadow: `0 0 20px rgba(${category.color.includes('cyan') ? '6, 182, 212' : 
                                                      category.color.includes('green') ? '34, 197, 94' : 
                                                      '249, 115, 22'}, 0.5)`
                        }}
                      >
                        {/* Hover-triggered color flow */}
                        <motion.div
                          className="absolute inset-0"
                          initial={{ 
                            backgroundPosition: "0% 50%",
                            opacity: 0
                          }}
                          whileHover={{
                            backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                            opacity: 1
                          }}
                          transition={{
                            backgroundPosition: {
                              duration: 2,
                              repeat: Infinity,
                              ease: "easeInOut"
                            },
                            opacity: {
                              duration: 0.3,
                              ease: "easeInOut"
                            }
                          }}
                          style={{
                            background: category.color.includes('cyan') 
                              ? 'linear-gradient(90deg, #06b6d4, #0284c7, #0ea5e9, #0284c7, #06b6d4)'
                              : category.color.includes('green')
                              ? 'linear-gradient(90deg, #22c55e, #059669, #10b981, #059669, #22c55e)'
                              : 'linear-gradient(90deg, #f97316, #dc2626, #ea580c, #dc2626, #f97316)',
                            backgroundSize: '300% 100%'
                          }}
                        />
                        
                        {/* Hover shine effect */}
                        <motion.div
                          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent w-1/3"
                          initial={{ x: "-100%", opacity: 0 }}
                          whileHover={{ 
                            x: ["0%", "300%"],
                            opacity: 1
                          }}
                          transition={{
                            x: {
                              duration: 1.5,
                              repeat: Infinity,
                              ease: "easeInOut"
                            },
                            opacity: {
                              duration: 0.3,
                              ease: "easeInOut"
                            }
                          }}
                        />
                      </motion.div>
                    </motion.div>
                  </motion.div>
                ))}
              </div>

              {/* Card Glow Effect */}
              <motion.div
                className={`absolute inset-0 bg-gradient-to-r ${category.color} opacity-0 group-hover:opacity-10 rounded-2xl blur-xl transition-opacity duration-500`}
                initial={{ scale: 0.8 }}
                whileHover={{ scale: 1.1 }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;