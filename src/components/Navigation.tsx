import React from 'react';
import { motion } from 'framer-motion';
import { Terminal, User, Code, FileText, Award, Mail } from 'lucide-react';

interface NavigationProps {
  currentPage: string;
  onPageChange: (page: string) => void;
}

const navItems = [
  { id: 'landing', label: 'Home', icon: Terminal },
  { id: 'about', label: 'About', icon: User },
  { id: 'projects', label: 'Projects', icon: Code },
  { id: 'blog', label: 'Blog', icon: FileText },
  { id: 'certifications', label: 'Certs', icon: Award },
  { id: 'contact', label: 'Contact', icon: Mail },
];

const Navigation: React.FC<NavigationProps> = ({ currentPage, onPageChange }) => {
  return (
    <nav className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50">
      <div className="flex space-x-1 bg-terminal-bg/90 backdrop-blur-md rounded-lg border border-matrix-green/30 p-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;
          
          return (
            <motion.button
              key={item.id}
              onClick={() => onPageChange(item.id)}
              className={`relative flex items-center space-x-2 px-4 py-2 rounded-md transition-all duration-300 ${
                isActive 
                  ? 'bg-matrix-green/20 text-matrix-green shadow-neon' 
                  : 'hover:bg-matrix-green/10 hover:text-matrix-green text-gray-400'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Icon size={16} />
              <span className="text-sm font-medium hidden sm:block">{item.label}</span>
              {isActive && (
                <motion.div
                  className="absolute inset-0 border border-matrix-green rounded-md"
                  layoutId="activeNav"
                  initial={false}
                  animate={{ opacity: 1 }}
                />
              )}
            </motion.button>
          );
        })}
      </div>
    </nav>
  );
};

export default Navigation;