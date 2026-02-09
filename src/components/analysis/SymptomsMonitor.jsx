import React from 'react';
import { motion } from 'framer-motion';
import { Eye, AlertCircle } from 'lucide-react';

export default function SymptomsMonitor({ symptoms }) {
  if (!symptoms?.length) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-6 border border-amber-100"
    >
      <div className="flex items-center gap-2 mb-4">
        <Eye className="w-5 h-5 text-amber-600" />
        <h3 className="text-lg font-semibold text-slate-800">Symptoms to Monitor</h3>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
        {symptoms.map((symptom, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.05 }}
            className="flex items-center gap-2 p-3 rounded-lg bg-white/70 backdrop-blur-sm"
          >
            <AlertCircle className="w-4 h-4 text-amber-500 shrink-0" />
            <span className="text-sm text-slate-700">{symptom}</span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}