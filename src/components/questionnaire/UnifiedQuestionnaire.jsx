import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import FitzpatrickSelector from '@/components/onboarding/FitzpatrickSelector';
import { 
  MapPin, 
  Clock, 
  AlertCircle, 
  User, 
  Activity,
  Sparkles,
  ArrowRight
} from 'lucide-react';

export default function UnifiedQuestionnaire({ bodyLocation, onComplete, onBack }) {
  const [formData, setFormData] = useState({
    // About the spot/rash
    body_location: bodyLocation || '',
    duration: '',
    onset_description: '',
    severity_level: 'moderate',
    
    // Symptoms
    symptoms: {
      itching: false,
      pain: false,
      burning: false,
      tingling: false,
      bleeding: false,
      oozing: false,
      crusting: false,
      fever: false,
      feeling_unwell: false,
      fatigue: false
    },
    
    // Changes over time
    changes_over_time: '',
    
    // Your skin and health
    fitzpatrick_type: null,
    current_medications: '',
    past_skin_conditions: [],
    chronic_diseases: [],
    family_history_skin_cancer: false,
    family_history_skin_disease: '',
    
    // Recent changes and triggers
    new_products: '',
    new_medications: '',
    recent_illness: '',
    sun_exposure: false,
    heat_sweating: false,
    plant_contact: false,
    animal_contact: false,
    insect_contact: false,
    trigger_notes: ''
  });

  const handleSymptomChange = (symptom, checked) => {
    setFormData({
      ...formData,
      symptoms: { ...formData.symptoms, [symptom]: checked }
    });
  };

  const handlePastConditionToggle = (condition) => {
    const updated = formData.past_skin_conditions.includes(condition)
      ? formData.past_skin_conditions.filter(c => c !== condition)
      : [...formData.past_skin_conditions, condition];
    setFormData({ ...formData, past_skin_conditions: updated });
  };

  const handleChronicDiseaseToggle = (disease) => {
    const updated = formData.chronic_diseases.includes(disease)
      ? formData.chronic_diseases.filter(d => d !== disease)
      : [...formData.chronic_diseases, disease];
    setFormData({ ...formData, chronic_diseases: updated });
  };

  const handleSubmit = () => {
    onComplete(formData);
  };

  const pastConditions = ['Eczema', 'Psoriasis', 'Acne', 'Vitiligo', 'Rosacea', 'Hives'];
  const chronicDiseases = ['Diabetes', 'Autoimmune disease', 'HIV/AIDS', 'Neurologic conditions', 'Cancer'];

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-[#2C2C2E] rounded-2xl p-6 border border-slate-100">
        <h2 className="text-[22px] font-bold text-[#2C2C2E] dark:text-white mb-6 flex items-center gap-2">
          <MapPin className="w-6 h-6 text-[#0A7E8C]" />
          About the Spot/Rash
        </h2>

        <div className="space-y-4">
          <div>
            <Label className="text-[15px] font-medium mb-2 block">Body Location</Label>
            <Select value={formData.body_location} onValueChange={(val) => setFormData({...formData, body_location: val})}>
              <SelectTrigger>
                <SelectValue placeholder="Select location" />
              </SelectTrigger>
              <SelectContent>
                {['Face', 'Scalp', 'Neck', 'Chest', 'Back', 'Abdomen', 'Arms', 'Hands', 'Legs', 'Feet', 'Groin', 'Other'].map(loc => (
                  <SelectItem key={loc} value={loc.toLowerCase()}>{loc}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label className="text-[15px] font-medium mb-2 block">How long has it been present?</Label>
            <Select value={formData.duration} onValueChange={(val) => setFormData({...formData, duration: val})}>
              <SelectTrigger>
                <SelectValue placeholder="Select duration" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="less_than_24h">Less than 24 hours</SelectItem>
                <SelectItem value="1_7_days">1-7 days</SelectItem>
                <SelectItem value="1_4_weeks">1-4 weeks</SelectItem>
                <SelectItem value="1_6_months">1-6 months</SelectItem>
                <SelectItem value="more_than_6_months">More than 6 months</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label className="text-[15px] font-medium mb-2 block">When/how did it start?</Label>
            <Input 
              placeholder="e.g., suddenly after applying new lotion"
              value={formData.onset_description}
              onChange={(e) => setFormData({...formData, onset_description: e.target.value})}
            />
          </div>

          <div>
            <Label className="text-[15px] font-medium mb-2 block">Severity Level</Label>
            <RadioGroup value={formData.severity_level} onValueChange={(val) => setFormData({...formData, severity_level: val})}>
              <div className="flex gap-4">
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="mild" id="mild" />
                  <Label htmlFor="mild">Mild</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="moderate" id="moderate" />
                  <Label htmlFor="moderate">Moderate</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="severe" id="severe" />
                  <Label htmlFor="severe">Severe</Label>
                </div>
              </div>
            </RadioGroup>
          </div>

          <div>
            <Label className="text-[15px] font-medium mb-2 block">Changes over time</Label>
            <Select value={formData.changes_over_time} onValueChange={(val) => setFormData({...formData, changes_over_time: val})}>
              <SelectTrigger>
                <SelectValue placeholder="How has it changed?" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="getting_worse">Getting worse</SelectItem>
                <SelectItem value="getting_better">Getting better</SelectItem>
                <SelectItem value="spreading">Spreading</SelectItem>
                <SelectItem value="stable">Stable/unchanged</SelectItem>
                <SelectItem value="changing_color">Changing color/shape</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Symptoms Section */}
      <div className="bg-white dark:bg-[#2C2C2E] rounded-2xl p-6 border border-slate-100">
        <h2 className="text-[22px] font-bold text-[#2C2C2E] dark:text-white mb-6 flex items-center gap-2">
          <Activity className="w-6 h-6 text-[#0A7E8C]" />
          Symptoms
        </h2>

        <div className="grid grid-cols-2 gap-3">
          {Object.keys(formData.symptoms).map(symptom => (
            <div key={symptom} className="flex items-center space-x-2">
              <Checkbox 
                id={symptom}
                checked={formData.symptoms[symptom]}
                onCheckedChange={(checked) => handleSymptomChange(symptom, checked)}
              />
              <Label htmlFor={symptom} className="capitalize cursor-pointer">
                {symptom.replace('_', ' ')}
              </Label>
            </div>
          ))}
        </div>
      </div>

      {/* Your Skin and Health */}
      <div className="bg-white dark:bg-[#2C2C2E] rounded-2xl p-6 border border-slate-100">
        <h2 className="text-[22px] font-bold text-[#2C2C2E] dark:text-white mb-6 flex items-center gap-2">
          <User className="w-6 h-6 text-[#0A7E8C]" />
          Your Skin and Health
        </h2>

        <div className="space-y-5">
          <div>
            <Label className="text-[15px] font-medium mb-3 block">Fitzpatrick Skin Type</Label>
            <FitzpatrickSelector 
              value={formData.fitzpatrick_type} 
              onChange={(val) => setFormData({...formData, fitzpatrick_type: val})}
              showDescription={false}
            />
          </div>

          <div>
            <Label className="text-[15px] font-medium mb-2 block">Current Medications</Label>
            <Input 
              placeholder="List any medications you're taking"
              value={formData.current_medications}
              onChange={(e) => setFormData({...formData, current_medications: e.target.value})}
            />
          </div>

          <div>
            <Label className="text-[15px] font-medium mb-2 block">Past Skin Conditions (check all that apply)</Label>
            <div className="grid grid-cols-2 gap-3">
              {pastConditions.map(condition => (
                <div key={condition} className="flex items-center space-x-2">
                  <Checkbox 
                    id={`past-${condition}`}
                    checked={formData.past_skin_conditions.includes(condition)}
                    onCheckedChange={() => handlePastConditionToggle(condition)}
                  />
                  <Label htmlFor={`past-${condition}`} className="cursor-pointer">{condition}</Label>
                </div>
              ))}
            </div>
          </div>

          <div>
            <Label className="text-[15px] font-medium mb-2 block">Chronic Diseases (check all that apply)</Label>
            <div className="grid grid-cols-2 gap-3">
              {chronicDiseases.map(disease => (
                <div key={disease} className="flex items-center space-x-2">
                  <Checkbox 
                    id={`chronic-${disease}`}
                    checked={formData.chronic_diseases.includes(disease)}
                    onCheckedChange={() => handleChronicDiseaseToggle(disease)}
                  />
                  <Label htmlFor={`chronic-${disease}`} className="cursor-pointer">{disease}</Label>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox 
              id="family-cancer"
              checked={formData.family_history_skin_cancer}
              onCheckedChange={(checked) => setFormData({...formData, family_history_skin_cancer: checked})}
            />
            <Label htmlFor="family-cancer">Family history of skin cancer</Label>
          </div>

          <div>
            <Label className="text-[15px] font-medium mb-2 block">Other family history of skin disease</Label>
            <Input 
              placeholder="e.g., psoriasis, eczema"
              value={formData.family_history_skin_disease}
              onChange={(e) => setFormData({...formData, family_history_skin_disease: e.target.value})}
            />
          </div>
        </div>
      </div>

      {/* Recent Changes and Triggers */}
      <div className="bg-white dark:bg-[#2C2C2E] rounded-2xl p-6 border border-slate-100">
        <h2 className="text-[22px] font-bold text-[#2C2C2E] dark:text-white mb-6 flex items-center gap-2">
          <AlertCircle className="w-6 h-6 text-[#0A7E8C]" />
          Recent Changes and Triggers
        </h2>

        <div className="space-y-4">
          <div>
            <Label className="text-[15px] font-medium mb-2 block">New products used recently</Label>
            <Input 
              placeholder="e.g., new soap, lotion, detergent"
              value={formData.new_products}
              onChange={(e) => setFormData({...formData, new_products: e.target.value})}
            />
          </div>

          <div>
            <Label className="text-[15px] font-medium mb-2 block">New medications started</Label>
            <Input 
              placeholder="Any new medications in the past 2-3 months"
              value={formData.new_medications}
              onChange={(e) => setFormData({...formData, new_medications: e.target.value})}
            />
          </div>

          <div>
            <Label className="text-[15px] font-medium mb-2 block">Recent illness, infection, or vaccination</Label>
            <Input 
              placeholder="Any recent health events"
              value={formData.recent_illness}
              onChange={(e) => setFormData({...formData, recent_illness: e.target.value})}
            />
          </div>

          <div>
            <Label className="text-[15px] font-medium mb-2 block">Exposure triggers (check all that apply)</Label>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="sun"
                  checked={formData.sun_exposure}
                  onCheckedChange={(checked) => setFormData({...formData, sun_exposure: checked})}
                />
                <Label htmlFor="sun">Sun exposure or heat</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="heat"
                  checked={formData.heat_sweating}
                  onCheckedChange={(checked) => setFormData({...formData, heat_sweating: checked})}
                />
                <Label htmlFor="heat">Heavy sweating or heat rash</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="plant"
                  checked={formData.plant_contact}
                  onCheckedChange={(checked) => setFormData({...formData, plant_contact: checked})}
                />
                <Label htmlFor="plant">Contact with plants (poison ivy, etc.)</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="animal"
                  checked={formData.animal_contact}
                  onCheckedChange={(checked) => setFormData({...formData, animal_contact: checked})}
                />
                <Label htmlFor="animal">Contact with animals</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="insect"
                  checked={formData.insect_contact}
                  onCheckedChange={(checked) => setFormData({...formData, insect_contact: checked})}
                />
                <Label htmlFor="insect">Insect bites or stings</Label>
              </div>
            </div>
          </div>

          <div>
            <Label className="text-[15px] font-medium mb-2 block">Additional notes about triggers</Label>
            <Textarea 
              placeholder="Any other relevant information..."
              value={formData.trigger_notes}
              onChange={(e) => setFormData({...formData, trigger_notes: e.target.value})}
              rows={3}
            />
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3">
        <Button
          variant="outline"
          onClick={onBack}
          className="flex-1"
        >
          Back
        </Button>
        <Button
          onClick={handleSubmit}
          className="flex-1 bg-[#0A7E8C] hover:bg-[#096B78]"
        >
          <Sparkles className="w-4 h-4 mr-2" />
          Analyze Image
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </div>
  );
}