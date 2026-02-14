import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, Users, Sparkles } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';

const exposureTypes = [
  { id: 'new_soap', label: 'New soap/detergent' },
  { id: 'new_cosmetic', label: 'New cosmetic/skincare' },
  { id: 'new_food', label: 'New food' },
  { id: 'medication', label: 'New medication' },
  { id: 'plant_contact', label: 'Plant contact' },
  { id: 'animal_contact', label: 'Animal contact' },
  { id: 'sun_exposure', label: 'Excessive sun exposure' },
  { id: 'insect_bite', label: 'Insect/tick bite' },
  { id: 'stress', label: 'High stress' },
  { id: 'travel', label: 'Recent travel' },
  { id: 'swimming', label: 'Swimming pool/hot tub' },
  { id: 'none', label: 'None that I know of' }
];

export default function TimelineMapper({ timelineData = {}, onChange }) {
  const [data, setData] = useState({
    onset: timelineData.onset || '',
    duration: timelineData.duration || '',
    exposures: timelineData.exposures || [],
    householdAffected: timelineData.householdAffected || false,
    householdCount: timelineData.householdCount || 0
  });

  const updateData = (updates) => {
    const newData = { ...data, ...updates };
    setData(newData);
    onChange(newData);
  };

  const toggleExposure = (id) => {
    const newExposures = data.exposures.includes(id)
      ? data.exposures.filter(e => e !== id)
      : [...data.exposures, id];
    updateData({ exposures: newExposures });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl p-6 border border-slate-100"
    >
      <div className="flex items-center gap-2 mb-4">
        <Clock className="w-5 h-5 text-indigo-600" />
        <h3 className="text-lg font-semibold text-slate-800">Timeline & Exposure</h3>
      </div>

      <p className="text-sm text-slate-600 mb-6">
        Help us narrow down possible causes by providing information about when this started 
        and what you may have been exposed to.
      </p>

      <div className="space-y-6">
        {/* Onset Date */}
        <div>
          <Label className="text-sm font-medium text-slate-700 mb-2 block">
            <Calendar className="w-4 h-4 inline mr-1" />
            When did you first notice this?
          </Label>
          <Input
            type="date"
            value={data.onset}
            onChange={(e) => updateData({ onset: e.target.value })}
            className="max-w-xs"
          />
        </div>

        {/* Duration */}
        <div>
          <Label className="text-sm font-medium text-slate-700 mb-2 block">
            How long has it been present?
          </Label>
          <RadioGroup
            value={data.duration}
            onValueChange={(value) => updateData({ duration: value })}
            className="grid grid-cols-2 md:grid-cols-4 gap-2"
          >
            {['Less than 24 hours', '1-3 days', '4-7 days', '1-2 weeks', '2-4 weeks', 'More than a month'].map((option) => (
              <div key={option} className="flex items-center space-x-2">
                <RadioGroupItem value={option} id={option} />
                <Label htmlFor={option} className="text-sm">{option}</Label>
              </div>
            ))}
          </RadioGroup>
        </div>

        {/* Exposures */}
        <div>
          <Label className="text-sm font-medium text-slate-700 mb-3 block">
            <Sparkles className="w-4 h-4 inline mr-1" />
            In the 24-72 hours before this appeared, were you exposed to any of the following?
          </Label>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {exposureTypes.map((exposure) => (
              <div
                key={exposure.id}
                onClick={() => toggleExposure(exposure.id)}
                className={`
                  flex items-center gap-2 p-3 rounded-lg border cursor-pointer transition-all
                  ${data.exposures.includes(exposure.id)
                    ? 'bg-indigo-50 border-indigo-300'
                    : 'bg-white border-slate-200 hover:border-slate-300'}
                `}
              >
                <Checkbox
                  checked={data.exposures.includes(exposure.id)}
                  onCheckedChange={() => toggleExposure(exposure.id)}
                />
                <span className="text-sm text-slate-700">{exposure.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Household Members */}
        <div className="p-4 rounded-xl bg-slate-50">
          <div className="flex items-center gap-2 mb-3">
            <Users className="w-4 h-4 text-slate-600" />
            <Label className="text-sm font-medium text-slate-700">
              Does anyone else in your household have similar symptoms?
            </Label>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Checkbox
                id="household-yes"
                checked={data.householdAffected}
                onCheckedChange={(checked) => updateData({ householdAffected: checked })}
              />
              <Label htmlFor="household-yes" className="text-sm">Yes</Label>
            </div>
            {data.householdAffected && (
              <div className="flex items-center gap-2">
                <span className="text-sm text-slate-600">How many?</span>
                <Input
                  type="number"
                  min="1"
                  max="10"
                  value={data.householdCount}
                  onChange={(e) => updateData({ householdCount: parseInt(e.target.value) || 0 })}
                  className="w-20"
                />
              </div>
            )}
          </div>
          {data.householdAffected && (
            <p className="text-xs text-slate-500 mt-2">
              Multiple affected household members may suggest a contagious condition or shared environmental exposure.
            </p>
          )}
        </div>
      </div>
    </motion.div>
  );
}