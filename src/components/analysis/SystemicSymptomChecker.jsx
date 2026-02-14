import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Activity, ChevronDown, ChevronUp } from 'lucide-react';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';

const symptomCategories = {
  general: {
    label: 'General',
    symptoms: ['Fever', 'Fatigue', 'Weight loss', 'Night sweats', 'Loss of appetite']
  },
  musculoskeletal: {
    label: 'Joints & Muscles',
    symptoms: ['Joint pain', 'Joint swelling', 'Muscle weakness', 'Muscle pain', 'Stiffness']
  },
  neurological: {
    label: 'Neurological',
    symptoms: ['Numbness', 'Tingling', 'Vision changes', 'Headaches', 'Dizziness', 'Memory issues']
  },
  gastrointestinal: {
    label: 'Digestive',
    symptoms: ['Nausea', 'Abdominal pain', 'Diarrhea', 'Mouth ulcers', 'Difficulty swallowing']
  },
  respiratory: {
    label: 'Respiratory',
    symptoms: ['Shortness of breath', 'Cough', 'Chest pain', 'Wheezing']
  },
  cardiovascular: {
    label: 'Heart & Circulation',
    symptoms: ['Palpitations', 'Swelling in legs', 'Cold hands/feet', 'Raynaud\'s (color change in fingers)']
  }
};

export default function SystemicSymptomChecker({ selectedSymptoms = [], onChange }) {
  const [expandedCategory, setExpandedCategory] = useState('general');

  const toggleSymptom = (symptom) => {
    if (selectedSymptoms.includes(symptom)) {
      onChange(selectedSymptoms.filter(s => s !== symptom));
    } else {
      onChange([...selectedSymptoms, symptom]);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl p-6 border border-slate-100"
    >
      <div className="flex items-center gap-2 mb-4">
        <Activity className="w-5 h-5 text-blue-600" />
        <h3 className="text-lg font-semibold text-slate-800">Systemic Symptoms</h3>
      </div>

      <p className="text-sm text-slate-600 mb-4">
        Check any additional symptoms you're experiencing. This helps identify skin manifestations 
        of systemic diseases like lupus, dermatomyositis, or sarcoidosis.
      </p>

      <div className="space-y-2">
        {Object.entries(symptomCategories).map(([key, category]) => (
          <div key={key} className="border border-slate-100 rounded-xl overflow-hidden">
            <button
              onClick={() => setExpandedCategory(expandedCategory === key ? null : key)}
              className="w-full flex items-center justify-between p-4 bg-slate-50 hover:bg-slate-100 transition-colors"
            >
              <span className="font-medium text-slate-700">{category.label}</span>
              <div className="flex items-center gap-2">
                {selectedSymptoms.filter(s => category.symptoms.includes(s)).length > 0 && (
                  <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">
                    {selectedSymptoms.filter(s => category.symptoms.includes(s)).length} selected
                  </span>
                )}
                {expandedCategory === key ? (
                  <ChevronUp className="w-4 h-4 text-slate-400" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-slate-400" />
                )}
              </div>
            </button>
            
            {expandedCategory === key && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                className="p-4 grid grid-cols-2 gap-3"
              >
                {category.symptoms.map((symptom) => (
                  <div key={symptom} className="flex items-center gap-2">
                    <Checkbox
                      id={symptom}
                      checked={selectedSymptoms.includes(symptom)}
                      onCheckedChange={() => toggleSymptom(symptom)}
                    />
                    <Label htmlFor={symptom} className="text-sm text-slate-600 cursor-pointer">
                      {symptom}
                    </Label>
                  </div>
                ))}
              </motion.div>
            )}
          </div>
        ))}
      </div>

      {selectedSymptoms.length > 0 && (
        <div className="mt-4 p-3 rounded-lg bg-blue-50 border border-blue-200">
          <p className="text-sm text-blue-700">
            <span className="font-medium">{selectedSymptoms.length}</span> systemic symptoms selected. 
            These will be factored into the AI analysis.
          </p>
        </div>
      )}
    </motion.div>
  );
}