import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, Phone, MapPin, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

const emergencyConditions = {
  cellulitis_sepsis: {
    name: 'Possible Cellulitis/Sepsis',
    description: 'Rapidly spreading redness with fever may indicate a serious bacterial infection requiring immediate medical attention.',
    action: 'Seek emergency care immediately'
  },
  meningococcemia: {
    name: 'Possible Meningococcemia/Vasculitis',
    description: 'Non-blanching purple spots (purpura) can indicate serious blood vessel or systemic infection.',
    action: 'Call 911 immediately'
  },
  sjs_ten: {
    name: 'Possible Stevens-Johnson Syndrome',
    description: 'Widespread blistering can indicate a severe, life-threatening drug reaction.',
    action: 'Seek emergency care immediately'
  },
  melanoma: {
    name: 'Possible Melanoma Warning Signs',
    description: 'This lesion shows ABCDE criteria (Asymmetry, Border irregularity, Color variation, Diameter >6mm, Evolving).',
    action: 'Schedule urgent dermatology appointment'
  },
  lyme_disease: {
    name: 'Possible Lyme Disease',
    description: 'Target-shaped lesion following tick exposure may indicate Lyme disease infection.',
    action: 'See a doctor within 24-48 hours'
  }
};

export default function RedFlagAlert({ redFlags, onFindER }) {
  if (!redFlags || redFlags.length === 0) return null;

  const isEmergency = redFlags.some(f => 
    f.urgency === 'emergency' || 
    ['cellulitis_sepsis', 'meningococcemia', 'sjs_ten'].includes(f.type)
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`rounded-2xl p-6 ${isEmergency ? 'bg-red-600' : 'bg-amber-500'} text-white`}
    >
      <div className="flex items-start gap-4">
        <div className={`w-12 h-12 rounded-full ${isEmergency ? 'bg-red-500' : 'bg-amber-400'} flex items-center justify-center shrink-0`}>
          <AlertTriangle className="w-6 h-6" />
        </div>
        <div className="flex-1">
          <h3 className="text-xl font-bold mb-2">
            {isEmergency ? '⚠️ EMERGENCY ALERT' : '⚠️ Important Warning'}
          </h3>
          
          {redFlags.map((flag, index) => {
            const condition = emergencyConditions[flag.type] || {
              name: flag.type,
              description: flag.description,
              action: 'Consult a healthcare provider'
            };
            
            return (
              <div key={index} className="mb-4">
                <p className="font-semibold">{condition.name}</p>
                <p className="text-sm opacity-90 mt-1">{condition.description}</p>
                <p className="text-sm font-medium mt-2 bg-white/20 rounded-lg px-3 py-2 inline-block">
                  {condition.action}
                </p>
              </div>
            );
          })}

          <div className="flex flex-wrap gap-3 mt-4">
            {isEmergency && (
              <Button
                onClick={() => window.location.href = 'tel:911'}
                className="bg-white text-red-600 hover:bg-red-50 font-bold"
              >
                <Phone className="w-4 h-4 mr-2" />
                Call 911
              </Button>
            )}
            <Button
              onClick={onFindER}
              variant={isEmergency ? "outline" : "default"}
              className={isEmergency 
                ? "border-white text-white hover:bg-white/20" 
                : "bg-white text-amber-600 hover:bg-amber-50"
              }
            >
              <MapPin className="w-4 h-4 mr-2" />
              Find Nearest ER
            </Button>
            <Button
              variant="outline"
              className="border-white text-white hover:bg-white/20"
            >
              <Share2 className="w-4 h-4 mr-2" />
              Share with Doctor
            </Button>
          </div>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-white/30 text-sm">
        <p className="font-medium">
          This pattern may indicate a serious condition. Please seek immediate medical attention.
        </p>
      </div>
    </motion.div>
  );
}