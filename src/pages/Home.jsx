import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { motion } from 'framer-motion';
import { 
  Camera, 
  BookOpen, 
  TrendingUp, 
  ClipboardList, 
  Shield, 
  Sparkles,
  ArrowRight,
  CheckCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const features = [
  {
    icon: Camera,
    title: 'AI Skin Analysis',
    description: 'Upload a photo and get instant AI-powered analysis of skin conditions',
    link: 'Analyze',
    gradient: 'from-teal-500 to-emerald-500'
  },
  {
    icon: BookOpen,
    title: 'Condition Database',
    description: 'Browse our comprehensive library of skin conditions with visual guides',
    link: 'Database',
    gradient: 'from-blue-500 to-indigo-500'
  },
  {
    icon: TrendingUp,
    title: 'Track Progress',
    description: 'Monitor your skin condition over time with photo logs',
    link: 'Progress',
    gradient: 'from-violet-500 to-purple-500'
  },
  {
    icon: ClipboardList,
    title: 'Symptom Checker',
    description: 'Answer questions to refine your diagnosis accuracy',
    link: 'Analyze',
    gradient: 'from-amber-500 to-orange-500'
  }
];

const benefits = [
  'AI-powered analysis from dermatological image datasets',
  'Top 3 condition matches with confidence levels',
  'Visual feature breakdown (color, shape, texture)',
  'Personalized care recommendations',
  'Progress tracking over time',
  'Privacy-first design'
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-teal-50 via-transparent to-blue-50" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-teal-200/30 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-200/30 rounded-full blur-3xl" />
        
        <div className="relative max-w-6xl mx-auto px-4 pt-16 pb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-100 text-teal-700 text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              AI-Powered Dermatology Assistant
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6 leading-tight">
              Understand Your Skin
              <span className="block bg-gradient-to-r from-teal-600 to-emerald-600 bg-clip-text text-transparent">
                With AI Precision
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-slate-600 mb-8 leading-relaxed">
              Upload a photo of any skin concern and receive instant AI analysis with 
              possible conditions, visible characteristics, and personalized recommendations.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to={createPageUrl('Analyze')}>
                <Button size="lg" className="bg-teal-600 hover:bg-teal-700 text-white rounded-full px-8 h-14 text-lg shadow-lg shadow-teal-200">
                  <Camera className="w-5 h-5 mr-2" />
                  Start Analysis
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Link to={createPageUrl('Database')}>
                <Button variant="outline" size="lg" className="rounded-full px-8 h-14 text-lg border-2">
                  Browse Conditions
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="max-w-6xl mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Link to={createPageUrl(feature.link)}>
                <div className="group relative p-6 rounded-2xl bg-white border border-slate-100 hover:border-slate-200 hover:shadow-xl transition-all duration-300">
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-4 shadow-lg`}>
                    <feature.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-slate-800 mb-2 group-hover:text-teal-700 transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-slate-600">{feature.description}</p>
                  <ArrowRight className="absolute top-6 right-6 w-5 h-5 text-slate-300 group-hover:text-teal-500 group-hover:translate-x-1 transition-all" />
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Benefits Section */}
      <div className="bg-gradient-to-br from-teal-600 to-emerald-600 py-20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Advanced AI Analysis at Your Fingertips
              </h2>
              <p className="text-teal-100 text-lg mb-8">
                Our AI model is trained on thousands of clinically labeled dermatological images 
                to help identify patterns and features of skin conditions.
              </p>
              <div className="grid gap-3">
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    className="flex items-center gap-3"
                  >
                    <CheckCircle className="w-5 h-5 text-teal-300 shrink-0" />
                    <span className="text-white">{benefit}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute inset-0 bg-white/10 rounded-3xl blur-xl" />
              <div className="relative bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20">
                <div className="flex items-center gap-3 mb-6">
                  <Shield className="w-8 h-8 text-white" />
                  <div>
                    <h3 className="text-white font-semibold">Privacy First</h3>
                    <p className="text-teal-100 text-sm">Your data is protected</p>
                  </div>
                </div>
                <p className="text-white/90 mb-4">
                  We follow strict privacy guidelines. Your images are analyzed securely 
                  and you control whether to opt-in to help improve our AI.
                </p>
                <div className="flex gap-2">
                  <span className="px-3 py-1 rounded-full bg-white/20 text-white text-sm">HIPAA</span>
                  <span className="px-3 py-1 rounded-full bg-white/20 text-white text-sm">GDPR</span>
                  <span className="px-3 py-1 rounded-full bg-white/20 text-white text-sm">Encrypted</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="max-w-6xl mx-auto px-4 py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Ready to Analyze Your Skin?
          </h2>
          <p className="text-slate-600 text-lg mb-8 max-w-2xl mx-auto">
            Get started with a free analysis. No account required for your first scan.
          </p>
          <Link to={createPageUrl('Analyze')}>
            <Button size="lg" className="bg-teal-600 hover:bg-teal-700 text-white rounded-full px-10 h-14 text-lg shadow-lg shadow-teal-200">
              Start Free Analysis
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}