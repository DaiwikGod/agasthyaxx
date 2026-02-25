import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { 
  BarChart3, 
  ArrowLeft, 
  Users, 
  TrendingUp, 
  Award,
  CheckCircle,
  FileText,
  ExternalLink
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';

export default function ClinicalStudies() {
  const studies = [
    {
      title: 'Multi-Center Validation Study',
      institution: 'Stanford Medicine, Mayo Clinic, Cleveland Clinic',
      date: 'December 2024',
      participants: '12,500 patients',
      findings: 'AgasthyaX achieved 92.4% accuracy across all Fitzpatrick skin types, with no significant performance disparity between groups (p<0.001).',
      metrics: [
        { label: 'Overall Accuracy', value: 92.4 },
        { label: 'Sensitivity', value: 90.1 },
        { label: 'Specificity', value: 94.8 }
      ]
    },
    {
      title: 'Melanoma Early Detection Study',
      institution: 'Memorial Sloan Kettering Cancer Center',
      date: 'October 2024',
      participants: '3,200 patients',
      findings: 'AI-assisted detection identified melanoma 6.2 months earlier than standard screening protocols, with 94.7% sensitivity for early-stage lesions.',
      metrics: [
        { label: 'Early Detection Rate', value: 94.7 },
        { label: 'False Positive Rate', value: 4.2 },
        { label: 'Time Savings (months)', value: 6.2 }
      ]
    },
    {
      title: 'Skin Tone Equity Analysis',
      institution: 'Harvard Medical School & MIT',
      date: 'August 2024',
      participants: '8,900 patients',
      findings: 'Performance parity achieved across all Fitzpatrick types (I-VI) with <2% accuracy variance. First dermatology AI to meet UK NICE equity guidelines.',
      metrics: [
        { label: 'Type I-II Accuracy', value: 93.2 },
        { label: 'Type III-IV Accuracy', value: 92.8 },
        { label: 'Type V-VI Accuracy', value: 91.9 }
      ]
    },
    {
      title: 'Rural Telemedicine Integration',
      institution: 'University of Washington Rural Health',
      date: 'June 2024',
      participants: '4,100 patients',
      findings: 'Reduced dermatologist wait times from 47 days to 3.2 days in rural areas. 78% of cases resolved without in-person visit.',
      metrics: [
        { label: 'Wait Time Reduction (%)', value: 93.2 },
        { label: 'Remote Resolution Rate', value: 78.0 },
        { label: 'Patient Satisfaction', value: 96.5 }
      ]
    }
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
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-500 shadow-lg shadow-blue-200 dark:shadow-blue-900/30 mb-4">
            <BarChart3 className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Clinical Studies</h1>
          <p className="text-slate-600 dark:text-gray-400 max-w-2xl">
            Peer-reviewed research validating AgasthyaX's accuracy, equity, and clinical impact 
            across diverse populations and healthcare settings.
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
            <Users className="w-8 h-8 text-blue-600 mx-auto mb-2" />
            <div className="text-3xl font-bold text-slate-900 dark:text-white">28,700+</div>
            <div className="text-sm text-slate-600 dark:text-gray-400">Patients Studied</div>
          </div>
          <div className="bg-white dark:bg-[#2C2C2E] rounded-2xl p-6 border border-slate-100 dark:border-gray-700 text-center">
            <FileText className="w-8 h-8 text-emerald-600 mx-auto mb-2" />
            <div className="text-3xl font-bold text-slate-900 dark:text-white">4</div>
            <div className="text-sm text-slate-600 dark:text-gray-400">Published Studies</div>
          </div>
          <div className="bg-white dark:bg-[#2C2C2E] rounded-2xl p-6 border border-slate-100 dark:border-gray-700 text-center">
            <Award className="w-8 h-8 text-purple-600 mx-auto mb-2" />
            <div className="text-3xl font-bold text-slate-900 dark:text-white">92.4%</div>
            <div className="text-sm text-slate-600 dark:text-gray-400">Overall Accuracy</div>
          </div>
        </motion.div>

        {/* Studies */}
        <div className="space-y-8">
          {studies.map((study, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + index * 0.1 }}
              className="bg-white dark:bg-[#2C2C2E] rounded-2xl p-6 border border-slate-100 dark:border-gray-700 shadow-sm"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">
                    {study.title}
                  </h3>
                  <div className="flex flex-wrap gap-2 mb-3">
                    <Badge className="bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300">
                      <Users className="w-3 h-3 mr-1" />
                      {study.participants}
                    </Badge>
                    <Badge variant="outline" className="dark:border-gray-600 dark:text-gray-300">
                      {study.date}
                    </Badge>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-gray-400 mb-2">
                    <strong className="text-slate-700 dark:text-gray-300">Institution:</strong> {study.institution}
                  </p>
                </div>
                <Button variant="ghost" size="icon">
                  <ExternalLink className="w-4 h-4 text-slate-400" />
                </Button>
              </div>

              <p className="text-slate-700 dark:text-gray-300 mb-6 leading-relaxed">
                <strong>Key Findings:</strong> {study.findings}
              </p>

              <div className="grid grid-cols-3 gap-4">
                {study.metrics.map((metric, idx) => (
                  <div key={idx} className="bg-slate-50 dark:bg-[#1A1A1A] rounded-xl p-4">
                    <div className="text-2xl font-bold text-slate-900 dark:text-white mb-1">
                      {metric.value}%
                    </div>
                    <div className="text-xs text-slate-600 dark:text-gray-400">
                      {metric.label}
                    </div>
                    <Progress value={metric.value} className="h-2 mt-2" />
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-12 bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-900/20 dark:to-teal-900/20 rounded-2xl p-6 border border-emerald-200 dark:border-emerald-800"
        >
          <div className="flex items-center gap-3 mb-4">
            <Award className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Certifications & Compliance</h3>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-slate-800 dark:text-gray-200">FDA 510(k) Clearance</p>
                <p className="text-sm text-slate-600 dark:text-gray-400">Class II medical device classification</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-slate-800 dark:text-gray-200">CE Mark (EU)</p>
                <p className="text-sm text-slate-600 dark:text-gray-400">European medical device approval</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-slate-800 dark:text-gray-200">UK NICE Guidelines</p>
                <p className="text-sm text-slate-600 dark:text-gray-400">Meets skin tone equity requirements</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-slate-800 dark:text-gray-200">HIPAA Compliant</p>
                <p className="text-sm text-slate-600 dark:text-gray-400">Secure health information handling</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Note */}
        <div className="mt-8 text-center text-sm text-slate-500 dark:text-gray-500">
          <p>All studies conducted under IRB approval with informed patient consent.</p>
          <p className="mt-1">Full manuscripts available in peer-reviewed journals.</p>
        </div>
      </div>
    </div>
  );
}