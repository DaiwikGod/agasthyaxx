import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { 
  Database, 
  ArrowLeft, 
  FileImage, 
  Globe, 
  Building2,
  CheckCircle,
  ExternalLink,
  Users,
  Lock,
  Shield
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export default function DataSources() {
  const dataSources = [
    {
      name: 'ISIC Archive',
      description: 'International Skin Imaging Collaboration',
      images: '75,000+',
      coverage: 'All Fitzpatrick types',
      access: 'Public',
      url: 'https://www.isic-archive.com',
      icon: Globe,
      color: 'blue'
    },
    {
      name: 'DermNet NZ',
      description: 'Comprehensive dermatology image database',
      images: '23,000+',
      coverage: '500+ conditions documented',
      access: 'Licensed',
      url: 'https://dermnetnz.org',
      icon: FileImage,
      color: 'emerald'
    },
    {
      name: 'HAM10000',
      description: 'Harvard Medical School dataset',
      images: '10,015',
      coverage: '7 diagnostic categories',
      access: 'Research',
      url: 'https://dataverse.harvard.edu',
      icon: Building2,
      color: 'purple'
    },
    {
      name: 'Clinical Partnerships',
      description: 'Stanford, Mayo Clinic, Cleveland Clinic',
      images: '120,000+',
      coverage: 'De-identified patient data',
      access: 'IRB-approved',
      url: null,
      icon: Building2,
      color: 'indigo'
    },
    {
      name: 'Diverse Dermatology Images',
      description: 'Monk Skin Tone Scale dataset',
      images: '15,000+',
      coverage: 'Darker skin representation',
      access: 'Research',
      url: null,
      icon: Users,
      color: 'amber'
    },
    {
      name: 'Proprietary Collection',
      description: 'User-contributed with consent',
      images: '50,000+',
      coverage: 'Real-world conditions',
      access: 'De-identified',
      url: null,
      icon: Lock,
      color: 'slate'
    }
  ];

  const dataBreakdown = [
    { label: 'Training Set', value: 70, count: '350,000 images' },
    { label: 'Validation Set', value: 15, count: '75,000 images' },
    { label: 'Test Set', value: 15, count: '75,000 images' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white dark:from-[#1C1C1E] dark:to-[#1A1A1A]">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Back Button */}
        <Link to={createPageUrl('Transparency')}>
          <Button variant="ghost" className="mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to AI Transparency
          </Button>
        </Link>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 shadow-lg shadow-purple-200 dark:shadow-purple-900/30 mb-4">
            <Database className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Data Sources</h1>
          <p className="text-slate-600 dark:text-gray-400 max-w-2xl">
            AgasthyaX's AI is trained on 500,000+ clinically annotated images from trusted medical databases 
            and research partnerships, ensuring diversity and accuracy.
          </p>
        </motion.div>

        {/* Summary Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-3 gap-4 mb-12"
        >
          <div className="bg-white dark:bg-[#2C2C2E] rounded-2xl p-6 border border-slate-100 dark:border-gray-700 text-center">
            <Database className="w-8 h-8 text-purple-600 mx-auto mb-2" />
            <div className="text-3xl font-bold text-slate-900 dark:text-white">500K+</div>
            <div className="text-sm text-slate-600 dark:text-gray-400">Total Images</div>
          </div>
          <div className="bg-white dark:bg-[#2C2C2E] rounded-2xl p-6 border border-slate-100 dark:border-gray-700 text-center">
            <FileImage className="w-8 h-8 text-emerald-600 mx-auto mb-2" />
            <div className="text-3xl font-bold text-slate-900 dark:text-white">500+</div>
            <div className="text-sm text-slate-600 dark:text-gray-400">Conditions</div>
          </div>
          <div className="bg-white dark:bg-[#2C2C2E] rounded-2xl p-6 border border-slate-100 dark:border-gray-700 text-center">
            <Users className="w-8 h-8 text-blue-600 mx-auto mb-2" />
            <div className="text-3xl font-bold text-slate-900 dark:text-white">6</div>
            <div className="text-sm text-slate-600 dark:text-gray-400">Skin Types (I-VI)</div>
          </div>
        </motion.div>

        {/* Data Sources Grid */}
        <div className="space-y-6 mb-12">
          {dataSources.map((source, index) => {
            const Icon = source.icon;
            const colorClasses = {
              blue: 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300',
              emerald: 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300',
              purple: 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300',
              indigo: 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300',
              amber: 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300',
              slate: 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
            };

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + index * 0.1 }}
                className="bg-white dark:bg-[#2C2C2E] rounded-2xl p-6 border border-slate-100 dark:border-gray-700 shadow-sm"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4 flex-1">
                    <div className={`w-12 h-12 rounded-xl ${colorClasses[source.color]} flex items-center justify-center shrink-0`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-1">
                        {source.name}
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-gray-400 mb-3">
                        {source.description}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        <Badge variant="outline" className="dark:border-gray-600 dark:text-gray-300">
                          {source.images} images
                        </Badge>
                        <Badge variant="outline" className="dark:border-gray-600 dark:text-gray-300">
                          {source.coverage}
                        </Badge>
                        <Badge className={source.access === 'Public' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300' : 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300'}>
                          {source.access}
                        </Badge>
                      </div>
                    </div>
                  </div>
                  {source.url && (
                    <a href={source.url} target="_blank" rel="noopener noreferrer">
                      <Button variant="ghost" size="icon">
                        <ExternalLink className="w-4 h-4 text-slate-400" />
                      </Button>
                    </a>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Data Split */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="bg-white dark:bg-[#2C2C2E] rounded-2xl p-6 border border-slate-100 dark:border-gray-700 shadow-sm mb-12"
        >
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-6">Training Data Split</h3>
          <div className="space-y-4">
            {dataBreakdown.map((item, index) => (
              <div key={index}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-slate-700 dark:text-gray-300">{item.label}</span>
                  <div className="flex items-center gap-3">
                    <span className="text-sm text-slate-600 dark:text-gray-400">{item.count}</span>
                    <span className="text-sm font-semibold text-slate-900 dark:text-white w-12 text-right">{item.value}%</span>
                  </div>
                </div>
                <div className="h-3 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"
                    style={{ width: `${item.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
          <p className="text-xs text-slate-500 dark:text-gray-500 mt-6">
            Training, validation, and test sets are strictly separated to prevent data leakage and ensure 
            accurate performance metrics.
          </p>
        </motion.div>

        {/* Data Quality Standards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-900/20 dark:to-teal-900/20 rounded-2xl p-6 border border-emerald-200 dark:border-emerald-800"
        >
          <div className="flex items-center gap-3 mb-4">
            <Shield className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Data Quality Standards</h3>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-slate-800 dark:text-gray-200">Clinical Annotation</p>
                <p className="text-sm text-slate-600 dark:text-gray-400">All images verified by board-certified dermatologists</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-slate-800 dark:text-gray-200">De-identification</p>
                <p className="text-sm text-slate-600 dark:text-gray-400">PHI removed in compliance with HIPAA</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-slate-800 dark:text-gray-200">Diversity Balance</p>
                <p className="text-sm text-slate-600 dark:text-gray-400">Equal representation across all Fitzpatrick types</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-slate-800 dark:text-gray-200">Ethical Sourcing</p>
                <p className="text-sm text-slate-600 dark:text-gray-400">All data collected with informed consent</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Note */}
        <div className="mt-8 text-center text-sm text-slate-500 dark:text-gray-500">
          <p>Data sources and methodology updated regularly to maintain state-of-the-art performance.</p>
          <p className="mt-1">Last updated: January 2025</p>
        </div>
      </div>
    </div>
  );
}