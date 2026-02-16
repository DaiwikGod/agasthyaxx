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
  BookOpen,
  Mail,
  User as UserIcon,
  Users,
  Baby,
  Heart,
  Bell,
  Plus,
  Edit,
  Trash2,
  Loader2
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { 
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import FitzpatrickSelector from '@/components/onboarding/FitzpatrickSelector';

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

const profileTypeConfig = {
  adult: { icon: UserIcon, label: 'Adult', color: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300' },
  pediatric: { icon: Baby, label: 'Child', color: 'bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-300' },
  elderly: { icon: Heart, label: 'Elderly', color: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300' }
};

export default function Settings() {
  const queryClient = useQueryClient();
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'system');
  const [language, setLanguage] = useState(localStorage.getItem('language') || 'en');
  const [offlineMode, setOfflineMode] = useState(localStorage.getItem('offlineMode') === 'true');
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [profileData, setProfileData] = useState({
    full_name: '',
    email: ''
  });
  const [isAddingFamilyProfile, setIsAddingFamilyProfile] = useState(false);
  const [editingFamilyProfile, setEditingFamilyProfile] = useState(null);
  const [newFamilyProfile, setNewFamilyProfile] = useState({
    display_name: '',
    fitzpatrick_type: null,
    profile_type: 'adult',
    medications: [],
    caregiver_notifications: false,
    caregiver_email: ''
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

  const { data: familyProfiles = [] } = useQuery({
    queryKey: ['family-profiles-settings'],
    queryFn: () => base44.entities.UserProfile.list('-created_date')
  });

  const createFamilyProfileMutation = useMutation({
    mutationFn: (data) => base44.entities.UserProfile.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries(['family-profiles-settings']);
      setIsAddingFamilyProfile(false);
      setNewFamilyProfile({
        display_name: '',
        fitzpatrick_type: null,
        profile_type: 'adult',
        medications: [],
        caregiver_notifications: false,
        caregiver_email: ''
      });
    }
  });

  const deleteFamilyProfileMutation = useMutation({
    mutationFn: (id) => base44.entities.UserProfile.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries(['family-profiles-settings']);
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
    
    // Apply theme immediately
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark');
      document.body.classList.add('dark');
    } else if (newTheme === 'light') {
      document.documentElement.classList.remove('dark');
      document.body.classList.remove('dark');
    } else {
      // System preference
      if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
        document.documentElement.classList.add('dark');
        document.body.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
        document.body.classList.remove('dark');
      }
    }
    
    // Trigger storage event for other components
    window.dispatchEvent(new Event('storage'));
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

  const handleCreateFamilyProfile = () => {
    if (!newFamilyProfile.display_name) return;
    createFamilyProfileMutation.mutate(newFamilyProfile);
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] dark:bg-[#171719]">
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
          <h1 className="text-[28px] font-bold text-[#2C2C2E] dark:text-[#F5F5F5] mb-2">Settings</h1>
          {user && (
            <p className="text-[#B0B3B8] dark:text-[#A1A1AA] text-[15px]">
              {user.full_name} • {user.email}
            </p>
          )}
        </motion.div>

        {/* Appearance Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white dark:bg-[#27272A] rounded-2xl p-6 mb-4 shadow-sm"
        >
          <h2 className="text-[18px] font-semibold text-[#2C2C2E] dark:text-[#F5F5F5] mb-4">Appearance</h2>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {theme === 'dark' ? (
                  <Moon className="w-5 h-5 text-[#0A7E8C]" />
                ) : (
                  <Sun className="w-5 h-5 text-[#0A7E8C]" />
                )}
                <div>
                  <p className="text-[15px] font-medium text-[#2C2C2E] dark:text-[#E5E5E7]">Theme</p>
                  <p className="text-[13px] text-[#B0B3B8] dark:text-[#A1A1AA]">Choose your preferred theme</p>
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
          className="bg-white dark:bg-[#27272A] rounded-2xl p-6 mb-4 shadow-sm"
        >
          <h2 className="text-[18px] font-semibold text-[#2C2C2E] dark:text-[#F5F5F5] mb-4">Language</h2>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Globe className="w-5 h-5 text-[#0A7E8C]" />
              <div>
                <p className="text-[15px] font-medium text-[#2C2C2E] dark:text-[#E5E5E7]">App Language</p>
                <p className="text-[13px] text-[#B0B3B8] dark:text-[#A1A1AA]">Select your preferred language</p>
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
          className="bg-white dark:bg-[#27272A] rounded-2xl p-6 mb-4 shadow-sm"
        >
          <h2 className="text-[18px] font-semibold text-[#2C2C2E] dark:text-[#F5F5F5] mb-4">Offline Mode</h2>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <WifiOff className="w-5 h-5 text-[#0A7E8C]" />
              <div>
                <p className="text-[15px] font-medium text-[#2C2C2E] dark:text-[#E5E5E7]">Enable Offline Mode</p>
                <p className="text-[13px] text-[#B0B3B8] dark:text-[#A1A1AA]">View history and queue scans</p>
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
          className="bg-white dark:bg-[#27272A] rounded-2xl p-6 mb-4 shadow-sm"
        >
          <h2 className="text-[18px] font-semibold text-[#2C2C2E] dark:text-[#F5F5F5] mb-4">Personal Information</h2>
          
          {!isEditingProfile ? (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <UserIcon className="w-5 h-5 text-[#0A7E8C]" />
                  <div>
                    <p className="text-[13px] text-[#B0B3B8] dark:text-[#A1A1AA]">Name</p>
                    <p className="text-[15px] font-medium text-[#2C2C2E] dark:text-[#E5E5E7]">
                      {user?.full_name || 'Not set'}
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-[#0A7E8C] dark:text-[#4FD1C5]" />
                  <div>
                    <p className="text-[13px] text-[#B0B3B8] dark:text-[#A1A1AA]">Email</p>
                    <p className="text-[15px] font-medium text-[#2C2C2E] dark:text-[#E5E5E7]">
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
                <label className="block text-sm font-medium text-slate-700 dark:text-[#D4D4D8] mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  value={profileData.full_name}
                  onChange={(e) => setProfileData({ ...profileData, full_name: e.target.value })}
                  className="w-full px-4 py-2 rounded-xl border border-slate-200 dark:border-[#3F3F46] bg-white dark:bg-[#27272A] text-slate-900 dark:text-[#E5E5E7]"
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
          className="bg-white dark:bg-[#27272A] rounded-2xl p-6 mb-4 shadow-sm"
        >
          <h2 className="text-[18px] font-semibold text-[#2C2C2E] dark:text-[#F5F5F5] mb-4">Help & Support</h2>
          
          <div className="space-y-3">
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

        {/* Family Profiles Section - Moved from Profiles page */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="bg-white dark:bg-[#27272A] rounded-2xl p-6 mb-4 shadow-sm"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-[18px] font-semibold text-[#2C2C2E] dark:text-[#F5F5F5]">Family Profiles</h2>
            <Dialog open={isAddingFamilyProfile} onOpenChange={setIsAddingFamilyProfile}>
              <DialogTrigger asChild>
                <Button variant="outline" size="sm">
                  <Plus className="w-4 h-4 mr-2" />
                  Add
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>Create Family Profile</DialogTitle>
                </DialogHeader>
                <div className="space-y-6 mt-4">
                  <div>
                    <Label>Name</Label>
                    <Input
                      placeholder="Enter name"
                      value={newFamilyProfile.display_name}
                      onChange={(e) => setNewFamilyProfile({ ...newFamilyProfile, display_name: e.target.value })}
                    />
                  </div>

                  <div>
                    <Label>Profile Type</Label>
                    <RadioGroup
                      value={newFamilyProfile.profile_type}
                      onValueChange={(value) => setNewFamilyProfile({ ...newFamilyProfile, profile_type: value })}
                      className="grid grid-cols-3 gap-3 mt-2"
                    >
                      {Object.entries(profileTypeConfig).map(([key, config]) => (
                        <div
                          key={key}
                          className={`
                            flex flex-col items-center p-4 rounded-xl border-2 cursor-pointer transition-all
                            ${newFamilyProfile.profile_type === key 
                              ? 'border-[#0A7E8C] dark:border-[#4FD1C5] bg-[#0A7E8C]/5 dark:bg-[#0A7E8C]/10' 
                              : 'border-slate-200 dark:border-[#3F3F46] hover:border-slate-300 dark:hover:border-[#52525B]'}
                          `}
                          onClick={() => setNewFamilyProfile({ ...newFamilyProfile, profile_type: key })}
                        >
                          <RadioGroupItem value={key} id={key} className="sr-only" />
                          <config.icon className="w-6 h-6 mb-2 text-slate-600 dark:text-[#A1A1AA]" />
                          <span className="text-sm font-medium dark:text-[#E5E5E7]">{config.label}</span>
                        </div>
                      ))}
                    </RadioGroup>
                  </div>

                  <div>
                    <Label>Skin Type</Label>
                    <FitzpatrickSelector
                      value={newFamilyProfile.fitzpatrick_type}
                      onChange={(type) => setNewFamilyProfile({ ...newFamilyProfile, fitzpatrick_type: type })}
                      showDescription={false}
                    />
                  </div>

                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#3F3F46]">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <Bell className="w-4 h-4 text-slate-600 dark:text-[#A1A1AA]" />
                        <Label className="dark:text-[#E5E5E7]">Caregiver Notifications</Label>
                      </div>
                      <Switch
                        checked={newFamilyProfile.caregiver_notifications}
                        onCheckedChange={(checked) => 
                          setNewFamilyProfile({ ...newFamilyProfile, caregiver_notifications: checked })
                        }
                      />
                    </div>
                    {newFamilyProfile.caregiver_notifications && (
                      <Input
                        placeholder="Caregiver email"
                        type="email"
                        value={newFamilyProfile.caregiver_email}
                        onChange={(e) => setNewFamilyProfile({ ...newFamilyProfile, caregiver_email: e.target.value })}
                        className="mt-2"
                      />
                    )}
                  </div>

                  <Button 
                    onClick={handleCreateFamilyProfile}
                    disabled={!newFamilyProfile.display_name || createFamilyProfileMutation.isPending}
                    className="w-full bg-[#0A7E8C] hover:bg-[#096B78]"
                  >
                    {createFamilyProfileMutation.isPending ? (
                      <Loader2 className="w-4 h-4 animate-spin mr-2" />
                    ) : null}
                    Create Profile
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          {familyProfiles.length === 0 ? (
            <p className="text-sm text-[#B0B3B8] dark:text-[#A1A1AA]">
              No family profiles yet. Add profiles to track skin health for multiple family members.
            </p>
          ) : (
            <div className="space-y-3">
              {familyProfiles.map((profile) => {
                const config = profileTypeConfig[profile.profile_type] || profileTypeConfig.adult;
                const Icon = config.icon;
                
                return (
                  <div
                    key={profile.id}
                    className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 dark:bg-[#3F3F46] border border-slate-100 dark:border-[#52525B]"
                  >
                    <div className={`w-10 h-10 rounded-lg ${config.color} flex items-center justify-center`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-[#2C2C2E] dark:text-[#E5E5E7]">
                        {profile.display_name}
                      </p>
                      <p className="text-xs text-[#B0B3B8] dark:text-[#A1A1AA]">
                        {config.label}
                        {profile.fitzpatrick_type && ` • Type ${profile.fitzpatrick_type}`}
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
                      onClick={() => deleteFamilyProfileMutation.mutate(profile.id)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                );
              })}
            </div>
          )}
        </motion.div>

        {/* Legal Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white dark:bg-[#27272A] rounded-2xl p-6 mb-4 shadow-sm"
        >
          <h2 className="text-[18px] font-semibold text-[#2C2C2E] dark:text-[#F5F5F5] mb-4">Legal</h2>
          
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
        <div className="text-center text-[13px] text-[#B0B3B8] dark:text-[#71717A] mt-8">
          AgasthyaX v1.0.0
        </div>
      </div>
    </div>
  );
}