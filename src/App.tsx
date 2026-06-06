import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import CustomCursor from './components/CustomCursor';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Experience from './sections/Experience';
import Innovation from './sections/Innovation';
import Contact from './sections/Contact';

const enableLabs = false; // Set to true to enable the Innovation/Labs section

function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress(window.scrollY / totalScroll);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // Sync class list on html root
    if (darkMode) {
      document.documentElement.classList.add('dark');
      document.documentElement.style.backgroundColor = '#050505';
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.style.backgroundColor = '#f5f5f7';
    }
  }, [darkMode]);

  return (
    <div className={`min-h-screen transition-colors duration-500 ${darkMode
      ? 'bg-[#050505] text-neutral-100'
      : 'bg-[#f5f5f7] text-neutral-900'
      }`}>
      {/* Scroll Progress Bar */}
      <div
        className="scroll-progress no-print"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />

      {/* Interactive Core Overlays */}
      <CustomCursor />
      <Navbar darkMode={darkMode} toggleDarkMode={() => setDarkMode(!darkMode)} enableLabs={enableLabs} />

      {/* Main Pages Integration */}
      <main className="w-full relative">
        <Hero />

        <div className="relative z-10 space-y-12">
          <About />
          <Skills />
          <Projects />
          <Experience />
          {enableLabs && <Innovation />}
          <Contact />
        </div>
      </main>
    </div>
  );
}

export default App;
