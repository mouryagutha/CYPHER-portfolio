import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Landing from './pages/Landing';
import About from './pages/About';
import Projects from './pages/Projects';
import Blog from './pages/Blog';
import Certifications from './pages/Certifications';
import Contact from './pages/Contact';
import Navigation from './components/Navigation';
import MatrixRain from './components/MatrixRain';
import ScanLines from './components/ScanLines';

const pages = [
  { id: 'landing', component: Landing },
  { id: 'about', component: About },
  { id: 'projects', component: Projects },
  { id: 'blog', component: Blog },
  { id: 'certifications', component: Certifications },
  { id: 'contact', component: Contact },
];

function App() {
  const [currentPage, setCurrentPage] = useState('landing');
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const CurrentPageComponent = pages.find(page => page.id === currentPage)?.component || Landing;

  return (
    <div className="min-h-screen bg-dark-bg text-matrix-green font-mono relative overflow-hidden">
      {/* Background Effects */}
      <MatrixRain />
      <ScanLines />
      
      {/* Main Content */}
      <div className="relative z-10">
        <Navigation currentPage={currentPage} onPageChange={setCurrentPage} />
        
        <AnimatePresence mode="wait">
          <motion.main
            key={currentPage}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen"
          >
            <CurrentPageComponent />
          </motion.main>
        </AnimatePresence>
      </div>
    </div>
  );
}

export default App;