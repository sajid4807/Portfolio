import { ExternalLink, ChevronRight, Github, Code, Zap, Target } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Projects = ({ selectedProject, setSelectedProject }) => {
  const projects = [
    {
      id: 1,
      name: "Movie Master App",
      image: "https://i.ibb.co.com/hJW0yXNB/movie2.png",
      description: "A movie discovery and tracking app with search, watchlist, and user reviews features.",
      techStack: ["React", "Tailwind CSS", "Node.js", "Express", "MongoDB"],
      liveLink: "https://movie-master-216f7.web.app/",
      githubLink: "https://github.com/sajid4807/movie-master-client",
      challenges: "Handling API requests efficiently, managing user watchlists, and implementing responsive design.",
      improvements: "Add recommendation engine, user authentication, and notification alerts.",
      category: "Full Stack",
      color: "from-blue-500 to-cyan-500"
    },
    {
      id: 2,
      name: "Public Infrastructure Issue Reporting System",
      image: "https://i.ibb.co.com/hJN34ms4/public1.png",
      description: "A platform for citizens to report local infrastructure issues with real-time updates and admin monitoring.",
      techStack: ["React", "Node.js", "MongoDB", "Express", "Firebase"],
      liveLink: "https://public-infrastructure-e83dc.web.app",
      githubLink: "https://github.com/sajid4807/Public-Infrastructure-Issue",
      challenges: "Implementing real-time notifications, user authentication, and role-based access control for admins and citizens.",
      improvements: "Add map-based issue tracking, AI-based issue prioritization, and analytics dashboard for local authorities.",
      category: "Full Stack",
      color: "from-green-500 to-emerald-500"
    },
    {
      id: 3,
      name: "Tea House Website",
      image: "https://i.ibb.co.com/60L3Xdnb/tea.png",
      description: "A responsive website for a tea house built only with HTML and Tailwind CSS.",
      techStack: ["HTML", "Tailwind CSS"],
      liveLink: "https://sajid4807.github.io/tea-house-responsive",
      githubLink: "https://github.com/sajid4807/tea-house-responsive",
      challenges: "Designing a fully responsive layout using only Tailwind CSS and HTML without JavaScript.",
      improvements: "Add interactive menu and animations, and integrate with a backend for online ordering.",
      category: "Frontend",
      color: "from-orange-500 to-red-500"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const cardVariants = {
    hidden: { 
      opacity: 0, 
      y: 50,
      scale: 0.9
    },
    visible: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const detailVariants = {
    hidden: { 
      opacity: 0, 
      x: -50 
    },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    },
    exit: { 
      opacity: 0, 
      x: 50,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <section id="projects" className="py-8 md:py-16 px-4 bg-gray-950/70 relative overflow-hidden">
      {/* Floating particles background */}
      <motion.div className="absolute inset-0 pointer-events-none">
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full"
            style={{
              left: `${8 + i * 10}%`,
              top: `${15 + (i % 4) * 20}%`,
            }}
            animate={{
              y: [-8, -18, -8],
              opacity: [0, 1, 0],
              scale: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 3.8,
              repeat: Infinity,
              delay: i * 0.5,
              ease: "easeInOut"
            }}
          />
        ))}
      </motion.div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.h2 
          className="text-4xl md:text-5xl font-bold text-center mb-8 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Projects
        </motion.h2>

        <AnimatePresence mode="wait">
          {selectedProject ? (
            <motion.div
              key="project-detail"
              variants={detailVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="bg-gray-900/70 backdrop-blur-md rounded-2xl p-6 sm:p-8 border border-purple-500/20 relative overflow-hidden"
            >
              {/* Background glow effect */}
              <motion.div
                className={`absolute inset-0 bg-gradient-to-r ${selectedProject.color} opacity-5 rounded-2xl`}
                animate={{
                  opacity: [0.05, 0.1, 0.05]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />

              {/* Back button */}
              <motion.button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  console.log('Back to Projects clicked');
                  setSelectedProject(null);
                }}
                className="mb-6 text-purple-400 hover:text-purple-300 flex items-center gap-2 group cursor-pointer relative z-20 bg-gray-800/50 px-4 py-2 rounded-lg border border-purple-500/30 hover:border-purple-500/60 transition-all"
                whileHover={{ x: -5 }}
                whileTap={{ scale: 0.95 }}
              >
                <motion.span
                  animate={{ x: [-2, 2, -2] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="text-lg"
                >
                  ←
                </motion.span>
                <span className="font-medium">Back to Projects</span>
              </motion.button>
              
              {/* Project image */}
              <motion.div
                className="relative overflow-hidden rounded-xl mb-6"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <motion.img
                  src={selectedProject.image}
                  alt={selectedProject.name}
                  className="w-full h-64 md:h-96 object-cover"
                  initial={{ scale: 1.1, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.8 }}
                />
                <motion.div
                  className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                />
              </motion.div>
              
              {/* Project title */}
              <motion.h3 
                className="text-2xl sm:text-3xl font-bold mb-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                {selectedProject.name}
              </motion.h3>
              
              <div className="space-y-6">
                {/* Technology Stack */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  <div className="flex items-center gap-2 mb-3">
                    {/* <Code className={`bg-gradient-to-r ${selectedProject.color} bg-clip-text text-transparent`} size={24} /> */}
                    <h4 className="text-xl font-bold text-purple-400">Technology Stack:</h4>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.techStack.map((tech, idx) => (
                      <motion.span 
                        key={idx} 
                        className="bg-purple-600/30 px-4 py-2 rounded-full border border-purple-500/50 hover:bg-purple-600/50 transition-colors"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.5 + idx * 0.1 }}
                        whileHover={{ scale: 1.05 }}
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>

                {/* Description */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                >
                  <div className="flex items-center gap-2 mb-3">
                    {/* <Target className={`bg-gradient-to-r ${selectedProject.color} bg-clip-text text-transparent`} size={24} /> */}
                    <h4 className="text-xl font-bold text-purple-400">Description:</h4>
                  </div>
                  <p className="text-gray-300 leading-relaxed">{selectedProject.description}</p>
                </motion.div>

                {/* Challenges */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 }}
                >
                  <div className="flex items-center gap-2 mb-3">
                    {/* <Zap className={`bg-gradient-to-r ${selectedProject.color} bg-clip-text text-transparent`} size={24} /> */}
                    <h4 className="text-xl font-bold text-purple-400">Challenges Faced:</h4>
                  </div>
                  <p className="text-gray-300 leading-relaxed">{selectedProject.challenges}</p>
                </motion.div>

                {/* Future Improvements */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 }}
                >
                  <h4 className="text-xl font-bold text-purple-400 mb-3">Future Improvements:</h4>
                  <p className="text-gray-300 leading-relaxed">{selectedProject.improvements}</p>
                </motion.div>

                {/* Action buttons */}
                <motion.div 
                  className="flex flex-col sm:flex-row gap-4 pt-6 relative z-30"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.9 }}
                >
                  <motion.div
                    className="relative"
                    whileHover={{ 
                      scale: 1.05,
                      boxShadow: "0 10px 30px rgba(147, 51, 234, 0.4)"
                    }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <a
                      href={selectedProject.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => {
                        console.log('Live Demo clicked:', selectedProject.liveLink);
                        // Ensure the link opens
                        if (!e.defaultPrevented) {
                          window.open(selectedProject.liveLink, '_blank', 'noopener,noreferrer');
                        }
                      }}
                      className="bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-3 rounded-full flex items-center justify-center gap-2 font-medium cursor-pointer hover:from-purple-500 hover:to-pink-500 transition-all text-white no-underline block"
                    >
                      <ExternalLink size={20} />
                      Live Demo
                    </a>
                  </motion.div>
                  
                  <motion.div
                    className="relative"
                    whileHover={{ 
                      scale: 1.05,
                      boxShadow: "0 10px 30px rgba(0, 0, 0, 0.3)"
                    }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <a
                      href={selectedProject.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => {
                        console.log('GitHub clicked:', selectedProject.githubLink);
                        // Ensure the link opens
                        if (!e.defaultPrevented) {
                          window.open(selectedProject.githubLink, '_blank', 'noopener,noreferrer');
                        }
                      }}
                      className="bg-gray-800 px-6 py-3 rounded-full hover:bg-gray-700 transition-colors flex items-center justify-center gap-2 font-medium cursor-pointer text-white no-underline block"
                    >
                      <Github size={20} />
                      GitHub Repo
                    </a>
                  </motion.div>
                </motion.div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="projects-grid"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {projects.map((project, index) => (
                <motion.div
                  key={project.id}
                  variants={cardVariants}
                  className="bg-gray-900/70 backdrop-blur-md rounded-2xl overflow-hidden border border-purple-500/20 hover:border-purple-500/50 transition-all group relative"
                  whileHover={{ 
                    scale: 1.03,
                    y: -10,
                    boxShadow: "0 20px 40px rgba(147, 51, 234, 0.3)"
                  }}
                  whileTap={{ scale: 0.98 }}
                >
                  {/* Background glow effect */}
                  <motion.div
                    className={`absolute inset-0 bg-gradient-to-r ${project.color} opacity-0 group-hover:opacity-10 rounded-2xl blur-xl transition-opacity duration-500`}
                    initial={{ scale: 0.8 }}
                    whileHover={{ scale: 1.2 }}
                  />

                  {/* Category badge */}
                  <motion.div
                    className={`absolute top-4 right-4 bg-gradient-to-r ${project.color} px-3 py-1 rounded-full text-sm font-medium text-white z-10`}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                  >
                    {project.category}
                  </motion.div>

                  {/* Project image */}
                  <motion.div 
                    className="relative overflow-hidden"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                  >
                    <img
                      src={project.image}
                      alt={project.name}
                      className="w-full h-48 object-cover transition-transform duration-300"
                    />
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    />
                  </motion.div>

                  {/* Card content */}
                  <div className="p-6">
                    <motion.h3 
                      className="text-xl font-bold mb-3 group-hover:text-purple-300 transition-colors"
                      whileHover={{ x: 5 }}
                    >
                      {project.name}
                    </motion.h3>
                    <motion.p 
                      className="text-gray-400 mb-4 line-clamp-2 group-hover:text-gray-300 transition-colors"
                      whileHover={{ x: 3 }}
                    >
                      {project.description}
                    </motion.p>

                    {/* Tech stack preview */}
                    <motion.div 
                      className="flex flex-wrap gap-1 mb-4"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.5 + index * 0.1 }}
                    >
                      {project.techStack.slice(0, 3).map((tech, idx) => (
                        <span 
                          key={idx} 
                          className="text-xs bg-gray-800/50 px-2 py-1 rounded text-gray-300"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.techStack.length > 3 && (
                        <span className="text-xs text-gray-500">
                          +{project.techStack.length - 3} more
                        </span>
                      )}
                    </motion.div>

                    <motion.button
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        console.log('View Details clicked for project:', project.name);
                        setSelectedProject(project);
                      }}
                      className={`w-full bg-gradient-to-r ${project.color} px-4 py-3 rounded-lg transition-all cursor-pointer flex items-center justify-center gap-2 font-medium group/btn relative z-10`}
                      whileHover={{ 
                        boxShadow: "0 10px 30px rgba(147, 51, 234, 0.4)"
                      }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <span>View Details</span>
                      <motion.div
                        animate={{ x: [0, 5, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      >
                        <ChevronRight size={20} />
                      </motion.div>
                    </motion.button>
                  </div>

                  {/* Hover ripple effect */}
                  <motion.div
                    className="absolute inset-0 rounded-2xl"
                    initial={{ scale: 0, opacity: 0.5 }}
                    whileHover={{ 
                      scale: 1,
                      opacity: 0,
                      transition: { duration: 0.6 }
                    }}
                  >
                    <div
                      className="w-full h-full rounded-2xl"
                      style={{
                        background: project.color.includes('blue') 
                          ? 'radial-gradient(circle, rgba(59, 130, 246, 0.3) 0%, transparent 70%)'
                          : project.color.includes('green') 
                          ? 'radial-gradient(circle, rgba(34, 197, 94, 0.3) 0%, transparent 70%)'
                          : 'radial-gradient(circle, rgba(249, 115, 22, 0.3) 0%, transparent 70%)'
                      }}
                    />
                  </motion.div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Decorative elements */}
        {!selectedProject && (
          <motion.div
            className="flex justify-center mt-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.5 }}
          >
            <motion.div
              className="text-center space-y-2"
              whileHover={{ scale: 1.05 }}
            >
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
                More projects coming soon...
              </motion.p>
              <motion.div
                className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full"
                animate={{
                  scaleX: [1, 1.2, 1]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default Projects;
