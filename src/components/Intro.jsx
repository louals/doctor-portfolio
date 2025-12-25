import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import logo from '../assets/doclogo.png';

export default function AnimatedIntro() {
  const [showLogo, setShowLogo] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowLogo(false), 3500);
    return () => clearTimeout(timer);
  }, []);

  // Nerve cell/neuron path data
  const neuronPaths = [
    "M 100,100 Q 200,50 300,100 T 500,100",
    "M 50,300 Q 150,250 250,300 T 450,300",
    "M 150,500 Q 250,450 350,500 T 550,500",
    "M 300,200 Q 400,150 500,200 T 700,200",
    "M 200,400 Q 300,350 400,400 T 600,400"
  ];

  const pulseVariants = {
    initial: { scale: 0.8, opacity: 0 },
    animate: { 
      scale: 1,
      opacity: 1,
      transition: {
        duration: 1.5,
        repeat: Infinity,
        repeatType: "reverse"
      }
    }
  };

  const neuronVariants = {
    initial: { pathLength: 0, opacity: 0 },
    animate: {
      pathLength: 1,
      opacity: 1,
      transition: {
        duration: 2,
        ease: "easeInOut"
      }
    }
  };

  const synapseVariants = {
    initial: { scale: 0, opacity: 0 },
    animate: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.8,
        repeat: Infinity,
        repeatType: "reverse",
        repeatDelay: 0.5
      }
    }
  };

  return (
    <AnimatePresence>
      {showLogo && (
        <motion.div
          key="intro"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-gray-900 via-teal-900 to-blue-900"
        >
          {/* Animated Neural Network Background */}
          <div className="absolute inset-0 overflow-hidden">
            {neuronPaths.map((path, index) => (
              <motion.svg
                key={index}
                className="absolute w-full h-full"
                initial="initial"
                animate="animate"
              >
                <motion.path
                  d={path}
                  stroke="rgba(45, 212, 191, 0.3)" // teal-400 with opacity
                  strokeWidth="2"
                  fill="none"
                  variants={neuronVariants}
                  style={{ 
                    filter: "blur(0.5px)"
                  }}
                />
                {/* Synapses/nodes along the path */}
                <motion.circle
                  cx="200"
                  cy="50"
                  r="3"
                  fill="rgba(45, 212, 191, 0.8)" // teal-400
                  variants={synapseVariants}
                  transition={{ delay: index * 0.2 }}
                />
                <motion.circle
                  cx="400"
                  cy="150"
                  r="3"
                  fill="rgba(45, 212, 191, 0.8)"
                  variants={synapseVariants}
                  transition={{ delay: index * 0.2 + 0.1 }}
                />
                <motion.circle
                  cx="600"
                  cy="100"
                  r="3"
                  fill="rgba(45, 212, 191, 0.8)"
                  variants={synapseVariants}
                  transition={{ delay: index * 0.2 + 0.2 }}
                />
              </motion.svg>
            ))}
          </div>

          {/* Floating particles representing neural activity */}
          <div className="absolute inset-0">
            {[...Array(15)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 bg-teal-300 rounded-full"
                initial={{
                  x: Math.random() * window.innerWidth,
                  y: Math.random() * window.innerHeight,
                  scale: 0
                }}
                animate={{
                  x: Math.random() * window.innerWidth,
                  y: Math.random() * window.innerHeight,
                  scale: [0, 1, 0]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  delay: i * 0.2,
                  ease: "easeInOut"
                }}
                style={{
                  filter: "blur(0.5px)"
                }}
              />
            ))}
          </div>

          {/* Main Logo Container */}
          <motion.div
            className="relative z-10 flex flex-col items-center"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            {/* Pulsing glow effect behind logo */}
            <motion.div
              className="absolute inset-0 bg-teal-400 rounded-full blur-xl"
              variants={pulseVariants}
              initial="initial"
              animate="animate"
              style={{
                width: '200px',
                height: '200px',
                opacity: 0.3
              }}
            />
            
            <motion.img
              src={logo}
              alt="Neurology Logo"
              initial={{ scale: 0, rotate: -180, opacity: 0 }}
              animate={{ scale: 1.1, rotate: 0, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ 
                duration: 1.5, 
                ease: 'easeOut',
                rotate: { duration: 1.8, ease: "backOut" }
              }}
              className="relative w-32 h-32 md:w-48 md:h-48 xl:w-64 xl:h-64 drop-shadow-2xl"
            />

            {/* Professional tagline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.8 }}
              className="mt-8 text-center"
            >
              <motion.h2 
                className="text-xl md:text-2xl font-light text-white tracking-widest"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 0.6 }}
              >
                ALSABBAGH AHMED JALEL
              </motion.h2>
              <motion.p 
                className="mt-2 text-sm md:text-base text-teal-200 font-light tracking-wide"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.8, duration: 0.6 }}
              >
                Neurologue
              </motion.p>
            </motion.div>
          </motion.div>

          {/* Loading progress bar */}
          <motion.div 
            className="absolute bottom-10 left-1/2 transform -translate-x-1/2 w-64 h-1 bg-gray-700 rounded-full overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            <motion.div
              className="h-full bg-gradient-to-r from-teal-400 to-blue-500"
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ duration: 3.2, ease: "linear" }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}