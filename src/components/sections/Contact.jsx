import { Mail, Phone, MessageCircle, Send, MapPin, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

const Contact = () => {
  const contactMethods = [
    {
      icon: Mail,
      title: "Email",
      value: "mdsajidhossen4807@gmail.com",
      href: "mailto:mdsajidhossen4807@gmail.com",
      color: "from-blue-500 to-cyan-500",
      hoverColor: "from-blue-400 to-cyan-400",
      description: "Send me an email",
      delay: 0.2
    },
    {
      icon: Phone,
      title: "Phone",
      value: "+880 1610 230949",
      href: "tel:+8801610230949",
      color: "from-green-500 to-emerald-500",
      hoverColor: "from-green-400 to-emerald-400",
      description: "Call me directly",
      delay: 0.4
    },
    {
      icon: MessageCircle,
      title: "WhatsApp",
      value: "+880 1610 230949",
      href: "https://wa.me/8801610230949",
      color: "from-purple-500 to-pink-500",
      hoverColor: "from-purple-400 to-pink-400",
      description: "Chat on WhatsApp",
      delay: 0.6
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

  return (
    <section id="contact" className="pb-8 md:pb-16 px-4 bg-gray-950/70 relative overflow-hidden">
      {/* Background animated elements */}
      <motion.div
        className="absolute inset-0 opacity-5"
        animate={{
          backgroundPosition: ["0% 0%", "100% 100%"],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          repeatType: "reverse",
          ease: "linear"
        }}
        style={{
          backgroundImage: "radial-gradient(circle, #8b5cf6 1px, transparent 1px)",
          backgroundSize: "50px 50px"
        }}
      />

      {/* Floating particles background */}
      <motion.div className="absolute inset-0 pointer-events-none">
        {[...Array(9)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full"
            style={{
              left: `${10 + i * 11}%`,
              top: `${18 + (i % 3) * 28}%`,
            }}
            animate={{
              y: [-12, -22, -12],
              opacity: [0, 1, 0],
              scale: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 3.6,
              repeat: Infinity,
              delay: i * 0.6,
              ease: "easeInOut"
            }}
          />
        ))}
      </motion.div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h2 
            className="text-4xl md:text-5xl font-bold mb-2 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent"
            animate={{
              backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"]
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            style={{
              backgroundSize: "200% 100%"
            }}
          >
            Get In Touch
          </motion.h2>
          <motion.p
            className="text-gray-400 text-lg max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Ready to start your next project? Let's collaborate and create something amazing together!
          </motion.p>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {contactMethods.map((method, index) => (
            <motion.a
              key={index}
              href={method.href}
              target={method.title === "WhatsApp" ? "_blank" : undefined}
              rel={method.title === "WhatsApp" ? "noopener noreferrer" : undefined}
              className="bg-gray-900/70 backdrop-blur-md rounded-2xl p-8 border border-purple-500/20 hover:border-purple-500/50 transition-all duration-300 flex flex-col items-center gap-6 group relative overflow-hidden"
              variants={cardVariants}
              whileHover={{ 
                scale: 1.05,
                y: -10,
                boxShadow: "0 25px 50px rgba(147, 51, 234, 0.4)"
              }}
              whileTap={{ scale: 0.95 }}
            >
              {/* Background glow effect */}
              <motion.div
                className={`absolute inset-0 bg-gradient-to-r ${method.color} opacity-0 group-hover:opacity-10 rounded-2xl blur-xl transition-opacity duration-500`}
                initial={{ scale: 0.8 }}
                whileHover={{ scale: 1.3 }}
              />

              {/* Floating particles effect */}
              <motion.div
                className="absolute inset-0"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
              >
                {[...Array(6)].map((_, i) => (
                  <motion.div
                    key={i}
                    className={`absolute w-1 h-1 bg-gradient-to-r ${method.color} rounded-full`}
                    style={{
                      left: `${20 + i * 15}%`,
                      top: `${30 + (i % 2) * 40}%`,
                    }}
                    animate={{
                      y: [-10, -20, -10],
                      opacity: [0, 1, 0],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: i * 0.2,
                    }}
                  />
                ))}
              </motion.div>

              {/* Icon with animation */}
              <motion.div
                className="relative"
                whileHover={{ 
                  rotate: [0, -10, 10, -10, 0],
                  scale: 1.2
                }}
                transition={{ duration: 0.6 }}
              >
                <motion.div
                  className={`bg-gradient-to-r ${method.color} p-4 rounded-full relative`}
                  whileHover={{
                    scale: 1.1
                  }}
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
                  <method.icon className="text-white" size={32} />
                </motion.div>
                
                {/* Icon glow */}
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-r ${method.color} rounded-full blur-md opacity-0 group-hover:opacity-60`}
                  whileHover={{ scale: 1.8 }}
                  transition={{ duration: 0.3 }}
                />

                {/* Pulse ring */}
                <motion.div
                  className={`absolute inset-0 border-2 border-gradient-to-r ${method.color} rounded-full`}
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.8, 0, 0.8]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeOut"
                  }}
                />
              </motion.div>

              {/* Content */}
              <motion.div 
                className="text-center space-y-3 z-10"
                whileHover={{ y: -3 }}
                transition={{ duration: 0.3 }}
              >
                <motion.h3 
                  className="text-xl font-bold group-hover:text-white transition-colors duration-300"
                  whileHover={{
                    color: method.color.includes('blue') ? '#3b82f6' : 
                           method.color.includes('green') ? '#22c55e' : 
                           '#8b5cf6'
                  }}
                >
                  {method.title}
                </motion.h3>
                <motion.p 
                  className="text-sm text-gray-500 group-hover:text-gray-400 transition-colors duration-300"
                  whileHover={{ scale: 1.05 }}
                >
                  {method.description}
                </motion.p>
                <motion.p 
                  className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300 font-medium"
                  whileHover={{ scale: 1.02 }}
                >
                  {method.value}
                </motion.p>
              </motion.div>

              {/* Hover ripple effect */}
              <motion.div
                className="absolute inset-0 rounded-2xl"
                initial={{ scale: 0, opacity: 0.5 }}
                whileHover={{ 
                  scale: 1,
                  opacity: 0,
                  transition: { duration: 0.8 }
                }}
              >
                <div
                  className="w-full h-full rounded-2xl"
                  style={{
                    background: method.color.includes('blue') 
                      ? 'radial-gradient(circle, rgba(59, 130, 246, 0.4) 0%, transparent 70%)'
                      : method.color.includes('green') 
                      ? 'radial-gradient(circle, rgba(34, 197, 94, 0.4) 0%, transparent 70%)'
                      : 'radial-gradient(circle, rgba(147, 51, 234, 0.4) 0%, transparent 70%)'
                  }}
                />
              </motion.div>

              {/* Send icon animation on hover */}
              <motion.div
                className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                whileHover={{
                  rotate: [0, 15, -15, 0],
                  scale: [1, 1.2, 1]
                }}
                transition={{ duration: 0.5 }}
              >
                <Send size={16} className={`text-gradient-to-r ${method.color}`} />
              </motion.div>
            </motion.a>
          ))}
        </motion.div>

        {/* Additional info section */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          {/* Location */}
          <motion.div
            className="bg-gray-900/50 backdrop-blur-md rounded-xl p-6 border border-purple-500/10 group"
            whileHover={{ 
              scale: 1.02,
              borderColor: "rgba(147, 51, 234, 0.3)"
            }}
          >
            <div className="flex items-center gap-3 mb-3">
              <motion.div
                className="bg-gradient-to-r from-purple-500 to-pink-500 p-2 rounded-lg"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                <MapPin size={20} className="text-white" />
              </motion.div>
              <h4 className="text-lg font-semibold">Location</h4>
            </div>
            <p className="text-gray-400 group-hover:text-gray-300 transition-colors">
              Chittagong, Bangladesh
            </p>
          </motion.div>

          {/* Response time */}
          <motion.div
            className="bg-gray-900/50 backdrop-blur-md rounded-xl p-6 border border-purple-500/10 group"
            whileHover={{ 
              scale: 1.02,
              borderColor: "rgba(147, 51, 234, 0.3)"
            }}
          >
            <div className="flex items-center gap-3 mb-3">
              <motion.div
                className="bg-gradient-to-r from-green-500 to-emerald-500 p-2 rounded-lg"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                <Clock size={20} className="text-white" />
              </motion.div>
              <h4 className="text-lg font-semibold">Response Time</h4>
            </div>
            <p className="text-gray-400 group-hover:text-gray-300 transition-colors">
              Usually within 24 hours
            </p>
          </motion.div>
        </motion.div>

        {/* Call to action */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
        >
          <motion.div
            className="space-y-4"
            whileHover={{ scale: 1.05 }}
          >
            <motion.p 
              className="text-gray-400 text-lg"
              animate={{ 
                opacity: [0.7, 1, 0.7]
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              Let's work together and create something amazing!
            </motion.p>
            <motion.div
              className="w-32 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full"
              animate={{
                scaleX: [1, 1.3, 1],
                opacity: [0.7, 1, 0.7]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
