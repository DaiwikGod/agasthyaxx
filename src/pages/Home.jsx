import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { useTranslation } from '@/components/i18n/translations';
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
  Settings as SettingsIcon
} from 'lucide-react';
import { format } from 'date-fns';

const quickActions = [
  {
    title: 'New Scan',
    icon: Camera,
    link: 'Analyze',
    gradient: 'from-[#2A9D8F] to-[#34A883]'
  },
  {
    title: 'Track Progress',
    icon: TrendingUp,
    link: 'Progress',
    gradient: 'from-[#34A883] to-[#2A9D8F]'
  }
];

export default function Home() {
  const { t } = useTranslation();
  const [userName, setUserName] = useState('there');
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

  // Fix: Fetch 10 most recent scans, ordered correctly
  const { data: recentScans = [] } = useQuery({
    queryKey: ['recent-scans'],
    queryFn: () => base44.entities.SkinAnalysis.list('-created_date', 10)
  });

  useEffect(() => {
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
    <div className="min-h-screen bg-background dark:bg-background transition-colors duration-200">
      <div className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-background dark:from-primary/5 dark:via-background dark:to-background">
        <div className="max-w-4xl mx-auto px-4 pt-8 pb-6">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h1 className="text-3xl font-bold text-foreground dark:text-foreground mb-2">
                {userName !== 'there' 
                  ? t('home.greeting', { name: userName })
                  : t('home.greetingDefault')
                }
              </h1>
              {userName === 'there' && (
                <Link to={createPageUrl('Settings')}>
                  <Button 
                    size="sm" 
                    variant="ghost"
                    className="text-muted-foreground hover:text-primary dark:hover:text-primary"
                  >
                    {t('home.completeProfile')} →
                  </Button>
                </Link>
              )}
            </div>
            <Link to={createPageUrl('Settings')}>
              <Button size="icon" variant="ghost" className="rounded-full">
                <SettingsIcon className="w-5 h-5" />
              </Button>
            </Link>
          </div>

          <div className="bg-gradient-to-r from-amber-50 to-yellow-50 dark:from-amber-950/20 dark:to-yellow-950/20 border border-amber-200 dark:border-amber-800/50 rounded-2xl p-5 mb-8">
            <div className="flex items-center gap-3 mb-2">
              <Sparkles className="w-5 h-5 text-amber-600 dark:text-amber-400" />
              <h2 className="text-xl font-semibold text-foreground dark:text-foreground">{t('home.dailyTip')}</h2>
            </div>
            <p className="text-amber-900 dark:text-amber-200">{skinTip}</p>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
        <section>
          <h2 className="text-2xl font-bold text-foreground dark:text-foreground mb-6">{t('home.quickActions')}</h2>
          <div className="grid grid-cols-2 gap-4">
            {quickActions.map((action, index) => (
              <Link key={index} to={createPageUrl(action.link)}>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`bg-gradient-to-br ${action.gradient} p-6 rounded-2xl text-white shadow-lg`}
                >
                  <action.icon className="w-8 h-8 mb-3" />
                  <h3 className="font-semibold text-lg">{t(`home.${action.title.toLowerCase().replace(' ', '')}`)}</h3>
                </motion.div>
              </Link>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-foreground dark:text-foreground mb-6">{t('home.recentActivity')}</h2>
          {recentScans.length === 0 ? (
            <div className="bg-card dark:bg-card border border-border dark:border-border rounded-2xl p-8 text-center">
              <Camera className="w-16 h-16 text-muted dark:text-muted mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-foreground dark:text-foreground mb-2">{t('home.noScans')}</h3>
              <p className="text-muted-foreground dark:text-muted-foreground mb-6">{t('home.getStarted')}</p>
              <Link to={createPageUrl('Analyze')}>
                <Button className="bg-gradient-to-r from-primary to-success text-white">
                  {t('home.startFirstScan')}
                </Button>
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {recentScans.slice(0, 5).map((scan) => (
                <Link key={scan.id} to={createPageUrl('Progress')}>
                  <motion.div
                    whileHover={{ scale: 1.01 }}
                    className="bg-card dark:bg-card border border-border dark:border-border rounded-xl p-4 flex items-center justify-between hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-lg bg-primary/10 dark:bg-primary/20 flex items-center justify-center">
                        <Activity className="w-6 h-6 text-primary dark:text-primary" />
                      </div>
                      <div>
                        <h4 className="font-medium text-foreground dark:text-foreground">
                          {scan.top_conditions?.[0]?.name || 'Skin Analysis'}
                        </h4>
                        <p className="text-sm text-muted-foreground dark:text-muted-foreground">
                          {format(new Date(scan.created_date), 'MMM d, yyyy')}
                        </p>
                      </div>
                    </div>
                    <Button size="sm" variant="outline" className="text-xs">
                      {t('home.viewDetails')}
                    </Button>
                  </motion.div>
                </Link>
              ))}
            </div>
          )}
        </section>

        <section>
          <h2 className="text-2xl font-bold text-foreground dark:text-foreground mb-6">{t('home.trustIndicators')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link to={createPageUrl('Transparency')}>
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="bg-card dark:bg-card border border-border dark:border-border rounded-xl p-5 flex items-start gap-4 hover:shadow-md transition-shadow"
              >
                <Shield className="w-6 h-6 text-primary dark:text-primary flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-foreground dark:text-foreground mb-1">{t('home.transparency')}</h3>
                  <p className="text-sm text-muted-foreground dark:text-muted-foreground">{t('home.transparencyDesc')}</p>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground dark:text-muted-foreground ml-auto" />
              </motion.div>
            </Link>

            <Link to={createPageUrl('Database')}>
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="bg-card dark:bg-card border border-border dark:border-border rounded-xl p-5 flex items-start gap-4 hover:shadow-md transition-shadow"
              >
                <BookOpen className="w-6 h-6 text-primary dark:text-primary flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-foreground dark:text-foreground mb-1">{t('home.encyclopedia')}</h3>
                  <p className="text-sm text-muted-foreground dark:text-muted-foreground">{t('home.encyclopediaDesc')}</p>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground dark:text-muted-foreground ml-auto" />
              </motion.div>
            </Link>
          </div>
        </section>

        <div className="text-center py-8 border-t border-border dark:border-border">
          <h3 className="text-2xl font-bold text-primary dark:text-primary mb-2">{t('home.footer')}</h3>
          <p className="text-sm text-muted-foreground dark:text-muted-foreground">{t('home.footerTagline')}</p>
        </div>
      </div>
    </div>
  );
}