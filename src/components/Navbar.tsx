import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Briefcase, Code, Compass, MessageSquare, Sun, Moon, Sparkles } from 'lucide-react';
import Magnetic from './Magnetic';

interface NavbarProps {
  darkMode: boolean;
  toggleDarkMode: () => void;
  enableLabs: boolean;
}

const navItems = [
  { id: 'hero', label: 'Home', icon: Compass },
  { id: 'about', label: 'About', icon: User },
  { id: 'skills', label: 'Skills', icon: Code },
  { id: 'projects', label: 'Projects', icon: Sparkles },
  { id: 'experience', label: 'Experience', icon: Briefcase },
  { id: 'innovation', label: 'Labs', icon: Briefcase }, // Custom label for Labs
  { id: 'contact', label: 'Contact', icon: MessageSquare },
];

export default function Navbar({ darkMode, toggleDarkMode, enableLabs }: NavbarProps) {
  const [activeSection, setActiveSection] = useState('hero');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Simple intersection checking
      const sections = navItems.map((item) => document.getElementById(item.id));
      const scrollPosition = window.scrollY + window.innerHeight / 3;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section) {
          const top = section.offsetTop;
          if (scrollPosition >= top) {
            setActiveSection(navItems[i].id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.header
      className={`fixed left-0 right-0 z-40 transition-all duration-300 ${scrolled ? 'top-4' : 'top-6'
        } flex justify-center px-4 no-print`}
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.2, type: 'spring', stiffness: 120, damping: 20 }}
    >
      <div className="glass-nav px-3 py-2.5 md:px-6 md:py-3 rounded-full flex items-center justify-between gap-4 max-w-4xl w-full shadow-2xl transition-all">
        {/* Logo / Brand */}
        <span
          onClick={() => scrollToSection('hero')}
          className="text-base md:text-lg font-heading font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-400 cursor-pointer tracking-tight pl-2"
        >
          ADITYA.DEV
        </span>

        {/* Navigation Items */}
        <nav className="flex items-center gap-1 md:gap-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;

            // Hide Labs section entirely when enableLabs is false
            if (item.id === 'innovation' && !enableLabs) return null;
            // Also skip on small screens if enabled
            if (item.id === 'innovation' && window.innerWidth < 640) return null;

            return (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`relative px-3 py-1.5 md:px-4 md:py-2 rounded-full text-xs md:text-sm font-medium transition-colors flex items-center gap-1.5 ${isActive
                  ? 'text-neutral-100'
                  : 'text-neutral-400 hover:text-neutral-200'
                  }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-neutral-800 rounded-full -z-10"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <Icon className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Dark Mode Toggle */}
        <div className="pr-1 flex items-center">
          <Magnetic>
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-full bg-neutral-800/80 border border-neutral-700/50 hover:bg-neutral-700 text-neutral-300 hover:text-neutral-100 transition-colors cursor-pointer"
              aria-label="Toggle Theme"
            >
              <AnimatePresence mode="wait" initial={false}>
                {darkMode ? (
                  <motion.div
                    key="sun"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.15 }}
                  >
                    <Sun className="w-4 h-4 text-amber-400" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="moon"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.15 }}
                  >
                    <Moon className="w-4 h-4 text-indigo-400" />
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          </Magnetic>
        </div>
      </div>
    </motion.header>
  );
}
