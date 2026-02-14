import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { base44 } from '@/api/base44Client';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { 
  Settings as SettingsIcon,
  Shield,
  Globe,
  Accessibility,
  Eye,
  Volume2,
  Type,
  Contrast,
  Trash2,
  Download,
  AlertTriangle,
  CheckCircle,
  Loader2
} from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

const languages = [
  { code: 'en', label: 'English' },
  { code: 'es', label: 'Español' },
  { code: 'fr', label: 'Français' },
  { code: 'de', label: 'Deutsch' },
  { code: 'zh', label: '中文' },
  { code: 'ja', label: '日本語' },
  { code: 'ko', label: '한국어' },
  { code: 'pt', label: 'Português' },
  { code: 'ar', label: 'العربية' },
  { code: 'hi', label: 'हिन्दी' }
];

export default function Settings() {
  const [settings, setSettings] = useState({
    language: 'en',
    privacy: {
      store_locally_only: false,
      cloud_backup: true,
      share_for_ai_improvement: false,
      share_with_providers: false
    },
    accessibility: {
      high_contrast: false,
      large_text: false,
      voice_enabled: false,
      simple_mode: false
    }
  });

  const queryClient = useQueryClient();

  const { data: userProfile } = useQuery({
    queryKey: ['user-profile-settings'],
    queryFn: async () => {
      const profiles = await base44.entities.UserProfile.filter({}, '-created_date', 1);
      return profiles[0] || null;
    }
  });

  useEffect(() => {
    if (userProfile) {
      setSettings(prev => ({
        ...prev,
        language: userProfile.language || 'en',
        privacy: userProfile.privacy_settings || prev.privacy,
        accessibility: userProfile.accessibility_settings || prev.accessibility
      }));
    }
  }, [userProfile]);

  const saveMutation = useMutation({
    mutationFn: async (newSettings) => {
      if (userProfile) {
        return await base44.entities.UserProfile.update(userProfile.id, {
          language: newSettings.language,
          privacy_settings: newSettings.privacy,
          accessibility_settings: newSettings.accessibility
        });
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['user-profile-settings']);
    }
  });

  const updateSetting = (category, key, value) => {
    const newSettings = {
      ...settings,
      [category]: typeof settings[category] === 'object' 
        ? { ...settings[category], [key]: value }
        : value
    };
    setSettings(newSettings);
    saveMutation.mutate(newSettings);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-2xl mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-slate-700 to-slate-800 shadow-lg mb-4">
            <SettingsIcon className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Settings</h1>
          <p className="text-slate-600">
            Customize your experience and privacy preferences
          </p>
        </motion.div>

        <div className="space-y-6">
          {/* Language */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl p-6 border border-slate-100"
          >
            <div className="flex items-center gap-3 mb-4">
              <Globe className="w-5 h-5 text-blue-600" />
              <h2 className="text-lg font-semibold text-slate-800">Language</h2>
            </div>
            <RadioGroup
              value={settings.language}
              onValueChange={(value) => {
                setSettings({ ...settings, language: value });
                saveMutation.mutate({ ...settings, language: value });
              }}
              className="grid grid-cols-2 md:grid-cols-5 gap-2"
            >
              {languages.map((lang) => (
                <div
                  key={lang.code}
                  className={`
                    flex items-center justify-center p-3 rounded-lg border cursor-pointer transition-all
                    ${settings.language === lang.code 
                      ? 'border-blue-500 bg-blue-50' 
                      : 'border-slate-200 hover:border-slate-300'}
                  `}
                  onClick={() => {
                    setSettings({ ...settings, language: lang.code });
                    saveMutation.mutate({ ...settings, language: lang.code });
                  }}
                >
                  <RadioGroupItem value={lang.code} id={lang.code} className="sr-only" />
                  <span className="text-sm font-medium">{lang.label}</span>
                </div>
              ))}
            </RadioGroup>
          </motion.div>

          {/* Accessibility */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-2xl p-6 border border-slate-100"
          >
            <div className="flex items-center gap-3 mb-4">
              <Accessibility className="w-5 h-5 text-purple-600" />
              <h2 className="text-lg font-semibold text-slate-800">Accessibility</h2>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 rounded-lg bg-slate-50">
                <div className="flex items-center gap-3">
                  <Contrast className="w-5 h-5 text-slate-600" />
                  <div>
                    <Label className="font-medium">High Contrast Mode</Label>
                    <p className="text-xs text-slate-500">Increase visual contrast</p>
                  </div>
                </div>
                <Switch
                  checked={settings.accessibility.high_contrast}
                  onCheckedChange={(checked) => updateSetting('accessibility', 'high_contrast', checked)}
                />
              </div>

              <div className="flex items-center justify-between p-3 rounded-lg bg-slate-50">
                <div className="flex items-center gap-3">
                  <Type className="w-5 h-5 text-slate-600" />
                  <div>
                    <Label className="font-medium">Large Text</Label>
                    <p className="text-xs text-slate-500">Increase font size throughout</p>
                  </div>
                </div>
                <Switch
                  checked={settings.accessibility.large_text}
                  onCheckedChange={(checked) => updateSetting('accessibility', 'large_text', checked)}
                />
              </div>

              <div className="flex items-center justify-between p-3 rounded-lg bg-slate-50">
                <div className="flex items-center gap-3">
                  <Volume2 className="w-5 h-5 text-slate-600" />
                  <div>
                    <Label className="font-medium">Voice Input/Output</Label>
                    <p className="text-xs text-slate-500">Speak symptoms and hear results</p>
                  </div>
                </div>
                <Switch
                  checked={settings.accessibility.voice_enabled}
                  onCheckedChange={(checked) => updateSetting('accessibility', 'voice_enabled', checked)}
                />
              </div>

              <div className="flex items-center justify-between p-3 rounded-lg bg-slate-50">
                <div className="flex items-center gap-3">
                  <Eye className="w-5 h-5 text-slate-600" />
                  <div>
                    <Label className="font-medium">Simple Mode</Label>
                    <p className="text-xs text-slate-500">Use everyday language instead of medical terms</p>
                  </div>
                </div>
                <Switch
                  checked={settings.accessibility.simple_mode}
                  onCheckedChange={(checked) => updateSetting('accessibility', 'simple_mode', checked)}
                />
              </div>
            </div>
          </motion.div>

          {/* Privacy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-2xl p-6 border border-slate-100"
          >
            <div className="flex items-center gap-3 mb-4">
              <Shield className="w-5 h-5 text-emerald-600" />
              <h2 className="text-lg font-semibold text-slate-800">Privacy & Data</h2>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 rounded-lg bg-slate-50">
                <div>
                  <Label className="font-medium">Store Locally Only</Label>
                  <p className="text-xs text-slate-500">Keep all data on your device</p>
                </div>
                <Switch
                  checked={settings.privacy.store_locally_only}
                  onCheckedChange={(checked) => updateSetting('privacy', 'store_locally_only', checked)}
                />
              </div>

              <div className="flex items-center justify-between p-3 rounded-lg bg-slate-50">
                <div>
                  <Label className="font-medium">Cloud Backup</Label>
                  <p className="text-xs text-slate-500">Encrypted backup of your data</p>
                </div>
                <Switch
                  checked={settings.privacy.cloud_backup}
                  onCheckedChange={(checked) => updateSetting('privacy', 'cloud_backup', checked)}
                  disabled={settings.privacy.store_locally_only}
                />
              </div>

              <div className="flex items-center justify-between p-3 rounded-lg bg-emerald-50 border border-emerald-100">
                <div>
                  <Label className="font-medium text-emerald-800">Help Improve AI</Label>
                  <p className="text-xs text-emerald-600">Share anonymized images for training</p>
                </div>
                <Switch
                  checked={settings.privacy.share_for_ai_improvement}
                  onCheckedChange={(checked) => updateSetting('privacy', 'share_for_ai_improvement', checked)}
                />
              </div>

              <div className="flex items-center justify-between p-3 rounded-lg bg-slate-50">
                <div>
                  <Label className="font-medium">Share with Providers</Label>
                  <p className="text-xs text-slate-500">Allow sharing reports with doctors</p>
                </div>
                <Switch
                  checked={settings.privacy.share_with_providers}
                  onCheckedChange={(checked) => updateSetting('privacy', 'share_with_providers', checked)}
                />
              </div>
            </div>
          </motion.div>

          {/* Data Management */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-2xl p-6 border border-slate-100"
          >
            <h2 className="text-lg font-semibold text-slate-800 mb-4">Data Management</h2>
            <div className="space-y-3">
              <Button variant="outline" className="w-full justify-start">
                <Download className="w-4 h-4 mr-2" />
                Export All My Data
              </Button>
              
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button variant="outline" className="w-full justify-start text-red-600 hover:bg-red-50">
                    <Trash2 className="w-4 h-4 mr-2" />
                    Delete All My Data
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle className="flex items-center gap-2">
                      <AlertTriangle className="w-5 h-5 text-red-600" />
                      Delete All Data
                    </AlertDialogTitle>
                    <AlertDialogDescription>
                      This will permanently delete all your skin analyses, progress photos, 
                      and profile information. This action cannot be undone.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction className="bg-red-600 hover:bg-red-700">
                      Delete Everything
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          </motion.div>

          {/* Save Indicator */}
          {saveMutation.isPending && (
            <div className="fixed bottom-24 md:bottom-8 right-4 bg-slate-800 text-white px-4 py-2 rounded-full flex items-center gap-2 shadow-lg">
              <Loader2 className="w-4 h-4 animate-spin" />
              Saving...
            </div>
          )}
          {saveMutation.isSuccess && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="fixed bottom-24 md:bottom-8 right-4 bg-emerald-600 text-white px-4 py-2 rounded-full flex items-center gap-2 shadow-lg"
            >
              <CheckCircle className="w-4 h-4" />
              Saved
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}