import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from '@/components/i18n/translations';
import { base44 } from '@/api/base44Client';
import { 
  Home, 
  Camera, 
  BookOpen, 
  Clock,
  User,
  MessageCircle
} from 'lucide-react';

// Global theme management
const getInitialTheme = () => {
  const stored = localStorage.getItem('theme');
  if (stored && stored !== 'system') return stored;
  if (window.matchMedia('(prefers-color-scheme: dark)').matches) return 'dark';
  return 'light';
};

const applyTheme = (theme) => {
  if (theme === 'dark') {
    document.documentElement.classList.add('dark');
    document.body.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
    document.body.classList.remove('dark');
  }
};

export default function Layout({ children, currentPageName }) {
  const [currentTheme, setCurrentTheme] = useState(getInitialTheme());
  const { t, language } = useTranslation();
  
  // Load user's language preference on mount
  useEffect(() => {
    const loadUserLanguage = async () => {
      try {
        const user = await base44.auth.me();
        if (user?.language && user.language !== language) {
          localStorage.setItem('app_language', user.language);
          window.dispatchEvent(new Event('languageChange'));
        }
      } catch (error) {
        // User not logged in, use localStorage default
      }
    };
    loadUserLanguage();
  }, []);
  
  const navItems = [
    { name: t('nav_home'), icon: Home, page: 'Home' },
    { name: t('nav_scan'), icon: Camera, page: 'Analyze', isCenter: true },
    { name: t('nav_history'), icon: Clock, page: 'Progress' },
    { name: t('nav_encyclopedia'), icon: BookOpen, page: 'Database' },
    { name: t('nav_ai_chat'), icon: MessageCircle, page: 'Chat' },
  ];

  // Apply theme on mount and when it changes
  useEffect(() => {
    applyTheme(currentTheme);
    
    // Listen for theme changes from Settings
    const handleThemeChange = () => {
      const newTheme = getInitialTheme();
      setCurrentTheme(newTheme);
      applyTheme(newTheme);
    };
    
    window.addEventListener('storage', handleThemeChange);
    return () => window.removeEventListener('storage', handleThemeChange);
  }, [currentTheme]);

  return (
    <div className="min-h-screen bg-[#FAF7F2] dark:bg-[#1C1C1E] transition-colors duration-200">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Inter:wght@400;500;600&display=swap');
        
        * {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        }
        
        h1, h2, h3, h4, h5, h6 {
          font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        }
      `}</style>

      {/* Bottom Tab Navigation - Mobile */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white dark:bg-[#2C2C2E] shadow-[0_-2px_12px_rgba(0,0,0,0.06)] dark:shadow-[0_-2px_12px_rgba(0,0,0,0.3)] transition-colors duration-200">
        <div className="flex items-end justify-around px-6 pt-2 pb-4 relative">
          {navItems.map((item, index) => {
            const isActive = currentPageName === item.page;
            const Icon = item.icon;
            
            if (item.isCenter) {
              return (
                <Link 
                  key={item.name}
                  to={createPageUrl(item.page)}
                  className="flex flex-col items-center -mt-6"
                >
                  <motion.div
                    whileTap={{ scale: 0.95 }}
                    className="w-14 h-14 rounded-full bg-gradient-to-br from-[#0A7E8C] to-[#1DA2B3] flex items-center justify-center shadow-lg"
                  >
                    <Icon className="w-7 h-7 text-white" strokeWidth={2} />
                  </motion.div>
                  <span className="text-[11px] font-medium text-[#0A7E8C] dark:text-[#1DA2B3] mt-1">
                    {item.name}
                  </span>
                </Link>
              );
            }
            
            return (
              <Link 
                key={item.name}
                to={createPageUrl(item.page)}
                className="flex flex-col items-center gap-1 min-w-[48px]"
              >
                <motion.div
                  whileTap={{ scale: 0.95 }}
                  className="flex flex-col items-center"
                >
                  <Icon 
                    className={`w-6 h-6 transition-colors ${
                      isActive ? 'text-[#0A7E8C] dark:text-[#1DA2B3]' : 'text-[#B0B3B8] dark:text-gray-500'
                    }`}
                    strokeWidth={2}
                    fill={isActive ? (currentTheme === 'dark' ? '#1DA2B3' : '#0A7E8C') : 'none'}
                    fillOpacity={isActive ? 0.1 : 0}
                  />
                  <span className={`text-[11px] font-medium mt-1 transition-colors ${
                    isActive ? 'text-[#0A7E8C] dark:text-[#1DA2B3]' : 'text-[#B0B3B8] dark:text-gray-500'
                  }`}>
                    {item.name}
                  </span>
                </motion.div>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Main Content */}
      <main className="pb-24">
        {children}
      </main>
    </div>
  );
}