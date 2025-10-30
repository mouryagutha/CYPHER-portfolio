import React from 'react';
import { motion } from 'framer-motion';

interface GlitchTextProps {
  text: string;
  className?: string;
}

const GlitchText: React.FC<GlitchTextProps> = ({ text, className = "" }) => {
  return (
    <div className={`relative ${className}`}>
      <motion.span
        className="relative z-10"
        animate={{
          textShadow: [
            '2px 0 #ff003c, -2px 0 #00ffff',
            '2px 0 #00ffff, -2px 0 #ff003c',
            '2px 0 #ff003c, -2px 0 #00ffff'
          ]
        }}
        transition={{
          duration: 0.2,
          repeat: Infinity,
          repeatType: "reverse"
        }}
      >
        {text}
      </motion.span>
      
      <span 
        className="absolute top-0 left-0 text-neon-red opacity-70 animate-glitch"
        style={{ clipPath: 'polygon(0 0, 100% 0, 100% 35%, 0 35%)' }}
      >
        {text}
      </span>
      
      <span 
        className="absolute top-0 left-0 text-neon-cyan opacity-70 animate-glitch"
        style={{ 
          clipPath: 'polygon(0 65%, 100% 65%, 100% 100%, 0 100%)',
          animationDelay: '0.1s'
        }}
      >
        {text}
      </span>
    </div>
  );
};

export default GlitchText;