import { Code, Database, Wrench, Link, Monitor, Target, Mail } from 'lucide-react';
import { motion } from 'framer-motion';

// Custom React Icon Component
const ReactIcon = ({ size = 20, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className}>
    <circle cx="12" cy="12" r="2" fill="currentColor"/>
    <path d="M12 1c-4.97 0-9 4.03-9 9s4.03 9 9 9 9-4.03 9-9-4.03-9-9-9zm0 16c-3.86 0-7-3.14-7-7s3.14-7 7-7 7 3.14 7 7-3.14 7-7 7z" fill="none" stroke="currentColor" strokeWidth="1"/>
    <path d="M12 7c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5z" fill="none" stroke="currentColor" strokeWidth="1"/>
    <ellipse cx="12" cy="12" rx="10" ry="4" fill="none" stroke="currentColor" strokeWidth="1"/>
    <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" fill="none" stroke="currentColor" strokeWidth="1"/>
    <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" fill="none" stroke="currentColor" strokeWidth="1"/>
  </svg>
);

// Custom JavaScript Icon Component
const JavaScriptIcon = ({ size = 20, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className}>
    <rect x="2" y="2" width="20" height="20" rx="2" fill="#F7DF1E"/>
    <path d="M18.5 18.5c0 1.38-1.12 2.5-2.5 2.5s-2.5-1.12-2.5-2.5V12h2v6.5c0 .28.22.5.5.5s.5-.22.5-.5h2z" fill="#000"/>
    <path d="M12 18.5c0 1.38-1.12 2.5-2.5 2.5S7 19.88 7 18.5h2c0 .28.22.5.5.5s.5-.22.5-.5c0-.28-.22-.5-.5-.5H8c-1.38 0-2.5-1.12-2.5-2.5S6.62 13 8 13h1c1.38 0 2.5 1.12 2.5 2.5H9.5c0-.28-.22-.5-.5-.5s-.5.22-.5.5c0 .28.22.5.5.5h1.5c1.38 0 2.5 1.12 2.5 2.5z" fill="#000"/>
  </svg>
);

// Custom HTML5 Icon Component
const HtmlIcon = ({ size = 20, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className}>
    <path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0z" fill="#E34F26"/>
    <path d="M12 22.034l6.953-1.928L20.5 2.5H12v19.534z" fill="#FF5722"/>
    <path d="M4.07 7.5H12v3H7.13l.24 2.5H12v3H8.45l-.24-2.5H4.07V7.5z" fill="#EBEBEB"/>
    <path d="M12 7.5h3.93l-.24 2.5H12v3h3.45l-.36 4L12 18.034v-3.07l2.64-.73.18-2.23H12V7.5z" fill="#FFF"/>
    <path d="M12 13h-3.85l.24 2.5H12V13z" fill="#EBEBEB"/>
  </svg>
);



// Custom Tailwind CSS Icon Component
const TailwindIcon = ({ size = 20, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className}>
    <path d="M12.001,4.8c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 C13.666,10.618,15.027,12,18.001,12c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C16.337,6.182,14.976,4.8,12.001,4.8z M6.001,12c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 C7.666,17.818,9.027,19.2,12.001,19.2c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C10.337,13.382,8.976,12,6.001,12z" fill="#06B6D4"/>
  </svg>
);

// Custom Node.js Icon Component
const NodeIcon = ({ size = 20, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className}>
    <path d="M12 1.85c-.27 0-.55.07-.78.2l-7.44 4.3c-.48.28-.78.8-.78 1.36v8.58c0 .56.3 1.08.78 1.36l7.44 4.3c.46.26 1.04.26 1.5 0l7.44-4.3c.48-.28.78-.8.78-1.36V7.71c0-.56-.3-1.08-.78-1.36l-7.44-4.3c-.23-.13-.51-.2-.78-.2z" fill="#339933"/>
    <path d="M12 22.15c-.27 0-.55-.07-.78-.2l-2.44-1.41c-.37-.21-.19-.28-.07-.32.5-.17.6-.21 1.13-.51.06-.03.13-.02.19.02l1.87 1.11c.07.04.17.04.24 0l7.3-4.21c.07-.04.12-.12.12-.2V7.71c0-.09-.05-.17-.12-.21L12.2 3.29c-.07-.04-.17-.04-.24 0L4.66 7.5c-.07.04-.12.12-.12.21v8.58c0 .08.05.16.12.2l2 1.15c1.08.54 1.75-.1 1.75-.74V8.5c0-.13.1-.23.23-.23h1.01c.12 0 .22.1.22.23v8.4c0 1.46-.8 2.3-2.19 2.3-.43 0-.76 0-1.69-.46l-1.91-1.1c-.48-.28-.78-.8-.78-1.36V7.71c0-.56.3-1.08.78-1.36l7.44-4.3c.46-.26 1.04-.26 1.5 0l7.44 4.3c.48.28.78.8.78 1.36v8.58c0 .56-.3 1.08-.78 1.36l-7.44 4.3c-.23.13-.51.2-.78.2z" fill="#FFF"/>
  </svg>
);

