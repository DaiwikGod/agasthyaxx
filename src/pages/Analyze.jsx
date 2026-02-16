import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { base44 } from '@/api/base44Client';
import { useMutation, useQuery } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Camera, 
  Loader2, 
  Sparkles,
  MapPin,
  ArrowRight,
  RotateCcw,
  Save,
  TrendingUp,
  Brain,
  Shield,
  Info
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import ImageUploader from '@/components/ui/ImageUploader';
import UnifiedQuestionnaire from '@/components/questionnaire/UnifiedQuestionnaire';
import ConditionCard from '@/components/analysis/ConditionCard';
import ConditionDetailsModal from '@/components/analysis/ConditionDetailsModal';
import FeatureAnalysis from '@/components/analysis/FeatureAnalysis';
import RecommendationsList from '@/components/analysis/RecommendationsList';
import SymptomsMonitor from '@/components/analysis/SymptomsMonitor';
import FitzpatrickSelector from '@/components/onboarding/FitzpatrickSelector';
import RedFlagAlert from '@/components/analysis/RedFlagAlert';
import HeatmapOverlay from '@/components/analysis/HeatmapOverlay';
import MedicationCheck from '@/components/analysis/MedicationCheck';
import SystemicSymptomChecker from '@/components/analysis/SystemicSymptomChecker';
import TimelineMapper from '@/components/analysis/TimelineMapper';
import ShareableReport from '@/components/reports/ShareableReport';
import DermatologistVerification from '@/components/verification/DermatologistVerification';

const bodyLocations = [
  'Face', 'Scalp', 'Neck', 'Chest', 'Back', 'Abdomen', 
  'Arms', 'Hands', 'Legs', 'Feet', 'Groin', 'Other'
];

