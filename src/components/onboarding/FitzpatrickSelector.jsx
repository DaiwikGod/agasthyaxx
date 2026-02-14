import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const fitzpatrickTypes = [
  { type: 1, label: 'Type I', description: 'Very fair, always burns, never tans', color: '#FFE5D9' },
  { type: 2, label: 'Type II', description: 'Fair, usually burns, tans minimally', color: '#FFD5C2' },
  { type: 3, label: 'Type III', description: 'Medium, sometimes burns, tans gradually', color: '#D4A574' },
  { type: 4, label: 'Type IV', description: 'Olive, rarely burns, tans easily', color: '#A67C52' },
  { type: 5, label: 'Type V', description: 'Brown, very rarely burns, tans very easily', color: '#8B5A2B' },
  { type: 6, label: 'Type VI', description: 'Dark brown/black, never burns', color: '#4A3728' }
];

export default function FitzpatrickSelector({ value, onChange, showDescription = true }) {
  return (
    <div className="space-y-3">
      {showDescription && (
        <div className="text-sm text-slate-600 mb-4">
          Select your skin type for more accurate AI analysis. This helps our model calibrate 
          predictions specifically for your skin tone.
        </div>
      )}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {fitzpatrickTypes.map((ft, index) => (
          <motion.button
            key={ft.type}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            onClick={() => onChange(ft.type)}
            className={`
              relative p-4 rounded-xl border-2 transition-all text-left
              ${value === ft.type 
                ? 'border-teal-500 bg-teal-50 shadow-lg' 
                : 'border-slate-200 hover:border-slate-300 bg-white'}
            `}
          >
            {value === ft.type && (
              <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-teal-500 flex items-center justify-center">
                <Check className="w-3 h-3 text-white" />
              </div>
            )}
            <div 
              className="w-12 h-12 rounded-full mb-3 border-2 border-white shadow-md"
              style={{ backgroundColor: ft.color }}
            />
            <p className="font-semibold text-slate-800">{ft.label}</p>
            <p className="text-xs text-slate-500 mt-1 line-clamp-2">{ft.description}</p>
          </motion.button>
        ))}
      </div>
    </div>
  );
}