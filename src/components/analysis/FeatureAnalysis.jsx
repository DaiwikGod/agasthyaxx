import React from 'react';
import { motion } from 'framer-motion';
import { Palette, Shapes, Fingerprint, Grid3X3, Waves } from 'lucide-react';

const featureIcons = {
  color: Palette,
  shape: Shapes,
  texture: Fingerprint,
  distribution: Grid3X3,
  pattern: Waves
};

const featureLabels = {
  color: 'Color',
  shape: 'Shape',
  texture: 'Texture',
  distribution: 'Distribution',
  pattern: 'Pattern'
};

export default function FeatureAnalysis({ features }) {
  if (!features) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl p-6 border border-slate-100"
    >
      <h3 className="text-lg font-semibold text-slate-800 mb-4">Visible Characteristics</h3>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {Object.entries(features).map(([key, value], index) => {
          if (!value) return null;
          const Icon = featureIcons[key] || Palette;
          return (
            <motion.div
              key={key}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              className="p-4 rounded-xl bg-gradient-to-br from-slate-50 to-slate-100/50 text-center"
            >
              <div className="w-10 h-10 mx-auto mb-2 rounded-lg bg-white shadow-sm flex items-center justify-center">
                <Icon className="w-5 h-5 text-teal-600" />
              </div>
              <p className="text-xs text-slate-500 mb-1">{featureLabels[key]}</p>
              <p className="text-sm font-medium text-slate-700 capitalize">{value}</p>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}