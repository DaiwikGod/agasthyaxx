import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { 
  Camera, 
  TrendingUp, 
  BookOpen, 
  Shield, 
  Brain,
  ArrowRight,
  Sun,
  Droplet,
  Activity,
  ChevronRight,
  Sparkles
} from 'lucide-react';
import { format } from 'date-fns';

const quickActions = [
  {
    title: 'New Scan',
    icon: Camera,
    link: 'Analyze',
    gradient: 'from-[#0A7E8C] to-[#1DA2B3]'
  },
  {
    title: 'Track Progress',
    icon: TrendingUp,
    link: 'Progress',
    gradient: 'from-[#6DBB8A] to-[#5AA878]'
  },
  {
    title: 'Ask a Symptom',
    icon: Activity,
    link: 'Analyze',
    gradient: 'from-[#E8735A] to-[#D96651]'
  }
];

const learnCards = [
  {
    title: 'Understanding Eczema',
    description: 'Learn to identify and manage atopic dermatitis',
    gradient: 'from-blue-400 to-indigo-500',
    link: 'Database'
  },
  {
    title: 'Sun Safety Quiz',
    description: 'Test your UV protection knowledge',
    gradient: 'from-amber-400 to-orange-500',
    link: 'Education'
  },
  {
    title: 'Skin Type Guide',
    description: 'Discover your Fitzpatrick classification',
    gradient: 'from-purple-400 to-pink-500',
    link: 'Profiles'
  }
];

