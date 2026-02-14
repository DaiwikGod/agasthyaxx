import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Home, 
  Camera, 
  BookOpen, 
  TrendingUp, 
  Menu, 
  X,
  Sparkles,
  Users,
  Brain,
  Settings
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const navItems = [
  { name: 'Home', icon: Home, page: 'Home' },
  { name: 'Analyze', icon: Camera, page: 'Analyze' },
  { name: 'Database', icon: BookOpen, page: 'Database' },
  { name: 'Progress', icon: TrendingUp, page: 'Progress' },
];

const secondaryNavItems = [
  { name: 'Profiles', page: 'Profiles' },
  { name: 'Transparency', page: 'Transparency' },
];

export default function Layout({ children, currentPageName }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Desktop Navigation */}
      <nav className="hidden md:block fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <Link to={createPageUrl('Home')} className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-teal-500 to-emerald-500 flex items-center justify-center shadow-lg shadow-teal-200">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-xl text-slate-800">DermAI</span>
            </Link>

            <div className="flex items-center gap-1">
              {navItems.map((item) => {
                const isActive = currentPageName === item.page;
                return (
                  <Link key={item.name} to={createPageUrl(item.page)}>
                    <Button
                      variant="ghost"
                      className={`relative rounded-full px-4 ${
                        isActive 
                          ? 'text-teal-700' 
                          : 'text-slate-600 hover:text-slate-800'
                      }`}
                    >
                      <item.icon className="w-4 h-4 mr-2" />
                      {item.name}
                      {isActive && (
                        <motion.div
                          layoutId="nav-indicator"
                          className="absolute inset-0 bg-teal-100 rounded-full -z-10"
                        />
                      )}
                    </Button>
                  </Link>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <Link to={createPageUrl('Profiles')}>
                <Button variant="ghost" size="icon" className="rounded-full">
                  <Users className="w-4 h-4" />
                </Button>
              </Link>
              <Link to={createPageUrl('Analyze')}>
                <Button className="bg-teal-600 hover:bg-teal-700 rounded-full shadow-lg shadow-teal-200">
                  <Camera className="w-4 h-4 mr-2" />
                  Start Scan
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Navigation */}
      <nav className="md:hidden fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-100">
        <div className="flex items-center justify-between h-14 px-4">
          <Link to={createPageUrl('Home')} className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-teal-500 to-emerald-500 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-lg text-slate-800">DermAI</span>
          </Link>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="bg-white border-b border-slate-100"
            >
              <div className="p-4 space-y-1">
                {navItems.map((item) => {
                  const isActive = currentPageName === item.page;
                  return (
                    <Link 
                      key={item.name} 
                      to={createPageUrl(item.page)}
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <div className={`flex items-center gap-3 p-3 rounded-xl transition-colors ${
                        isActive 
                          ? 'bg-teal-50 text-teal-700' 
                          : 'text-slate-600 hover:bg-slate-50'
                      }`}>
                        <item.icon className="w-5 h-5" />
                        <span className="font-medium">{item.name}</span>
                      </div>
                    </Link>
                  );
                })}
                <div className="border-t border-slate-100 pt-2 mt-2">
                  <Link 
                    to={createPageUrl('Profiles')}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <div className={`flex items-center gap-3 p-3 rounded-xl transition-colors ${
                      currentPageName === 'Profiles' 
                        ? 'bg-teal-50 text-teal-700' 
                        : 'text-slate-600 hover:bg-slate-50'
                    }`}>
                      <Users className="w-5 h-5" />
                      <span className="font-medium">Family Profiles</span>
                    </div>
                  </Link>
                  <Link 
                    to={createPageUrl('Transparency')}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <div className={`flex items-center gap-3 p-3 rounded-xl transition-colors ${
                      currentPageName === 'Transparency' 
                        ? 'bg-teal-50 text-teal-700' 
                        : 'text-slate-600 hover:bg-slate-50'
                    }`}>
                      <Brain className="w-5 h-5" />
                      <span className="font-medium">How AI Works</span>
                    </div>
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-t border-slate-100">
        <div className="flex items-center justify-around h-16 px-2">
          {navItems.map((item) => {
            const isActive = currentPageName === item.page;
            return (
              <Link 
                key={item.name} 
                to={createPageUrl(item.page)}
                className="flex-1"
              >
                <div className={`flex flex-col items-center gap-1 py-2 ${
                  isActive ? 'text-teal-600' : 'text-slate-500'
                }`}>
                  <div className={`p-1.5 rounded-xl transition-colors ${
                    isActive ? 'bg-teal-100' : ''
                  }`}>
                    <item.icon className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-medium">{item.name}</span>
                </div>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Main Content */}
      <main className="pt-16 md:pt-16 pb-20 md:pb-0">
        {children}
      </main>
    </div>
  );
}