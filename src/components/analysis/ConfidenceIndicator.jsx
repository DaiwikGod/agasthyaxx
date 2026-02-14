import React from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, CheckCircle, Info } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

export default function ConfidenceIndicator({ confidence, fitzpatrickType, isAdjusted }) {
  const getConfidenceLevel = () => {
    if (confidence >= 80) return { level: 'high', color: 'emerald', icon: CheckCircle };
    if (confidence >= 60) return { level: 'moderate', color: 'amber', icon: Info };
    return { level: 'low', color: 'red', icon: AlertCircle };
  };

  const { level, color, icon: Icon } = getConfidenceLevel();

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`
              inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium
              bg-${color}-50 text-${color}-700 border border-${color}-200
            `}
          >
            <Icon className="w-4 h-4" />
            <span>{confidence}% confidence</span>
            {isAdjusted && (
              <span className="text-xs bg-white/50 px-1.5 py-0.5 rounded">Adjusted</span>
            )}
          </motion.div>
        </TooltipTrigger>
        <TooltipContent className="max-w-xs">
          <p className="text-sm">
            {level === 'high' && 'High confidence prediction based on clear visual patterns.'}
            {level === 'moderate' && 'Moderate confidence. Consider additional symptoms for better accuracy.'}
            {level === 'low' && (
              <>
                Our confidence is lower for Fitzpatrick Type {fitzpatrickType} on this condition. 
                We recommend consulting a dermatologist for confirmation.
              </>
            )}
          </p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}