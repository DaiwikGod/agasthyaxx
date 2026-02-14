import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Pill, AlertTriangle, Plus, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';

const knownReactions = {
  'sulfa': ['Stevens-Johnson Syndrome', 'Drug rash', 'Photosensitivity'],
  'sulfamethoxazole': ['Stevens-Johnson Syndrome', 'Drug rash', 'Photosensitivity'],
  'penicillin': ['Urticaria', 'Drug rash', 'Angioedema'],
  'amoxicillin': ['Drug rash', 'Urticaria'],
  'ace inhibitor': ['Angioedema', 'Drug rash'],
  'lisinopril': ['Angioedema', 'Drug rash'],
  'enalapril': ['Angioedema', 'Drug rash'],
  'nsaid': ['Urticaria', 'Angioedema', 'Photosensitivity'],
  'ibuprofen': ['Urticaria', 'Angioedema'],
  'aspirin': ['Urticaria', 'Angioedema'],
  'chemotherapy': ['Hand-foot syndrome', 'Drug rash', 'Nail changes'],
  'methotrexate': ['Photosensitivity', 'Oral ulcers', 'Drug rash'],
  'allopurinol': ['Stevens-Johnson Syndrome', 'Drug rash'],
  'carbamazepine': ['Stevens-Johnson Syndrome', 'Drug rash'],
  'phenytoin': ['Stevens-Johnson Syndrome', 'Drug rash'],
  'lamotrigine': ['Stevens-Johnson Syndrome', 'Drug rash']
};

export default function MedicationCheck({ medications = [], onMedicationsChange, detectedCondition }) {
  const [newMed, setNewMed] = useState('');

  const addMedication = () => {
    if (newMed.trim() && !medications.includes(newMed.trim())) {
      onMedicationsChange([...medications, newMed.trim()]);
      setNewMed('');
    }
  };

  const removeMedication = (med) => {
    onMedicationsChange(medications.filter(m => m !== med));
  };

  const checkInteractions = () => {
    const interactions = [];
    medications.forEach(med => {
      const medLower = med.toLowerCase();
      Object.entries(knownReactions).forEach(([drug, reactions]) => {
        if (medLower.includes(drug)) {
          reactions.forEach(reaction => {
            if (!interactions.some(i => i.medication === med && i.reaction === reaction)) {
              interactions.push({ medication: med, reaction });
            }
          });
        }
      });
    });
    return interactions;
  };

  const interactions = checkInteractions();
  const relevantInteractions = detectedCondition 
    ? interactions.filter(i => i.reaction.toLowerCase().includes(detectedCondition.toLowerCase()))
    : interactions;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl p-6 border border-slate-100"
    >
      <div className="flex items-center gap-2 mb-4">
        <Pill className="w-5 h-5 text-purple-600" />
        <h3 className="text-lg font-semibold text-slate-800">Medication Check</h3>
      </div>

      <p className="text-sm text-slate-600 mb-4">
        Enter your current medications to check for possible drug-induced skin reactions.
      </p>

      <div className="flex gap-2 mb-4">
        <Input
          placeholder="Enter medication name..."
          value={newMed}
          onChange={(e) => setNewMed(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && addMedication()}
          className="flex-1"
        />
        <Button onClick={addMedication} className="bg-purple-600 hover:bg-purple-700">
          <Plus className="w-4 h-4" />
        </Button>
      </div>

      {medications.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {medications.map((med, index) => (
            <Badge key={index} variant="secondary" className="pl-3 pr-1 py-1.5">
              {med}
              <button
                onClick={() => removeMedication(med)}
                className="ml-2 hover:bg-slate-200 rounded-full p-0.5"
              >
                <X className="w-3 h-3" />
              </button>
            </Badge>
          ))}
        </div>
      )}

      {relevantInteractions.length > 0 && (
        <div className="mt-4 p-4 rounded-xl bg-amber-50 border border-amber-200">
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle className="w-4 h-4 text-amber-600" />
            <span className="font-medium text-amber-800">Possible Drug Reactions</span>
          </div>
          <div className="space-y-2">
            {relevantInteractions.map((interaction, index) => (
              <div key={index} className="text-sm text-amber-700">
                <span className="font-medium">{interaction.medication}</span> may cause{' '}
                <span className="font-medium">{interaction.reaction}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
}