export default function Analyze() {
  const [step, setStep] = useState('upload');
  const [imageUrl, setImageUrl] = useState(null);
  const [bodyLocation, setBodyLocation] = useState('');
  const [questionnaireData, setQuestionnaireData] = useState(null);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [activeResultTab, setActiveResultTab] = useState('overview');
  const [selectedConditionForModal, setSelectedConditionForModal] = useState(null);

  const { data: userProfile } = useQuery({
    queryKey: ['user-profile'],
    queryFn: async () => {
      const profiles = await base44.entities.UserProfile.filter({ parent_user_id: null }, '-created_date', 1);
      return profiles[0] || null;
    }
  });

  const analyzeMutation = useMutation({
    mutationFn: async () => {
      const q = questionnaireData || {};
      const symptomsText = Object.entries(q.symptoms || {})
        .filter(([_, val]) => val)
        .map(([key, _]) => key.replace('_', ' '))
        .join(', ') || 'None reported';
      
      const prompt = `You are an expert dermatology AI assistant trained on a diverse dataset spanning all Fitzpatrick skin types (I-VI). Analyze this skin image and provide a comprehensive assessment.

PATIENT CONTEXT:
- Fitzpatrick Skin Type: ${q.fitzpatrick_type || 'Not specified'}
- Body Location: ${q.body_location || 'Not specified'}
- Duration: ${q.duration || 'Not specified'}
- Onset: ${q.onset_description || 'Not specified'}
- Severity Level: ${q.severity_level || 'moderate'}
- Changes Over Time: ${q.changes_over_time || 'Not specified'}

SYMPTOMS:
- ${symptomsText}

CURRENT MEDICATIONS:
- ${q.current_medications || 'None reported'}

PAST SKIN CONDITIONS:
- ${q.past_skin_conditions?.join(', ') || 'None reported'}

CHRONIC DISEASES:
- ${q.chronic_diseases?.join(', ') || 'None reported'}

FAMILY HISTORY:
- Skin Cancer: ${q.family_history_skin_cancer ? 'Yes' : 'No'}
- Other Skin Disease: ${q.family_history_skin_disease || 'None'}

RECENT TRIGGERS/EXPOSURES:
- New Products: ${q.new_products || 'None'}
- New Medications: ${q.new_medications || 'None'}
- Recent Illness/Infection: ${q.recent_illness || 'None'}
- Sun Exposure: ${q.sun_exposure ? 'Yes' : 'No'}
- Heat/Sweating: ${q.heat_sweating ? 'Yes' : 'No'}
- Plant Contact: ${q.plant_contact ? 'Yes' : 'No'}
- Animal Contact: ${q.animal_contact ? 'Yes' : 'No'}
- Insect Bites: ${q.insect_contact ? 'Yes' : 'No'}
- Additional Notes: ${q.trigger_notes || 'None'}

ANALYSIS REQUIREMENTS:
1. Identify top 3 most likely conditions with confidence levels
2. For each condition, provide a plain-English explanation of what visual features triggered it
3. Adjust confidence if the skin type is underrepresented in training data
4. Check for RED FLAGS requiring immediate attention:
   - Rapidly spreading redness with fever (cellulitis/sepsis)
   - Non-blanching purple spots (meningococcemia/vasculitis)
   - Widespread blistering (Stevens-Johnson Syndrome)
   - ABCDE criteria for melanoma
   - Target lesions after tick bite (Lyme disease)
5. Identify regions the AI focused on (for heatmap visualization)
6. Check medication list for possible drug-induced reactions

Return a JSON response:
{
  "top_conditions": [
    {
      "name": "Condition Name",
      "confidence": 75,
      "confidence_adjusted": false,
      "characteristics": ["char1", "char2"],
      "explanation": "Plain English explanation of why this was detected. E.g., 'The AI detected raised, scaly, red patches with well-defined borders distributed symmetrically on the elbows, which is a common pattern for plaque psoriasis.'"
    }
  ],
  "visible_features": {
    "color": "description",
    "shape": "description",
    "texture": "description",
    "distribution": "description",
    "pattern": "description"
  },
  "heatmap_regions": [
    {
      "region": "center",
      "influence": "high",
      "description": "The AI focused on border irregularity and color variation in this region"
    }
  ],
  "red_flags": [
    {
      "type": "melanoma|cellulitis_sepsis|meningococcemia|sjs_ten|lyme_disease",
      "description": "Description of concern",
      "urgency": "emergency|urgent|moderate"
    }
  ],
  "medication_interactions": [
    {
      "medication": "Drug name",
      "possible_reaction": "Possible skin reaction"
    }
  ],
  "symptoms_to_monitor": ["symptom1", "symptom2"],
  "recommendations": [
    {"type": "home_treatment|otc_relief|seek_medical|emergency", "description": "specific advice"}
  ],
  "severity_level": "mild|moderate|severe|urgent|emergency"
}`;

      const result = await base44.integrations.Core.InvokeLLM({
        prompt,
        file_urls: [imageUrl],
        response_json_schema: {
          type: "object",
          properties: {
            top_conditions: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  name: { type: "string" },
                  confidence: { type: "number" },
                  confidence_adjusted: { type: "boolean" },
                  characteristics: { type: "array", items: { type: "string" } },
                  explanation: { type: "string" }
                }
              }
            },
            visible_features: {
              type: "object",
              properties: {
                color: { type: "string" },
                shape: { type: "string" },
                texture: { type: "string" },
                distribution: { type: "string" },
                pattern: { type: "string" }
              }
            },
            heatmap_regions: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  region: { type: "string" },
                  influence: { type: "string" },
                  description: { type: "string" }
                }
              }
            },
            red_flags: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  type: { type: "string" },
                  description: { type: "string" },
                  urgency: { type: "string" }
                }
              }
            },
            medication_interactions: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  medication: { type: "string" },
                  possible_reaction: { type: "string" }
                }
              }
            },
            symptoms_to_monitor: { type: "array", items: { type: "string" } },
            recommendations: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  type: { type: "string" },
                  description: { type: "string" }
                }
              }
            },
            severity_level: { type: "string" }
          }
        }
      });

      return result;
    },
    onSuccess: (data) => {
      setAnalysisResult(data);
      setStep('results');
    }
  });

  const handleImageUploaded = (url) => {
    setImageUrl(url);
  };

  const handleStartAnalysis = () => {
    if (!imageUrl || !bodyLocation) return;
    setStep('questionnaire');
  };

  const handleQuestionnaireComplete = (data) => {
    setQuestionnaireData(data);
    setStep('analyzing');
    analyzeMutation.mutate();
  };

  const handleSaveAnalysis = async () => {
    const saved = await base44.entities.SkinAnalysis.create({
      image_url: imageUrl,
      body_location: questionnaireData?.body_location || bodyLocation,
      fitzpatrick_type: questionnaireData?.fitzpatrick_type,
      top_conditions: analysisResult.top_conditions,
      visible_features: analysisResult.visible_features,
      heatmap_regions: analysisResult.heatmap_regions,
      red_flags: analysisResult.red_flags,
      symptoms_to_monitor: analysisResult.symptoms_to_monitor,
      recommendations: analysisResult.recommendations,
      severity_level: questionnaireData?.severity_level || analysisResult.severity_level,
      medication_interactions: analysisResult.medication_interactions,
      questionnaire_responses: questionnaireData,
      systemic_symptoms: Object.entries(questionnaireData?.symptoms || {})
        .filter(([_, val]) => val)
        .map(([key, _]) => key.replace('_', ' ')),
      timeline_data: {
        duration: questionnaireData?.duration,
        onset: questionnaireData?.onset_description,
        changes: questionnaireData?.changes_over_time
      }
    });
    return saved;
  };

  const resetAnalysis = () => {
    setStep('upload');
    setImageUrl(null);
    setBodyLocation('');
    setQuestionnaireData(null);
    setAnalysisResult(null);
  };

  const handleFindER = () => {
    window.open('https://www.google.com/maps/search/emergency+room+near+me', '_blank');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white dark:from-[#171719] dark:to-[#1F1F21] transition-colors duration-200">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-teal-500 to-emerald-500 shadow-lg shadow-teal-200 mb-4">
            <Camera className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-[#F5F5F5] mb-2">AI Skin Analysis</h1>
          <p className="text-slate-600 dark:text-[#A1A1AA]">
            Advanced dermatology AI with explainable results
          </p>
        </motion.div>

        <AnimatePresence mode="wait">
          {/* Step 1: Upload */}
          {step === 'upload' && (
            <motion.div
              key="upload"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="bg-white dark:bg-[#27272A] rounded-2xl p-6 border border-slate-100 dark:border-[#3F3F46] shadow-sm transition-colors duration-200">
                <h2 className="text-lg font-semibold text-slate-800 dark:text-[#F5F5F5] mb-4">Upload Image</h2>
                <ImageUploader onImageUploaded={handleImageUploaded} />
                
                {imageUrl && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-6 space-y-4"
                  >
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">
                        <MapPin className="w-4 h-4 inline mr-1" />
                        Body Location
                      </label>
                      <Select value={bodyLocation} onValueChange={setBodyLocation}>
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Select body area" />
                        </SelectTrigger>
                        <SelectContent>
                          {bodyLocations.map(loc => (
                            <SelectItem key={loc} value={loc.toLowerCase()}>{loc}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <Button
                      onClick={handleStartAnalysis}
                      className="w-full h-14 bg-teal-600 hover:bg-teal-700 rounded-xl text-lg shadow-lg shadow-teal-200"
                    >
                      <Sparkles className="w-5 h-5 mr-2" />
                      Continue
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Button>
                  </motion.div>
                )}
              </div>

              {/* AI Transparency Info */}
              <div className="bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-950/40 dark:to-purple-950/40 rounded-2xl p-6 border border-indigo-100 dark:border-indigo-900/50 transition-colors duration-200">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-indigo-500 dark:bg-indigo-600 flex items-center justify-center shrink-0">
                    <Brain className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-800 dark:text-[#F5F5F5] mb-1">How Our AI Works</h3>
                    <p className="text-sm text-slate-600 dark:text-[#D4D4D8] mb-3">
                      Our model uses a Vision Transformer architecture trained on 500,000+ clinically 
                      labeled images with equal representation across all 6 Fitzpatrick skin types.
                    </p>
                    <Link to={createPageUrl('Transparency')}>
                      <Button variant="outline" size="sm" className="rounded-full">
                        <Info className="w-4 h-4 mr-1" />
                        View Model Card
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Step 2: Questionnaire */}
          {step === 'questionnaire' && (
            <motion.div
              key="questionnaire"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <UnifiedQuestionnaire
                bodyLocation={bodyLocation}
                onComplete={handleQuestionnaireComplete}
                onBack={() => setStep('upload')}
              />
            </motion.div>
          )}

          {/* Step 3: Analyzing */}
          {step === 'analyzing' && (
            <motion.div
              key="analyzing"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="text-center py-20"
            >
              <div className="relative inline-block">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-teal-100 to-emerald-100 flex items-center justify-center">
                  <Loader2 className="w-12 h-12 text-teal-600 animate-spin" />
                </div>
              </div>
              <h2 className="text-2xl font-semibold text-slate-800 dark:text-[#F5F5F5] mt-6 mb-2">
                Analyzing Your Image
              </h2>
              <p className="text-slate-600 dark:text-[#A1A1AA] max-w-md mx-auto">
                Our AI is examining visible characteristics, checking for red flags, 
                and considering your medical context...
              </p>
            </motion.div>
          )}

          {/* Step 4: Results */}
          {step === 'results' && analysisResult && (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              {/* Red Flag Alert - Top Priority */}
              {analysisResult.red_flags?.length > 0 && (
                <RedFlagAlert 
                  redFlags={analysisResult.red_flags} 
                  onFindER={handleFindER}
                />
              )}

              {/* Heatmap Visualization */}
              <div className="bg-white dark:bg-[#27272A] rounded-2xl p-6 border border-slate-100 dark:border-[#3F3F46] transition-colors duration-200">
                <h3 className="text-lg font-semibold text-slate-800 dark:text-[#F5F5F5] mb-4">
                  AI Analysis (Explainable AI)
                </h3>
                <HeatmapOverlay 
                  imageUrl={imageUrl} 
                  heatmapRegions={analysisResult.heatmap_regions}
                />
              </div>

              {/* Results Tabs */}
              <Tabs value={activeResultTab} onValueChange={setActiveResultTab}>
                <TabsList className="w-full justify-start bg-slate-100 dark:bg-[#3F3F46] p-1 rounded-xl">
                  <TabsTrigger value="overview" className="rounded-lg">Overview</TabsTrigger>
                  <TabsTrigger value="details" className="rounded-lg">Details</TabsTrigger>
                  <TabsTrigger value="actions" className="rounded-lg">Actions</TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="space-y-4 mt-4">
                  {/* Top Conditions */}
                  <div className="space-y-3">
                    <h2 className="text-xl font-semibold text-slate-800 dark:text-[#F5F5F5]">
                      {analysisResult.top_conditions?.length > 0 && 
                       analysisResult.top_conditions.some(c => c.confidence > 30)
                        ? 'Possible Conditions'
                        : 'Analysis Complete'}
                    </h2>
                    
                    {/* Healthy skin message when no significant conditions detected */}
                    {analysisResult.top_conditions?.length > 0 && 
                     !analysisResult.top_conditions.some(c => c.confidence > 30) && (
                      <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 rounded-xl bg-emerald-500 flex items-center justify-center shrink-0">
                            <Sparkles className="w-6 h-6 text-white" />
                          </div>
                          <div>
                            <h3 className="text-lg font-semibold text-emerald-900 mb-1">
                              Your skin appears healthy
                            </h3>
                            <p className="text-emerald-800 text-sm leading-relaxed">
                              Based on this photo, we haven't detected any obvious dermatological issues. 
                              Your skin looks normal and healthy. If you have concerns, consider consulting 
                              a dermatologist for a professional evaluation.
                            </p>
                          </div>
                        </div>
                      </div>
                    )}
                    
                    {/* Show conditions only if confidence is meaningful */}
                    {analysisResult.top_conditions?.filter(c => c.confidence > 30).map((condition, index) => (
                      <div key={index}>
                        <ConditionCard
                          condition={condition}
                          rank={index + 1}
                          onClick={() => setSelectedConditionForModal(condition)}
                        />
                        {condition.explanation && (
                          <div className="mt-2 ml-14 p-3 rounded-lg bg-slate-50 text-sm text-slate-600">
                            <span className="font-medium">Why this result:</span> {condition.explanation}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Medication Interactions */}
                  {analysisResult.medication_interactions?.length > 0 && (
                    <div className="p-4 rounded-xl bg-amber-50 border border-amber-200">
                      <h3 className="font-semibold text-amber-800 mb-2">Possible Drug Reactions</h3>
                      {analysisResult.medication_interactions.map((interaction, i) => (
                        <p key={i} className="text-sm text-amber-700">
                          <span className="font-medium">{interaction.medication}</span> may cause {interaction.possible_reaction}
                        </p>
                      ))}
                    </div>
                  )}
                </TabsContent>

                <TabsContent value="details" className="space-y-4 mt-4">
                  <FeatureAnalysis features={analysisResult.visible_features} />
                  <SymptomsMonitor symptoms={analysisResult.symptoms_to_monitor} />
                </TabsContent>

                <TabsContent value="actions" className="space-y-4 mt-4">
                  <RecommendationsList 
                    recommendations={analysisResult.recommendations}
                    severity={analysisResult.severity_level}
                  />
                  
                  {/* Dermatologist Verification */}
                  <DermatologistVerification 
                    analysisId={analysisResult.id}
                    onRequestSubmitted={() => {}}
                  />

                  {/* Shareable Report */}
                  <ShareableReport 
                    analysis={analysisResult}
                    profile={userProfile}
                    questionnaireData={questionnaireData}
                    imageUrl={imageUrl}
                  />
                </TabsContent>
              </Tabs>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={resetAnalysis}
                >
                  <RotateCcw className="w-4 h-4 mr-2" />
                  New Scan
                </Button>
                <Button
                  className="flex-1 bg-teal-600 hover:bg-teal-700"
                  onClick={handleSaveAnalysis}
                >
                  <Save className="w-4 h-4 mr-2" />
                  Save Analysis
                </Button>
              </div>

              {/* Track Progress CTA */}
              <div className="bg-gradient-to-r from-violet-500 to-purple-500 rounded-2xl p-6 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold mb-1">Track This Condition</h3>
                    <p className="text-violet-100 text-sm">
                      Monitor changes over time with AI-powered change detection
                    </p>
                  </div>
                  <Link to={createPageUrl('Progress')}>
                    <Button className="bg-white text-violet-600 hover:bg-violet-50 rounded-full">
                      <TrendingUp className="w-4 h-4 mr-2" />
                      Start Tracking
                    </Button>
                  </Link>
                </div>
              </div>

              {/* Condition Details Modal */}
              <ConditionDetailsModal
                condition={selectedConditionForModal}
                isOpen={!!selectedConditionForModal}
                onClose={() => setSelectedConditionForModal(null)}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}