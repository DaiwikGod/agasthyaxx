import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { base44 } from '@/api/base44Client';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useTranslation } from '@/components/i18n/translations';
import { Button } from '@/components/ui/button';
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
} from '@/components/ui/alert-dialog';
import { 
  Camera, 
  TrendingUp, 
  BookOpen, 
  Shield, 
  Brain,
  ArrowRight,
  Droplet,
  Activity,
  ChevronRight,
  Sparkles,
  Settings as SettingsIcon,
  Trash2
} from 'lucide-react';
import { format } from 'date-fns';



const learnCards = [];

export default function Home() {
  const { t } = useTranslation();
  const [userName, setUserName] = useState('there');
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const queryClient = useQueryClient();
  
  const quickActions = [
    {
      title: t('home_new_scan'),
      icon: Camera,
      link: 'Analyze',
      gradient: 'from-[#0A7E8C] to-[#1DA2B3]'
    },
    {
      title: t('home_track_progress'),
      icon: TrendingUp,
      link: 'Progress',
      gradient: 'from-[#6DBB8A] to-[#5AA878]'
    }
  ];
  
  const importantTips = [
    "Your skin renews itself every 28 days. Stay consistent with your skincare routine!",
    "Apply sunscreen daily, even on cloudy days. UV rays can penetrate clouds and cause skin damage.",
    "Stay hydrated! Drinking 8 glasses of water daily helps maintain skin elasticity and health.",
    "Avoid touching your face frequently to reduce bacteria transfer and breakouts.",
    "Get 7-9 hours of sleep nightly. Your skin repairs itself during deep sleep cycles.",
    "Moisturize within 3 minutes after showering to lock in hydration.",
    "Check your skin monthly for new or changing moles using the ABCDE rule.",
    "Avoid hot showers as they strip natural oils. Use lukewarm water instead.",
    "Eat foods rich in omega-3s, vitamins C and E for healthy skin from within.",
    "Change pillowcases weekly to reduce acne-causing bacteria buildup."
  ];
  
  const [skinTip] = useState(() => {
    const randomIndex = Math.floor(Math.random() * importantTips.length);
    return importantTips[randomIndex];
  });

  const { data: user } = useQuery({
    queryKey: ['current-user'],
    queryFn: async () => {
      try {
        return await base44.auth.me();
      } catch {
        return null;
      }
    }
  });

  const { data: userProfile } = useQuery({
    queryKey: ['user-profile-home'],
    queryFn: async () => {
      const profiles = await base44.entities.UserProfile.filter({ parent_user_id: null }, '-created_date', 1);
      return profiles[0] || null;
    }
  });

  const { data: recentScans = [] } = useQuery({
    queryKey: ['recent-scans'],
    queryFn: () => base44.entities.SkinAnalysis.list('-created_date', 5)
  });

  const deleteAllMutation = useMutation({
    mutationFn: async () => {
      const user = await base44.auth.me();
      const allScans = await base44.entities.SkinAnalysis.filter({ created_by: user.email });
      await Promise.all(allScans.map(scan => base44.entities.SkinAnalysis.delete(scan.id)));
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['recent-scans']);
      setShowDeleteDialog(false);
    }
  });

  useEffect(() => {
    // First try to get name from UserProfile (Settings), then fall back to User auth
    if (userProfile?.display_name) {
      const firstName = userProfile.display_name.split(' ')[0];
      setUserName(firstName);
    } else if (user?.full_name) {
      const firstName = user.full_name.split(' ')[0];
      setUserName(firstName);
    } else {
      setUserName('there');
    }
  }, [user, userProfile]);



  return (
    <div className="min-h-screen bg-[#FAF7F2] dark:bg-[#1C1C1E] transition-colors duration-200">
      {/* Hero Header with Gradient */}
      <div className="relative bg-gradient-to-br from-[#0A7E8C] to-[#1DA2B3] dark:from-[#096B78] dark:to-[#0A7E8C] pb-32 pt-12 px-6 overflow-hidden">
        {/* Settings Button - Top Right */}
        <Link to={createPageUrl('Settings')} className="absolute top-4 right-4 z-20">
          <motion.button
            whileTap={{ scale: 0.95 }}
            className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-white/30 transition-colors"
          >
            <SettingsIcon className="w-5 h-5 text-white" />
          </motion.button>
        </Link>

        {/* Decorative wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path d="M0,64 C240,96 480,96 720,64 C960,32 1200,32 1440,64 L1440,120 L0,120 Z" fill="#FAF7F2"/>
          </svg>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative z-10"
        >
          <h1 className="text-white text-[28px] font-bold mb-2">
            {userName !== 'there' ? `${t('home_greeting')}, ${userName}, ${t('home_welcome')}` : t('home_greeting_default')}
          </h1>
          <p className="text-white/90 text-[15px] leading-[1.5]">
            {!userProfile?.display_name && !user?.full_name ? 
              'Complete your profile in Settings to get started' : 
              'How\'s your skin today?'}
          </p>

          {/* Daily Tip Card */}
          <div className="mt-6 bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/20">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
                <Droplet className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-white/70 text-[13px] font-medium mb-1">Important Tips</p>
                <p className="text-white text-[15px] leading-[1.5]">{skinTip}</p>
              </div>
            </div>
          </div>


        </motion.div>
      </div>

      {/* Main Content */}
      <div className="px-6 -mt-16 relative z-20">
        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-2 gap-4 mb-8"
        >
          {quickActions.map((action, index) => (
            <Link key={index} to={createPageUrl(action.link)}>
              <motion.div
                whileTap={{ scale: 0.97 }}
                className="bg-white dark:bg-[#2C2C2E] rounded-2xl p-5 shadow-[0_2px_12px_rgba(0,0,0,0.06)] dark:shadow-[0_2px_12px_rgba(0,0,0,0.3)] hover:shadow-[0_4px_16px_rgba(0,0,0,0.1)] transition-all duration-200"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${action.gradient} flex items-center justify-center mb-3 mx-auto`}>
                  <action.icon className="w-6 h-6 text-white" strokeWidth={2} />
                </div>
                <p className="text-[#2C2C2E] dark:text-white text-[13px] font-semibold text-center leading-tight">
                  {action.title}
                </p>
              </motion.div>
            </Link>
          ))}
        </motion.div>

        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-[#2C2C2E] dark:text-white text-[22px] font-bold">{t('home_recent_activity')}</h2>
            <div className="flex items-center gap-2">
              {recentScans.length > 0 && (
                <>
                  <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
                    <AlertDialogTrigger asChild>
                      <Button variant="ghost" size="sm" className="text-[#E8735A] hover:text-[#D96651] hover:bg-[#E8735A]/10 text-[13px] font-medium">
                        <Trash2 className="w-4 h-4 mr-1" />
                        Clear All
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent className="bg-white dark:bg-[#2C2C2E] border-slate-200 dark:border-[#3F3F46]">
                      <AlertDialogHeader>
                        <AlertDialogTitle className="text-[#2C2C2E] dark:text-white">Delete all recent activity?</AlertDialogTitle>
                        <AlertDialogDescription className="text-[#B0B3B8] dark:text-gray-400">
                          This will permanently delete all your scan history and results. This action cannot be undone.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel className="dark:bg-[#3F3F46] dark:text-white dark:hover:bg-[#4F4F56]">Cancel</AlertDialogCancel>
                        <AlertDialogAction 
                          onClick={() => deleteAllMutation.mutate()}
                          disabled={deleteAllMutation.isPending}
                          className="bg-[#E8735A] hover:bg-[#D96651] text-white"
                        >
                          {deleteAllMutation.isPending ? 'Deleting...' : 'Delete All'}
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                  <Link to={createPageUrl('Progress')}>
                    <Button variant="ghost" size="sm" className="text-[#0A7E8C] text-[13px] font-medium">
                      View All
                      <ChevronRight className="w-4 h-4 ml-1" />
                    </Button>
                  </Link>
                </>
              )}
            </div>
          </div>

          {recentScans.length === 0 ? (
            <div className="bg-white dark:bg-[#2C2C2E] rounded-2xl p-8 shadow-[0_2px_12px_rgba(0,0,0,0.06)] dark:shadow-[0_2px_12px_rgba(0,0,0,0.3)] text-center transition-colors duration-200">
              <div className="w-16 h-16 rounded-full bg-[#0A7E8C]/10 flex items-center justify-center mx-auto mb-4">
                <Camera className="w-8 h-8 text-[#0A7E8C]" />
              </div>
              <h3 className="text-[#2C2C2E] dark:text-white text-[18px] font-semibold mb-2">{t('home_no_scans')}</h3>
              <p className="text-[#B0B3B8] dark:text-gray-400 text-[15px] mb-6 leading-[1.5]">
                {t('home_no_scans_desc')}
              </p>
              <Link to={createPageUrl('Analyze')}>
                <Button className="bg-[#0A7E8C] hover:bg-[#096B78] text-white rounded-xl h-12 px-6">
                  <Camera className="w-5 h-5 mr-2" />
                  {t('home_get_started')}
                </Button>
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {recentScans.map((scan, index) => (
                <Link key={scan.id} to={createPageUrl('Progress')}>
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + index * 0.05 }}
                    whileTap={{ scale: 0.98 }}
                    className="bg-white dark:bg-[#2C2C2E] rounded-2xl p-5 shadow-[0_2px_12px_rgba(0,0,0,0.06)] dark:shadow-[0_2px_12px_rgba(0,0,0,0.3)] hover:shadow-[0_4px_16px_rgba(0,0,0,0.1)] transition-all duration-200"
                  >
                    <div className="flex items-center gap-4">
                      {scan.image_url && (
                        <img 
                          src={scan.image_url} 
                          alt="Scan" 
                          className="w-16 h-16 rounded-xl object-cover"
                        />
                      )}
                      <div className="flex-1">
                        <h3 className="text-[#0A7E8C] dark:text-[#1DA2B3] text-[15px] font-semibold mb-1">
                          {scan.top_conditions?.[0]?.name || 'Analysis Complete'}
                        </h3>
                        {scan.top_conditions?.[0]?.confidence && (
                          <p className="text-[#B0B3B8] dark:text-gray-400 text-[13px] mb-1">
                            {scan.top_conditions[0].confidence}% confidence
                          </p>
                        )}
                        <p className="text-[#B0B3B8] dark:text-gray-400 text-[13px]">
                          {format(new Date(scan.created_date), 'MMM d, yyyy')}
                        </p>
                      </div>
                      <ChevronRight className="w-5 h-5 text-[#B0B3B8] dark:text-gray-500" />
                    </div>
                  </motion.div>
                </Link>
              ))}
            </div>
          )}
        </motion.div>



        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="grid grid-cols-2 gap-4 mb-8"
        >
          <Link to={createPageUrl('Transparency')}>
            <div className="bg-white dark:bg-[#2C2C2E] rounded-2xl p-5 shadow-[0_2px_12px_rgba(0,0,0,0.06)] dark:shadow-[0_2px_12px_rgba(0,0,0,0.3)] transition-colors duration-200">
              <Brain className="w-10 h-10 text-[#0A7E8C] dark:text-[#1DA2B3] mb-3" strokeWidth={2} />
              <h3 className="text-[#2C2C2E] dark:text-white text-[15px] font-semibold mb-1">{t('home_ai_transparency')}</h3>
              <p className="text-[#B0B3B8] dark:text-gray-400 text-[13px] leading-[1.5]">
                {t('home_ai_transparency_desc')}
              </p>
            </div>
          </Link>
          <Link to={createPageUrl('Database')}>
            <div className="bg-white dark:bg-[#2C2C2E] rounded-2xl p-5 shadow-[0_2px_12px_rgba(0,0,0,0.06)] dark:shadow-[0_2px_12px_rgba(0,0,0,0.3)] transition-colors duration-200">
              <BookOpen className="w-10 h-10 text-[#0A7E8C] dark:text-[#1DA2B3] mb-3" strokeWidth={2} />
              <h3 className="text-[#2C2C2E] dark:text-white text-[15px] font-semibold mb-1">{t('home_condition_encyclopedia')}</h3>
              <p className="text-[#B0B3B8] dark:text-gray-400 text-[13px] leading-[1.5]">
                {t('home_condition_encyclopedia_desc')}
              </p>
            </div>
          </Link>
        </motion.div>

        {/* Brand Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-center pb-8"
        >
          <div className="flex items-center justify-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#0A7E8C] to-[#1DA2B3] flex items-center justify-center">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <span className="text-[#2C2C2E] dark:text-white text-[18px] font-bold">AgasthyaX</span>
          </div>
          <p className="text-[#B0B3B8] dark:text-gray-400 text-[13px]">
            {t('home_tagline')}
          </p>
        </motion.div>
      </div>
    </div>
  );
}