import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, AlertCircle, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function ConditionDetailsModal({ condition, isOpen, onClose }) {
  if (!isOpen || !condition) return null;

  return (
    <AnimatePresence>
      <div 
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.2 }}
          className="bg-white dark:bg-[#2C2C2E] rounded-3xl max-w-lg w-full max-h-[80vh] overflow-y-auto shadow-2xl transition-colors duration-200"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="sticky top-0 bg-white dark:bg-[#2C2C2E] border-b border-slate-100 dark:border-gray-700 px-6 py-4 flex items-center justify-between">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">{condition.name}</h2>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="rounded-full hover:bg-slate-100"
            >
              <X className="w-5 h-5" />
            </Button>
          </div>

          {/* Content */}
          <div className="p-6 space-y-5">
            {/* Confidence Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-50 dark:bg-teal-900/30 border border-teal-200 dark:border-teal-700">
              <Info className="w-4 h-4 text-teal-600" />
              <span className="text-sm font-medium text-teal-800 dark:text-teal-300">
                {condition.confidence}% AI Confidence
              </span>
            </div>

            {/* Description */}
            <div>
              <h3 className="text-sm font-semibold text-slate-700 dark:text-gray-300 mb-2 uppercase tracking-wide">
                About This Condition
              </h3>
              <p className="text-slate-600 dark:text-gray-300 leading-relaxed">
                {condition.explanation || 
                 "This is a dermatological condition that may require professional evaluation. The AI has identified visual patterns consistent with this diagnosis."}
              </p>
            </div>

            {/* Characteristics */}
            {condition.characteristics && condition.characteristics.length > 0 && (
              <div>
                <h3 className="text-sm font-semibold text-slate-700 mb-3 uppercase tracking-wide">
                  Key Characteristics
                </h3>
                <div className="flex flex-wrap gap-2">
                  {condition.characteristics.map((char, i) => (
                    <span 
                      key={i} 
                      className="px-3 py-1.5 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-gray-300 rounded-lg text-sm"
                    >
                      {char}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Common Symptoms Section */}
            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-4">
              <h3 className="text-sm font-semibold text-blue-900 mb-2 flex items-center gap-2">
                <AlertCircle className="w-4 h-4" />
                Common Symptoms
              </h3>
              <ul className="text-sm text-blue-800 dark:text-blue-300 space-y-1 ml-6">
                <li className="list-disc">Visual changes in skin appearance</li>
                <li className="list-disc">Possible discomfort or irritation</li>
                <li className="list-disc">May vary in severity over time</li>
              </ul>
            </div>

            {/* Disclaimer */}
            <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-xl p-4">
              <p className="text-sm text-amber-900 dark:text-amber-200">
                <span className="font-semibold">⚠️ Important Disclaimer:</span>{' '}
                This app does not provide medical diagnosis. The AI analysis is for educational 
                and informational purposes only. Always consult a board-certified dermatologist 
                for accurate diagnosis, treatment recommendations, and medical advice.
              </p>
            </div>

            {/* Action Button */}
            <Button
              onClick={onClose}
              className="w-full bg-teal-600 hover:bg-teal-700 rounded-xl h-12"
            >
              Close
            </Button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}