// Custom GitHub Icon Component (replacing deprecated Github from lucide-react)
const GitHubIcon = ({ size = 20, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className}>
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" fill="currentColor"/>
  </svg>
);
const ExpressIcon = ({ size = 20, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className}>
    <path d="M24 18.588a1.529 1.529 0 01-1.895-.72l-3.45-4.771-.5-.667-4.003 5.444a1.466 1.466 0 01-1.802.708l5.158-6.92-4.798-6.251a1.595 1.595 0 011.9.666l3.576 4.83 3.596-4.81a1.435 1.435 0 011.788-.668L21.708 7.9l-2.522 3.283a.666.666 0 000 .994l4.804 6.412zM.002 11.576l.42-2.075c1.154-4.103 5.858-5.81 9.094-3.27 1.895 1.489 2.368 3.597 2.275 5.973H1.116C.943 16.447 4.005 19.009 7.92 17.7a4.078 4.078 0 002.582-2.876c.207-.666.548-.78 1.174-.588a5.417 5.417 0 01-2.589 3.957c-2.864 1.607-6.509.018-7.978-2.667C.480 14.794.002 13.183.002 11.576zm1.155-.967h8.793c-.207-2.309-1.061-3.497-3.016-3.497-1.06 0-2.22.15-3.218.729-1.568.908-2.37 1.548-2.559 2.768z" fill="#68BC71"/>
  </svg>
);

