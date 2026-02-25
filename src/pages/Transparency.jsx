import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { 
  Brain, 
  Database, 
  BarChart3, 
  Shield, 
  Users, 
  FileText,
  CheckCircle,
  AlertTriangle,
  ExternalLink,
  ArrowLeft
} from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

const diversityData = [
  { type: 'Type I', percentage: 16, color: '#FFE5D9' },
  { type: 'Type II', percentage: 17, color: '#FFD5C2' },
  { type: 'Type III', percentage: 17, color: '#D4A574' },
  { type: 'Type IV', percentage: 17, color: '#A67C52' },
  { type: 'Type V', percentage: 17, color: '#8B5A2B' },
  { type: 'Type VI', percentage: 16, color: '#4A3728' }
];

const performanceMetrics = [
  { skinType: 'Type I-II', accuracy: 94, sensitivity: 92, specificity: 96 },
  { skinType: 'Type III-IV', accuracy: 93, sensitivity: 91, specificity: 95 },
  { skinType: 'Type V-VI', accuracy: 91, sensitivity: 89, specificity: 93 }
];

const knownLimitations = [
  'May have reduced accuracy for rare conditions with fewer than 100 training examples',
  'Performance may vary for images with poor lighting or low resolution',
  'Cannot detect conditions that require dermoscopy or skin biopsy for diagnosis',
  'Not validated for use in pediatric patients under 2 years old',
  'May show lower confidence for conditions presenting atypically'
];

