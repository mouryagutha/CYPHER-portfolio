import React from 'react';
import { motion } from 'framer-motion';

interface TerminalWindowProps {
  title?: string;
  children: React.ReactNode;
  className?: string;
}

const TerminalWindow: React.FC<TerminalWindowProps> = ({ 
  title = "terminal", 
  children, 
  className = "" 
}) => {
  return (
    <motion.div
      className={`bg-terminal-bg border border-matrix-green/30 rounded-lg shadow-terminal ${className}`}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Terminal Header */}
      <div className="flex items-center justify-between bg-gray-terminal/20 px-4 py-2 border-b border-matrix-green/30 rounded-t-lg">
        <div className="flex items-center space-x-2">
          <div className="flex space-x-1">
            <div className="w-3 h-3 rounded-full bg-neon-red"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-matrix-green"></div>
          </div>
          <span className="text-matrix-green text-sm font-medium">{title}</span>
        </div>
        <div className="text-matrix-green/50 text-xs">●</div>
      </div>
      
      {/* Terminal Content */}
      <div className="p-4">
        {children}
      </div>
    </motion.div>
  );
};

export default TerminalWindow;