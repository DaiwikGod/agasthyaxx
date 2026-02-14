import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, EyeOff, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';

export default function HeatmapOverlay({ imageUrl, heatmapRegions }) {
  const [showHeatmap, setShowHeatmap] = useState(true);

  // Simulated heatmap visualization
  const getHeatmapGradient = () => {
    if (!heatmapRegions || heatmapRegions.length === 0) return 'none';
    return `radial-gradient(ellipse 40% 30% at 50% 45%, rgba(255,0,0,0.5) 0%, rgba(255,165,0,0.3) 40%, rgba(0,100,255,0.1) 70%, transparent 100%)`;
  };

  return (
    <div className="space-y-4">
      <div className="relative rounded-2xl overflow-hidden bg-slate-100">
        <img 
          src={imageUrl} 
          alt="Analyzed skin" 
          className="w-full h-64 object-cover"
        />
        
        {showHeatmap && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 pointer-events-none"
            style={{ background: getHeatmapGradient() }}
          />
        )}

        <div className="absolute top-3 right-3 bg-black/50 backdrop-blur-sm rounded-full px-3 py-1.5 flex items-center gap-2">
          <span className="text-white text-sm">{showHeatmap ? 'XAI On' : 'XAI Off'}</span>
          <Switch
            checked={showHeatmap}
            onCheckedChange={setShowHeatmap}
            className="data-[state=checked]:bg-teal-500"
          />
        </div>
      </div>

      {showHeatmap && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-slate-50 rounded-xl p-4"
        >
          <div className="flex items-center gap-2 mb-3">
            <Info className="w-4 h-4 text-teal-600" />
            <h4 className="font-medium text-slate-800">AI Focus Areas (Grad-CAM++)</h4>
          </div>
          
          <div className="flex items-center gap-4 mb-3">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-red-500" />
              <span className="text-xs text-slate-600">High influence</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-orange-400" />
              <span className="text-xs text-slate-600">Moderate</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-blue-400" />
              <span className="text-xs text-slate-600">Low</span>
            </div>
          </div>

          {heatmapRegions && heatmapRegions.length > 0 && (
            <div className="space-y-2">
              {heatmapRegions.map((region, index) => (
                <div key={index} className="text-sm text-slate-600 flex items-start gap-2">
                  <span className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${
                    region.influence === 'high' ? 'bg-red-500' :
                    region.influence === 'moderate' ? 'bg-orange-400' : 'bg-blue-400'
                  }`} />
                  <span>{region.description}</span>
                </div>
              ))}
            </div>
          )}
        </motion.div>
      )}
    </div>
  );
}