const Skills = () => {
  const skills = {
    frontend: [
      { name: "React", level: 90, icon: ReactIcon, color: "#61DAFB" },
      { name: "JavaScript", level: 85, icon: JavaScriptIcon, color: "#F7DF1E" },
      { name: "HTML/CSS", level: 95, icon: HtmlIcon, color: "#E34F26" },
      { name: "Tailwind CSS", level: 88, icon: TailwindIcon, color: "#06B6D4" }
    ],
    backend: [
      { name: "Node.js", level: 80, icon: NodeIcon, color: "#339933" },
      { name: "Express", level: 75, icon: ExpressIcon, color: "#68BC71" },
      { name: "MongoDB", level: 70, icon: Database, color: "#47A248" },
      { name: "REST API", level: 85, icon: Link, color: "#FF6B35" }
    ],
    tools: [
      { name: "Git/GitHub", level: 85, icon: GitHubIcon, color: "#F05032" },
      { name: "VS Code", level: 90, icon: Monitor, color: "#007ACC" },
      { name: "Figma", level: 65, icon: Target, color: "#F24E1E" },
      { name: "Postman", level: 75, icon: Mail, color: "#FF6C37" }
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
    <section id="skills" className="py-8 md:py-16 px-4 bg-gray-950/70">
      <div className="max-w-7xl mx-auto">
        <motion.h2 
          className="text-4xl md:text-5xl font-bold text-center mb-8 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent"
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
              className={`bg-gray-900/70 backdrop-blur-md rounded-2xl p-6 border ${category.borderColor} ${category.hoverBorderColor} transition-all duration-300 group relative overflow-hidden`}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: categoryIndex * 0.2 }}
              whileHover={{ 
                scale: 1.02,
                y: -5,
                boxShadow: "0 20px 40px rgba(0, 0, 0, 0.3)"
              }}
            >
              {/* Floating particles */}
              <motion.div className="absolute inset-0 pointer-events-none">
                {[...Array(6)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-1 h-1 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full"
                    style={{
                      left: `${20 + i * 15}%`,
                      top: `${30 + (i % 2) * 40}%`,
                    }}
                    animate={{
                      y: [-10, -20, -10],
                      opacity: [0, 1, 0],
                      scale: [0.5, 1, 0.5],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      delay: i * 0.5,
                      ease: "easeInOut"
                    }}
                  />
                ))}
              </motion.div>

              {/* Header with Icon */}
              <motion.div 
                className="flex items-center gap-3 mb-6"
                whileHover={{ x: 5 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                <motion.div
                  className="relative"
                  whileHover={{ 
                    rotate: 360,
                    scale: 1.2
                  }}
                  transition={{ duration: 0.6, ease: "easeInOut" }}
                >
                  {/* Icon glow effect */}
                  <motion.div
                    className={`absolute inset-0 bg-gradient-to-r ${category.color} rounded-full blur-md opacity-0 group-hover:opacity-60`}
                    animate={{
                      scale: [1, 1.2, 1],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />
                  
                  {/* Main icon */}
                  <motion.div
                    className={`relative bg-gradient-to-r ${category.color} p-3 rounded-full`}
                    animate={{
                      boxShadow: [
                        "0 0 20px rgba(147, 51, 234, 0.3)",
                        "0 0 30px rgba(147, 51, 234, 0.5)",
                        "0 0 20px rgba(147, 51, 234, 0.3)"
                      ]
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  >
                    <category.icon className="text-white" size={32} />
                  </motion.div>

                  {/* Orbiting sparkles */}
                  {[...Array(3)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute w-2 h-2"
                      style={{
                        left: '50%',
                        top: '50%',
                      }}
                      animate={{
                        rotate: 360,
                        scale: [0, 1, 0],
                      }}
                      transition={{
                        rotate: {
                          duration: 4,
                          repeat: Infinity,
                          ease: "linear",
                          delay: i * 1.3,
                        },
                        scale: {
                          duration: 2,
                          repeat: Infinity,
                          delay: i * 0.7,
                        }
                      }}
                    >
                      <motion.div
                        className="w-2 h-2 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full"
                        style={{
                          transform: `translate(-50%, -50%) translateY(-${25 + i * 5}px)`,
                        }}
                      />
                    </motion.div>
                  ))}
                </motion.div>

                <motion.h3 
                  className="text-2xl font-bold"
                  whileHover={{ 
                    color: category.color.includes('cyan') ? '#06b6d4' : 
                           category.color.includes('green') ? '#22c55e' : 
                           '#f97316'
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
                      className="flex justify-between items-center mb-2"
                      whileHover={{ scale: 1.02 }}
                    >
                      <div className="flex items-center gap-3">
                        {/* Animated skill icon */}
                        <motion.div
                          className="relative"
                          animate={{
                            rotate: [0, 5, -5, 0],
                            scale: [1, 1.05, 1],
                          }}
                          transition={{
                            duration: 3,
                            repeat: Infinity,
                            delay: skillIndex * 0.5,
                            ease: "easeInOut"
                          }}
                          whileHover={{
                            scale: 1.3,
                            rotate: 360,
                          }}
                        >
                          {/* Icon background glow */}
                          <motion.div
                            className="absolute inset-0 rounded-full blur-sm opacity-0 group-hover/skill:opacity-60"
                            style={{
                              backgroundColor: skill.color,
                            }}
                            animate={{
                              scale: [1, 1.2, 1],
                            }}
                            transition={{
                              duration: 2,
                              repeat: Infinity,
                              ease: "easeInOut"
                            }}
                          />
                          
                          {/* Main skill icon */}
                          <motion.div
                            className="relative w-8 h-8 rounded-full flex items-center justify-center"
                            style={{
                              backgroundColor: skill.color + '20',
                              border: `2px solid ${skill.color}40`,
                            }}
                          >
                            <skill.icon 
                              size={16} 
                              className="text-white"
                              style={{ color: skill.color }}
                            />
                          </motion.div>
                        </motion.div>
                        
                        <motion.span 
                          className="font-medium group-hover/skill:text-white transition-colors duration-300"
                          whileHover={{ 
                            color: category.color.includes('cyan') ? '#06b6d4' : 
                                   category.color.includes('green') ? '#22c55e' : 
                                   '#f97316'
                          }}
                        >
                          {skill.name}
                        </motion.span>
                      </div>
                      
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
                      className="bg-gray-800 rounded-full h-2 overflow-hidden group-hover/skill:bg-gray-700 transition-colors duration-300 relative"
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
                          boxShadow: category.color.includes('cyan') ? '0 0 20px rgba(6, 182, 212, 0.5)' : 
                                     category.color.includes('green') ? '0 0 20px rgba(34, 197, 94, 0.5)' : 
                                     '0 0 20px rgba(249, 115, 22, 0.5)'
                        }}
                      >
                        {/* Animated progress particles */}
                        <motion.div
                          className="absolute inset-0 overflow-hidden"
                        >
                          {[...Array(3)].map((_, i) => (
                            <motion.div
                              key={i}
                              className="absolute w-1 h-1 bg-white/60 rounded-full"
                              style={{
                                left: `${20 + i * 30}%`,
                                top: '50%',
                                transform: 'translateY(-50%)',
                              }}
                              animate={{
                                x: [0, 10, 0],
                                opacity: [0.3, 1, 0.3],
                                scale: [0.5, 1, 0.5],
                              }}
                              transition={{
                                duration: 2,
                                repeat: Infinity,
                                delay: i * 0.4,
                                ease: "easeInOut"
                              }}
                            />
                          ))}
                        </motion.div>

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