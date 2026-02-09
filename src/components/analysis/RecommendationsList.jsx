import React from 'react';
import { motion } from 'framer-motion';
import { Home, Pill, Stethoscope, AlertTriangle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const typeConfig = {
  home_treatment: {
    icon: Home,
    label: 'Home Care',
    color: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    iconBg: 'bg-emerald-100 text-emerald-600'
  },
  otc_relief: {
    icon: Pill,
    label: 'OTC Relief',
    color: 'bg-blue-50 text-blue-700 border-blue-200',
    iconBg: 'bg-blue-100 text-blue-600'
  },
  seek_medical: {
    icon: Stethoscope,
    label: 'See Doctor',
    color: 'bg-amber-50 text-amber-700 border-amber-200',
    iconBg: 'bg-amber-100 text-amber-600'
  }
};

export default function RecommendationsList({ recommendations, severity }) {
  if (!recommendations?.length) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl p-6 border border-slate-100"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-slate-800">Recommendations</h3>
        {severity && (
          <Badge variant="outline" className={`
            ${severity === 'mild' ? 'border-emerald-300 text-emerald-700' : ''}
            ${severity === 'moderate' ? 'border-amber-300 text-amber-700' : ''}
            ${severity === 'severe' ? 'border-orange-300 text-orange-700' : ''}
            ${severity === 'urgent' ? 'border-red-300 text-red-700' : ''}
          `}>
            {severity.charAt(0).toUpperCase() + severity.slice(1)} Severity
          </Badge>
        )}
      </div>
      
      <div className="space-y-3">
        {recommendations.map((rec, index) => {
          const config = typeConfig[rec.type] || typeConfig.home_treatment;
          const Icon = config.icon;
          
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`flex items-start gap-3 p-4 rounded-xl border ${config.color}`}
            >
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${config.iconBg}`}>
                <Icon className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs font-medium uppercase tracking-wide opacity-70">
                  {config.label}
                </span>
                <p className="text-sm mt-0.5">{rec.description}</p>
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-4 p-4 rounded-xl bg-slate-50 border border-slate-200">
        <div className="flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-slate-500 shrink-0 mt-0.5" />
          <p className="text-sm text-slate-600">
            <span className="font-medium">Important:</span> This analysis is for educational purposes only and does not constitute medical advice. Always consult a healthcare professional for accurate diagnosis and treatment.
          </p>
        </div>
      </div>
    </motion.div>
  );
}