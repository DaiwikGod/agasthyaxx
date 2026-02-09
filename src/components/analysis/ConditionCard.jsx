import React from 'react';
import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { ChevronRight, TrendingUp } from 'lucide-react';

export default function ConditionCard({ condition, rank, onClick }) {
  const getConfidenceColor = (confidence) => {
    if (confidence >= 70) return 'text-emerald-600 bg-emerald-50';
    if (confidence >= 40) return 'text-amber-600 bg-amber-50';
    return 'text-slate-600 bg-slate-50';
  };

  const getRankStyle = (rank) => {
    if (rank === 1) return 'bg-gradient-to-br from-teal-500 to-teal-600 text-white shadow-lg shadow-teal-200';
    if (rank === 2) return 'bg-slate-100 text-slate-600';
    return 'bg-slate-50 text-slate-500';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: rank * 0.1 }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`
        relative p-5 rounded-2xl cursor-pointer transition-all duration-300
        ${rank === 1 
          ? 'bg-white border-2 border-teal-200 shadow-xl shadow-teal-100/50' 
          : 'bg-white border border-slate-100 hover:border-slate-200 hover:shadow-lg'}
      `}
    >
      <div className="flex items-start gap-4">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-lg ${getRankStyle(rank)}`}>
          {rank}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <h3 className="font-semibold text-slate-800 truncate">{condition.name}</h3>
            {rank === 1 && (
              <Badge className="bg-teal-100 text-teal-700 hover:bg-teal-100">
                Most Likely
              </Badge>
            )}
          </div>
          <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium ${getConfidenceColor(condition.confidence)}`}>
            <TrendingUp className="w-3.5 h-3.5" />
            {condition.confidence}% confidence
          </div>
          {condition.characteristics && (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {condition.characteristics.slice(0, 3).map((char, i) => (
                <span key={i} className="text-xs px-2 py-1 bg-slate-100 text-slate-600 rounded-md">
                  {char}
                </span>
              ))}
            </div>
          )}
        </div>
        <ChevronRight className="w-5 h-5 text-slate-400" />
      </div>
    </motion.div>
  );
}