export default function Home() {
  const [userName, setUserName] = useState('Guest');
  const [uvIndex] = useState(Math.floor(Math.random() * 11) + 1);
  const [skinTip] = useState("Your skin renews itself every 28 days. Stay consistent with your skincare routine!");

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

  const { data: recentScans = [] } = useQuery({
    queryKey: ['recent-scans'],
    queryFn: () => base44.entities.SkinAnalysis.list('-created_date', 5)
  });

  useEffect(() => {
    if (user?.full_name) {
      const firstName = user.full_name.split(' ')[0];
      setUserName(firstName);
    }
  }, [user]);

  const getUvColor = () => {
    if (uvIndex <= 2) return 'bg-emerald-100 text-emerald-700';
    if (uvIndex <= 5) return 'bg-yellow-100 text-yellow-700';
    if (uvIndex <= 7) return 'bg-orange-100 text-orange-700';
    return 'bg-red-100 text-red-700';
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2]">
      {/* Hero Header with Gradient */}
      <div className="relative bg-gradient-to-br from-[#0A7E8C] to-[#1DA2B3] pb-32 pt-12 px-6 overflow-hidden">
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
            Hi, {userName}
          </h1>
          <p className="text-white/90 text-[15px] leading-[1.5]">
            How's your skin today?
          </p>

          {/* Daily Tip Card */}
          <div className="mt-6 bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/20">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
                <Droplet className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-white/70 text-[13px] font-medium mb-1">Daily Skin Tip</p>
                <p className="text-white text-[15px] leading-[1.5]">{skinTip}</p>
              </div>
            </div>
          </div>

          {/* UV Index */}
          <div className="mt-4 flex items-center gap-3">
            <Sun className="w-5 h-5 text-amber-300" />
            <span className="text-white/90 text-[13px] font-medium">UV Index Today:</span>
            <span className={`px-3 py-1 rounded-full text-[13px] font-semibold ${getUvColor()}`}>
              {uvIndex} {uvIndex <= 2 ? 'Low' : uvIndex <= 5 ? 'Moderate' : uvIndex <= 7 ? 'High' : 'Very High'}
            </span>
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
          className="grid grid-cols-3 gap-4 mb-8"
        >
          {quickActions.map((action, index) => (
            <Link key={index} to={createPageUrl(action.link)}>
              <motion.div
                whileTap={{ scale: 0.97 }}
                className="bg-white rounded-2xl p-5 shadow-[0_2px_12px_rgba(0,0,0,0.06)] hover:shadow-[0_4px_16px_rgba(0,0,0,0.1)] transition-shadow"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${action.gradient} flex items-center justify-center mb-3 mx-auto`}>
                  <action.icon className="w-6 h-6 text-white" strokeWidth={2} />
                </div>
                <p className="text-[#2C2C2E] text-[13px] font-semibold text-center leading-tight">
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
            <h2 className="text-[#2C2C2E] text-[22px] font-bold">Recent Activity</h2>
            {recentScans.length > 0 && (
              <Link to={createPageUrl('Progress')}>
                <Button variant="ghost" size="sm" className="text-[#0A7E8C] text-[13px] font-medium">
                  View All
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              </Link>
            )}
          </div>

          {recentScans.length === 0 ? (
            <div className="bg-white rounded-2xl p-8 shadow-[0_2px_12px_rgba(0,0,0,0.06)] text-center">
              <div className="w-16 h-16 rounded-full bg-[#0A7E8C]/10 flex items-center justify-center mx-auto mb-4">
                <Camera className="w-8 h-8 text-[#0A7E8C]" />
              </div>
              <h3 className="text-[#2C2C2E] text-[18px] font-semibold mb-2">No scans yet</h3>
              <p className="text-[#B0B3B8] text-[15px] mb-6 leading-[1.5]">
                Start your skin health journey with your first AI analysis
              </p>
              <Link to={createPageUrl('Analyze')}>
                <Button className="bg-[#0A7E8C] hover:bg-[#096B78] text-white rounded-xl h-12 px-6">
                  <Camera className="w-5 h-5 mr-2" />
                  Take Your First Scan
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
                    className="bg-white rounded-2xl p-5 shadow-[0_2px_12px_rgba(0,0,0,0.06)] hover:shadow-[0_4px_16px_rgba(0,0,0,0.1)] transition-shadow"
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
                        <h3 className="text-[#0A7E8C] text-[15px] font-semibold mb-1">
                          {scan.top_conditions?.[0]?.name || 'Analysis Complete'}
                        </h3>
                        {scan.top_conditions?.[0]?.confidence && (
                          <p className="text-[#B0B3B8] text-[13px] mb-1">
                            {scan.top_conditions[0].confidence}% confidence
                          </p>
                        )}
                        <p className="text-[#B0B3B8] text-[13px]">
                          {format(new Date(scan.created_date), 'MMM d, yyyy')}
                        </p>
                      </div>
                      <ChevronRight className="w-5 h-5 text-[#B0B3B8]" />
                    </div>
                  </motion.div>
                </Link>
              ))}
            </div>
          )}
        </motion.div>

        {/* Learn Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-[#2C2C2E] text-[22px] font-bold">Learn</h2>
          </div>

          <div className="flex gap-4 overflow-x-auto pb-2 -mx-6 px-6 scrollbar-hide">
            {learnCards.map((card, index) => (
              <Link key={index} to={createPageUrl(card.link)}>
                <motion.div
                  whileTap={{ scale: 0.97 }}
                  className="min-w-[280px] bg-white rounded-2xl overflow-hidden shadow-[0_2px_12px_rgba(0,0,0,0.06)] hover:shadow-[0_4px_16px_rgba(0,0,0,0.1)] transition-shadow"
                >
                  <div className={`h-32 bg-gradient-to-br ${card.gradient} flex items-center justify-center`}>
                    <Sparkles className="w-12 h-12 text-white opacity-80" />
                  </div>
                  <div className="p-5">
                    <h3 className="text-[#2C2C2E] text-[15px] font-semibold mb-1">
                      {card.title}
                    </h3>
                    <p className="text-[#B0B3B8] text-[13px] leading-[1.5]">
                      {card.description}
                    </p>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </motion.div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="grid grid-cols-2 gap-4 mb-8"
        >
          <Link to={createPageUrl('Transparency')}>
            <div className="bg-white rounded-2xl p-5 shadow-[0_2px_12px_rgba(0,0,0,0.06)]">
              <Brain className="w-10 h-10 text-[#0A7E8C] mb-3" strokeWidth={2} />
              <h3 className="text-[#2C2C2E] text-[15px] font-semibold mb-1">AI Transparency</h3>
              <p className="text-[#B0B3B8] text-[13px] leading-[1.5]">
                See how our model works
              </p>
            </div>
          </Link>
          <Link to={createPageUrl('Database')}>
            <div className="bg-white rounded-2xl p-5 shadow-[0_2px_12px_rgba(0,0,0,0.06)]">
              <BookOpen className="w-10 h-10 text-[#0A7E8C] mb-3" strokeWidth={2} />
              <h3 className="text-[#2C2C2E] text-[15px] font-semibold mb-1">500+ Conditions</h3>
              <p className="text-[#B0B3B8] text-[13px] leading-[1.5]">
                Browse our encyclopedia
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
            <span className="text-[#2C2C2E] text-[18px] font-bold">AgasthyaX</span>
          </div>
          <p className="text-[#B0B3B8] text-[13px]">
            AI-powered dermatology for everyone
          </p>
        </motion.div>
      </div>
    </div>
  );
}