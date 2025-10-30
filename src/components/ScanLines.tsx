import React from 'react';

const ScanLines: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-5">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-matrix-green to-transparent opacity-5 animate-scan-line h-1"></div>
      <div 
        className="absolute inset-0 opacity-10"
        style={{
          background: `repeating-linear-gradient(
            0deg,
            transparent,
            transparent 2px,
            rgba(0, 255, 65, 0.1) 2px,
            rgba(0, 255, 65, 0.1) 4px
          )`
        }}
      ></div>
    </div>
  );
};

export default ScanLines;