import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Typewriter } from 'react-simple-typewriter';
import GlitchText from '../components/GlitchText';
import { Shield, Terminal, Zap, Download, ChevronDown } from 'lucide-react';

const bootSequence = [
  "Initializing system...",
  "Loading cybersecurity protocols...",
  "Decrypting portfolio data...",
  "Bypassing firewall restrictions...",
  "Access granted. Welcome to Mourya's Portfolio",
];

const Landing: React.FC = () => {
  const [bootIndex, setBootIndex] = useState(0);
  const [showMain, setShowMain] = useState(false);
  const [showTypewriter, setShowTypewriter] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (bootIndex < bootSequence.length - 1) {
        setBootIndex(bootIndex + 1);
      } else {
        setTimeout(() => {
          setShowMain(true);
          setTimeout(() => setShowTypewriter(true), 1000);
        }, 1000);
      }
    }, 800);

    return () => clearTimeout(timer);
  }, [bootIndex]);

  const handleResumeDownload = () => {
    const link = document.createElement('a');
    link.href = '/mourya_kumar_SOC_analyst.pdf';
    link.download = 'Mourya_Kumar_SOC_Analyst.pdf';
    link.click();
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4">
      <div className="max-w-4xl mx-auto text-center">
        {!showMain ? (
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className="mb-8">
              <motion.div
                className="w-24 h-24 mx-auto mb-4 border-2 border-matrix-green rounded-full flex items-center justify-center"
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              >
                <Shield className="w-12 h-12 text-matrix-green" />
              </motion.div>
            </div>

            <div className="font-mono text-lg space-y-3">
              {bootSequence.slice(0, bootIndex + 1).map((line, index) => (
                <motion.div 
                  key={index} 
                  className="text-left max-w-md mx-auto"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <span className="text-matrix-green mr-2">$</span>
                  <span className="text-matrix-green">{line}</span>
                  {index === bootIndex && (
                    <span className="animate-blink text-matrix-green">█</span>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="space-y-8"
          >
            <div className="space-y-6">
              <motion.h1
                className="text-6xl md:text-8xl font-bold"
                initial={{ scale: 0.5 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.8, type: "spring" }}
              >
                <GlitchText text="MOURYA" className="text-matrix-green" />
              </motion.h1>
              
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="text-xl md:text-2xl text-gray-300 h-16"
              >
                {showTypewriter && (
                  <Typewriter
                    words={[
                      'Cybersecurity Specialist',
                      'Ethical Hacker',
                      'Penetration Tester',
                      'Security Researcher',
                      'Bug Bounty Hunter',
                     
                    ]}
                    loop={true}
                    cursor
                    cursorStyle='█'
                    typeSpeed={70}
                    deleteSpeed={50}
                    delaySpeed={1000}
                  />
                )}
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
              className="flex justify-center space-x-8 text-matrix-green"
            >
              <motion.div
                className="flex flex-col items-center space-y-2"
                whileHover={{ scale: 1.1, y: -5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Terminal className="w-8 h-8" />
                <span className="text-sm">Terminal</span>
              </motion.div>
              
              <motion.div
                className="flex flex-col items-center space-y-2"
                whileHover={{ scale: 1.1, y: -5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Shield className="w-8 h-8" />
                <span className="text-sm">Security</span>
              </motion.div>
              
              <motion.div
                className="flex flex-col items-center space-y-2"
                whileHover={{ scale: 1.1, y: -5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Zap className="w-8 h-8" />
                <span className="text-sm">Exploit</span>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2 }}
              className="text-center space-y-6"
            >
              <p className="text-gray-400 text-lg mb-6 max-w-2xl mx-auto">
                "In a world of locks, I am the key. In a system of walls, I find the door. 
                Securing digital infrastructure through ethical hacking and penetration testing."
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <motion.button
                  onClick={handleResumeDownload}
                  className="flex items-center space-x-2 px-8 py-3 border border-matrix-green text-matrix-green rounded-lg hover:bg-matrix-green hover:text-black transition-all duration-300 shadow-neon"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Download size={20} />
                  <span>Download Resume</span>
                </motion.button>
                
                <motion.button
                  className="px-8 py-3 bg-matrix-green text-black rounded-lg hover:bg-terminal-green transition-all duration-300 font-semibold"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Explore Portfolio
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>

      {showMain && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-matrix-green cursor-pointer"
          >
            <ChevronDown size={32} />
          </motion.div>
        </motion.div>
      )}
    </div>
  );
};

export default Landing;