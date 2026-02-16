import React, { useState, useEffect } from 'react';
import { Input } from '@/components/ui/input';
import { motion } from 'framer-motion';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Settings as SettingsIcon,
  Moon,
  Sun,
  Globe,
  WifiOff,
  FileText,
  Shield,
  HelpCircle,
  BookOpen,
  Mail,
  User as UserIcon
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';

const languages = [
  { code: 'en', name: 'English', nativeName: 'English' },
  { code: 'es', name: 'Spanish', nativeName: 'Español' },
  { code: 'fr', name: 'French', nativeName: 'Français' },
  { code: 'de', name: 'German', nativeName: 'Deutsch' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी' },
  { code: 'ar', name: 'Arabic', nativeName: 'العربية' },
  { code: 'zh', name: 'Chinese (Simplified)', nativeName: '简体中文' },
  { code: 'pt', name: 'Portuguese', nativeName: 'Português' },
  { code: 'ja', name: 'Japanese', nativeName: '日本語' },
  { code: 'ko', name: 'Korean', nativeName: '한국어' },
  { code: 'ru', name: 'Russian', nativeName: 'Русский' },
  { code: 'it', name: 'Italian', nativeName: 'Italiano' }
];

export default function Settings() {
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'system');
  const [language, setLanguage] = useState(localStorage.getItem('language') || 'en');
  const [offlineMode, setOfflineMode] = useState(localStorage.getItem('offlineMode') === 'true');
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [profileData, setProfileData] = useState({
    full_name: '',
    email: ''
  });

  const { data: user } = useQuery({
    queryKey: ['current-user-settings'],
    queryFn: async () => {
      try {
        return await base44.auth.me();
      } catch {
        return null;
      }
    }
  });

  useEffect(() => {
    if (user) {
      setProfileData({
        full_name: user.full_name || '',
        email: user.email || ''
      });
    }
  }, [user]);

  useEffect(() => {
    // Apply theme
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else if (theme === 'light') {
      document.documentElement.classList.remove('dark');
    } else {
      // System preference
      if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    }
  }, [theme]);

  const handleThemeChange = (newTheme) => {
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
  };

  const handleLanguageChange = (newLang) => {
    setLanguage(newLang);
    localStorage.setItem('language', newLang);
    // In a real app, this would trigger i18n language change
  };

  const handleOfflineModeChange = (enabled) => {
    setOfflineMode(enabled);
    localStorage.setItem('offlineMode', enabled.toString());
  };

  const handleStartTutorial = () => {
    localStorage.setItem('showTutorial', 'true');
    window.location.reload();
  };

  const handleSaveProfile = async () => {
    try {
      await base44.auth.updateMe(profileData);
      setIsEditingProfile(false);
      // Force refetch user data
      window.location.reload();
    } catch (error) {
      console.error('Failed to update profile:', error);
    }
  };

  const handleContactUs = () => {
    const subject = encodeURIComponent('AgasthyaX Support Request');
    const body = encodeURIComponent('Hello AgasthyaX Support Team,\n\nI need help with:\n\n');
    window.location.href = `mailto:support@agasthyax.com?subject=${subject}&body=${body}`;
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] dark:bg-[#1A1A1A]">
      <div className="max-w-2xl mx-auto px-6 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-[#0A7E8C] to-[#1DA2B3] shadow-lg mb-4">
            <SettingsIcon className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-[28px] font-bold text-[#2C2C2E] dark:text-white mb-2">Settings</h1>
          {user && (
            <p className="text-[#B0B3B8] dark:text-gray-400 text-[15px]">
              {user.full_name} • {user.email}
            </p>
          )}
        </motion.div>

        {/* Appearance Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white dark:bg-[#2C2C2E] rounded-2xl p-6 mb-4 shadow-sm"
        >
          <h2 className="text-[18px] font-semibold text-[#2C2C2E] dark:text-white mb-4">Appearance</h2>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {theme === 'dark' ? (
                  <Moon className="w-5 h-5 text-[#0A7E8C]" />
                ) : (
                  <Sun className="w-5 h-5 text-[#0A7E8C]" />
                )}
                <div>
                  <p className="text-[15px] font-medium text-[#2C2C2E] dark:text-white">Theme</p>
                  <p className="text-[13px] text-[#B0B3B8] dark:text-gray-400">Choose your preferred theme</p>
                </div>
              </div>
              <Select value={theme} onValueChange={handleThemeChange}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="light">Light</SelectItem>
                  <SelectItem value="dark">Dark</SelectItem>
                  <SelectItem value="system">System</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </motion.div>

        {/* Language Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white dark:bg-[#2C2C2E] rounded-2xl p-6 mb-4 shadow-sm"
        >
          <h2 className="text-[18px] font-semibold text-[#2C2C2E] dark:text-white mb-4">Language</h2>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Globe className="w-5 h-5 text-[#0A7E8C]" />
              <div>
                <p className="text-[15px] font-medium text-[#2C2C2E] dark:text-white">App Language</p>
                <p className="text-[13px] text-[#B0B3B8] dark:text-gray-400">Select your preferred language</p>
              </div>
            </div>
            <Select value={language} onValueChange={handleLanguageChange}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {languages.map(lang => (
                  <SelectItem key={lang.code} value={lang.code}>
                    {lang.nativeName}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </motion.div>

        {/* Offline Mode Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white dark:bg-[#2C2C2E] rounded-2xl p-6 mb-4 shadow-sm"
        >
          <h2 className="text-[18px] font-semibold text-[#2C2C2E] dark:text-white mb-4">Offline Mode</h2>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <WifiOff className="w-5 h-5 text-[#0A7E8C]" />
              <div>
                <p className="text-[15px] font-medium text-[#2C2C2E] dark:text-white">Enable Offline Mode</p>
                <p className="text-[13px] text-[#B0B3B8] dark:text-gray-400">View history and queue scans</p>
              </div>
            </div>
            <Switch checked={offlineMode} onCheckedChange={handleOfflineModeChange} />
          </div>
        </motion.div>

        {/* Profile Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="bg-white dark:bg-[#2C2C2E] rounded-2xl p-6 mb-4 shadow-sm"
        >
          <h2 className="text-[18px] font-semibold text-[#2C2C2E] dark:text-white mb-4">Personal Information</h2>
          
          {!isEditingProfile ? (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <UserIcon className="w-5 h-5 text-[#0A7E8C]" />
                  <div>
                    <p className="text-[13px] text-[#B0B3B8] dark:text-gray-400">Name</p>
                    <p className="text-[15px] font-medium text-[#2C2C2E] dark:text-white">
                      {user?.full_name || 'Not set'}
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-[#0A7E8C]" />
                  <div>
                    <p className="text-[13px] text-[#B0B3B8] dark:text-gray-400">Email</p>
                    <p className="text-[15px] font-medium text-[#2C2C2E] dark:text-white">
                      {user?.email || 'Not set'}
                    </p>
                  </div>
                </div>
              </div>
              <Button
                variant="outline"
                className="w-full"
                onClick={() => setIsEditingProfile(true)}
              >
                Edit Information
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-gray-300 mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  value={profileData.full_name}
                  onChange={(e) => setProfileData({ ...profileData, full_name: e.target.value })}
                  className="w-full px-4 py-2 rounded-xl border border-slate-200 dark:border-gray-700 bg-white dark:bg-[#1A1A1A] text-slate-900 dark:text-white"
                  placeholder="Your name"
                />
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => setIsEditingProfile(false)}
                >
                  Cancel
                </Button>
                <Button
                  className="flex-1 bg-[#0A7E8C] hover:bg-[#096B78]"
                  onClick={handleSaveProfile}
                >
                  Save Changes
                </Button>
              </div>
            </div>
          )}
        </motion.div>

        {/* Tutorial Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white dark:bg-[#2C2C2E] rounded-2xl p-6 mb-4 shadow-sm"
        >
          <h2 className="text-[18px] font-semibold text-[#2C2C2E] dark:text-white mb-4">Help & Support</h2>
          
          <div className="space-y-3">
            <Button
              variant="outline"
              className="w-full justify-start"
              onClick={handleStartTutorial}
            >
              <HelpCircle className="w-5 h-5 mr-3 text-[#0A7E8C]" />
              <span className="text-[15px]">Replay Tutorial</span>
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start"
              onClick={handleContactUs}
            >
              <Mail className="w-5 h-5 mr-3 text-[#0A7E8C]" />
              <span className="text-[15px]">Contact Us</span>
            </Button>
          </div>
        </motion.div>

        {/* Legal Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white dark:bg-[#2C2C2E] rounded-2xl p-6 mb-4 shadow-sm"
        >
          <h2 className="text-[18px] font-semibold text-[#2C2C2E] dark:text-white mb-4">Legal</h2>
          
          <div className="space-y-3">
            <Link to={createPageUrl('Privacy')}>
              <Button variant="outline" className="w-full justify-start">
                <Shield className="w-5 h-5 mr-3 text-[#0A7E8C]" />
                <span className="text-[15px]">Privacy Policy</span>
              </Button>
            </Link>
            <Link to={createPageUrl('Terms')}>
              <Button variant="outline" className="w-full justify-start">
                <FileText className="w-5 h-5 mr-3 text-[#0A7E8C]" />
                <span className="text-[15px]">Terms of Service</span>
              </Button>
            </Link>
            <Link to={createPageUrl('Transparency')}>
              <Button variant="outline" className="w-full justify-start">
                <BookOpen className="w-5 h-5 mr-3 text-[#0A7E8C]" />
                <span className="text-[15px]">AI Transparency & Studies</span>
              </Button>
            </Link>
          </div>
        </motion.div>

        {/* App Version */}
        <div className="text-center text-[13px] text-[#B0B3B8] dark:text-gray-400 mt-8">
          AgasthyaX v1.0.0
        </div>
      </div>
    </div>
  );
}