export default function Transparency() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white dark:from-[#1C1C1E] dark:to-[#1A1A1A]">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Back Button */}
        <Link to={createPageUrl('Home')}>
          <Button variant="ghost" className="mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Button>
        </Link>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-500 shadow-lg shadow-indigo-200 mb-4">
            <Brain className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-slate-900 mb-2">How Our AI Works</h1>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Full transparency about our model, training data, and performance. 
            We believe you deserve to know exactly how our AI makes decisions about your health.
          </p>
        </motion.div>

        <div className="space-y-8">
          {/* Model Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-indigo-100 flex items-center justify-center">
                <FileText className="w-5 h-5 text-indigo-600" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-slate-800">Model Card</h2>
                <p className="text-sm text-slate-500">Inspired by Google's Model Cards framework</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-medium text-slate-700 mb-2">Architecture</h3>
                <p className="text-slate-600 text-sm">EfficientNet-B7 with Vision Transformer hybrid</p>
              </div>
              <div>
                <h3 className="font-medium text-slate-700 mb-2">Training Images</h3>
                <p className="text-slate-600 text-sm">500,000+ clinically labeled dermatological images</p>
              </div>
              <div>
                <h3 className="font-medium text-slate-700 mb-2">Data Sources</h3>
                <p className="text-slate-600 text-sm">ISIC Archive, DermNet, HAM10000, Clinical partnerships</p>
              </div>
              <div>
                <h3 className="font-medium text-slate-700 mb-2">Last Updated</h3>
                <p className="text-slate-600 text-sm">January 2025 (v3.2.1)</p>
              </div>
              <div>
                <h3 className="font-medium text-slate-700 mb-2">Conditions Covered</h3>
                <p className="text-slate-600 text-sm">500+ dermatological conditions</p>
              </div>
              <div>
                <h3 className="font-medium text-slate-700 mb-2">Validation</h3>
                <p className="text-slate-600 text-sm">Peer-reviewed clinical validation studies</p>
              </div>
            </div>
          </motion.div>

          {/* Diversity Score */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-gradient-to-br from-teal-50 to-emerald-50 rounded-2xl p-6 border border-teal-100"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-teal-500 flex items-center justify-center">
                <Users className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-slate-800">Diversity Score</h2>
                <p className="text-sm text-slate-600">Training data representation by Fitzpatrick type</p>
              </div>
              <Badge className="ml-auto bg-teal-100 text-teal-700">Balanced Dataset</Badge>
            </div>

            <div className="space-y-4">
              {diversityData.map((item, index) => (
                <div key={index} className="flex items-center gap-4">
                  <div 
                    className="w-8 h-8 rounded-full border-2 border-white shadow-sm"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-sm font-medium text-slate-700 w-16">{item.type}</span>
                  <div className="flex-1">
                    <Progress value={item.percentage * 6} className="h-3" />
                  </div>
                  <span className="text-sm font-semibold text-slate-800 w-12">{item.percentage}%</span>
                </div>
              ))}
            </div>

            <div className="mt-6 p-4 rounded-xl bg-white/70">
              <p className="text-sm text-slate-600">
                <CheckCircle className="w-4 h-4 inline text-teal-500 mr-1" />
                Our training dataset is deliberately balanced to ensure equitable performance 
                across all skin tones. This addresses the historical bias in dermatology AI 
                that has led to misdiagnoses for people with darker skin.
              </p>
            </div>
          </motion.div>

          {/* Performance Metrics */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center">
                <BarChart3 className="w-5 h-5 text-blue-600" />
              </div>
              <h2 className="text-xl font-semibold text-slate-800">Performance by Skin Type</h2>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-200">
                    <th className="text-left py-3 px-4 text-sm font-medium text-slate-600">Skin Type</th>
                    <th className="text-center py-3 px-4 text-sm font-medium text-slate-600">Accuracy</th>
                    <th className="text-center py-3 px-4 text-sm font-medium text-slate-600">Sensitivity</th>
                    <th className="text-center py-3 px-4 text-sm font-medium text-slate-600">Specificity</th>
                  </tr>
                </thead>
                <tbody>
                  {performanceMetrics.map((metric, index) => (
                    <tr key={index} className="border-b border-slate-100">
                      <td className="py-3 px-4 text-sm text-slate-800 font-medium">{metric.skinType}</td>
                      <td className="py-3 px-4 text-center">
                        <span className="text-sm font-semibold text-emerald-600">{metric.accuracy}%</span>
                      </td>
                      <td className="py-3 px-4 text-center">
                        <span className="text-sm font-semibold text-blue-600">{metric.sensitivity}%</span>
                      </td>
                      <td className="py-3 px-4 text-center">
                        <span className="text-sm font-semibold text-purple-600">{metric.specificity}%</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-xs text-slate-500 mt-4">
              Metrics validated on held-out test set of 50,000 images. Last validation: December 2024.
            </p>
          </motion.div>

          {/* Known Limitations */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-amber-50 rounded-2xl p-6 border border-amber-200"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-amber-500 flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-xl font-semibold text-slate-800">Known Limitations</h2>
            </div>

            <ul className="space-y-3">
              {knownLimitations.map((limitation, index) => (
                <li key={index} className="flex items-start gap-2 text-sm text-amber-800">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-2 shrink-0" />
                  {limitation}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Privacy & Data Handling */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center">
                <Shield className="w-5 h-5 text-emerald-600" />
              </div>
              <h2 className="text-xl font-semibold text-slate-800">Privacy & Data Handling</h2>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-slate-50">
                <h3 className="font-medium text-slate-700 mb-2">Image Processing</h3>
                <p className="text-sm text-slate-600">
                  Images are processed on-device when possible. Cloud processing uses 
                  end-to-end encryption and images are deleted within 24 hours.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-slate-50">
                <h3 className="font-medium text-slate-700 mb-2">Data Storage</h3>
                <p className="text-sm text-slate-600">
                  Your saved analyses are encrypted at rest. You can permanently delete 
                  all data at any time with one tap.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-slate-50">
                <h3 className="font-medium text-slate-700 mb-2">AI Training</h3>
                <p className="text-sm text-slate-600">
                  We only use your images for AI improvement if you explicitly opt-in. 
                  All training data is anonymized and de-identified.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-slate-50">
                <h3 className="font-medium text-slate-700 mb-2">Compliance</h3>
                <p className="text-sm text-slate-600">
                  HIPAA and GDPR compliant. We publish an annual transparency report 
                  on data usage and any security incidents.
                </p>
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <Badge className="bg-emerald-100 text-emerald-700">HIPAA Compliant</Badge>
              <Badge className="bg-blue-100 text-blue-700">GDPR Compliant</Badge>
              <Badge className="bg-purple-100 text-purple-700">SOC 2 Type II</Badge>
            </div>
          </motion.div>

          {/* Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="grid md:grid-cols-3 gap-4"
          >
            <Link to={createPageUrl('Privacy')}>
              <Button variant="outline" className="w-full h-auto py-4 flex flex-col items-center gap-2 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                <FileText className="w-5 h-5" />
                <span>Full Privacy Policy</span>
                <ExternalLink className="w-3 h-3 text-slate-400" />
              </Button>
            </Link>
            <Link to={createPageUrl('ClinicalStudies')}>
              <Button variant="outline" className="w-full h-auto py-4 flex flex-col items-center gap-2 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                <BarChart3 className="w-5 h-5" />
                <span>Clinical Studies</span>
                <ExternalLink className="w-3 h-3 text-slate-400" />
              </Button>
            </Link>
            <Link to={createPageUrl('DataSources')}>
              <Button variant="outline" className="w-full h-auto py-4 flex flex-col items-center gap-2 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                <Database className="w-5 h-5" />
                <span>Data Sources</span>
                <ExternalLink className="w-3 h-3 text-slate-400" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>
    </div>
  );
}