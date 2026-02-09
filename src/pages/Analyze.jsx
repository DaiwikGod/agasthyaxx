import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { base44 } from '@/api/base44Client';
import { useMutation } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Camera, 
  Loader2, 
  AlertTriangle, 
  Sparkles,
  MapPin,
  ArrowRight,
  RotateCcw,
  Save,
  TrendingUp
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import ImageUploader from '@/components/ui/ImageUploader';
import SymptomQuestionnaire from '@/components/questionnaire/SymptomQuestionnaire';
import ConditionCard from '@/components/analysis/ConditionCard';
import FeatureAnalysis from '@/components/analysis/FeatureAnalysis';
import RecommendationsList from '@/components/analysis/RecommendationsList';
import SymptomsMonitor from '@/components/analysis/SymptomsMonitor';

const bodyLocations = [
  'Face', 'Scalp', 'Neck', 'Chest', 'Back', 'Abdomen', 
  'Arms', 'Hands', 'Legs', 'Feet', 'Groin', 'Other'
];

export default function Analyze() {
  const [step, setStep] = useState('upload'); // upload, questionnaire, analyzing, results
  const [imageUrl, setImageUrl] = useState(null);
  const [bodyLocation, setBodyLocation] = useState('');
  const [questionnaireAnswers, setQuestionnaireAnswers] = useState(null);
  const [analysisResult, setAnalysisResult] = useState(null);

  const analyzeMutation = useMutation({
    mutationFn: async () => {
      const prompt = `You are an expert dermatology AI assistant. Analyze this skin image and provide a detailed assessment.

Body Location: ${bodyLocation || 'Not specified'}
${questionnaireAnswers ? `Patient Questionnaire Responses: ${JSON.stringify(questionnaireAnswers)}` : ''}

Analyze the image and return a JSON response with the following structure:
{
  "top_conditions": [
    {
      "name": "Condition Name",
      "confidence": 75,
      "characteristics": ["characteristic 1", "characteristic 2", "characteristic 3"]
    }
  ],
  "visible_features": {
    "color": "description of color patterns",
    "shape": "description of shape/border",
    "texture": "description of texture",
    "distribution": "description of how it's distributed",
    "pattern": "description of any patterns"
  },
  "symptoms_to_monitor": ["symptom 1", "symptom 2", "symptom 3", "symptom 4"],
  "recommendations": [
    {"type": "home_treatment", "description": "specific home care advice"},
    {"type": "otc_relief", "description": "over-the-counter product recommendations"},
    {"type": "seek_medical", "description": "when to see a doctor"}
  ],
  "severity_level": "mild|moderate|severe|urgent"
}

Provide the top 3 most likely conditions. Be specific and evidence-based in your analysis. Consider common dermatological conditions, allergic reactions, infections, and systemic disease manifestations.`;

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
                  characteristics: { type: "array", items: { type: "string" } }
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
    if (!imageUrl) return;
    setStep('questionnaire');
  };

  const handleQuestionnaireComplete = (answers) => {
    setQuestionnaireAnswers(answers);
    setStep('analyzing');
    analyzeMutation.mutate();
  };

  const handleSkipQuestionnaire = () => {
    setStep('analyzing');
    analyzeMutation.mutate();
  };

  const handleSaveAnalysis = async () => {
    await base44.entities.SkinAnalysis.create({
      image_url: imageUrl,
      body_location: bodyLocation,
      top_conditions: analysisResult.top_conditions,
      visible_features: analysisResult.visible_features,
      symptoms_to_monitor: analysisResult.symptoms_to_monitor,
      recommendations: analysisResult.recommendations,
      severity_level: analysisResult.severity_level,
      questionnaire_responses: questionnaireAnswers
    });
  };

  const resetAnalysis = () => {
    setStep('upload');
    setImageUrl(null);
    setBodyLocation('');
    setQuestionnaireAnswers(null);
    setAnalysisResult(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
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
          <h1 className="text-3xl font-bold text-slate-900 mb-2">AI Skin Analysis</h1>
          <p className="text-slate-600">
            Upload a clear photo of your skin concern for instant AI analysis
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
              <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
                <h2 className="text-lg font-semibold text-slate-800 mb-4">Upload Image</h2>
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
                        Body Location (optional)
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
                      Analyze with AI
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Button>
                  </motion.div>
                )}
              </div>

              <div className="p-4 rounded-xl bg-amber-50 border border-amber-200">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <div className="text-sm text-amber-800">
                    <p className="font-medium mb-1">Tips for best results:</p>
                    <ul className="list-disc list-inside space-y-1 text-amber-700">
                      <li>Use good lighting and a clear, focused photo</li>
                      <li>Capture the affected area close-up</li>
                      <li>Include surrounding healthy skin for comparison</li>
                      <li>Avoid using filters or editing the image</li>
                    </ul>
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
              <SymptomQuestionnaire
                onComplete={handleQuestionnaireComplete}
                onSkip={handleSkipQuestionnaire}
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
                <div className="absolute inset-0 rounded-full border-4 border-teal-200 animate-pulse" />
              </div>
              <h2 className="text-2xl font-semibold text-slate-800 mt-6 mb-2">
                Analyzing Your Image
              </h2>
              <p className="text-slate-600">
                Our AI is examining visible characteristics and patterns...
              </p>
              <div className="flex items-center justify-center gap-2 mt-4 text-sm text-slate-500">
                <Sparkles className="w-4 h-4 text-teal-500" />
                This usually takes 10-20 seconds
              </div>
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
              {/* Image Preview */}
              <div className="relative rounded-2xl overflow-hidden">
                <img src={imageUrl} alt="Analyzed skin" className="w-full h-48 object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <span className="text-white text-sm font-medium">
                    {bodyLocation ? bodyLocation.charAt(0).toUpperCase() + bodyLocation.slice(1) : 'Skin Analysis'}
                  </span>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="secondary"
                      className="rounded-full"
                      onClick={resetAnalysis}
                    >
                      <RotateCcw className="w-4 h-4 mr-1" />
                      New Scan
                    </Button>
                    <Button
                      size="sm"
                      className="rounded-full bg-teal-600 hover:bg-teal-700"
                      onClick={handleSaveAnalysis}
                    >
                      <Save className="w-4 h-4 mr-1" />
                      Save
                    </Button>
                  </div>
                </div>
              </div>

              {/* Top Conditions */}
              <div className="space-y-3">
                <h2 className="text-xl font-semibold text-slate-800">Possible Conditions</h2>
                {analysisResult.top_conditions?.map((condition, index) => (
                  <ConditionCard
                    key={index}
                    condition={condition}
                    rank={index + 1}
                    onClick={() => {}}
                  />
                ))}
              </div>

              {/* Feature Analysis */}
              <FeatureAnalysis features={analysisResult.visible_features} />

              {/* Symptoms to Monitor */}
              <SymptomsMonitor symptoms={analysisResult.symptoms_to_monitor} />

              {/* Recommendations */}
              <RecommendationsList 
                recommendations={analysisResult.recommendations}
                severity={analysisResult.severity_level}
              />

              {/* Track Progress CTA */}
              <div className="bg-gradient-to-r from-violet-500 to-purple-500 rounded-2xl p-6 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold mb-1">Track This Condition</h3>
                    <p className="text-violet-100 text-sm">
                      Monitor changes over time with progress photos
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
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}