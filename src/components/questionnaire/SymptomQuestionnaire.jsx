import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { ChevronRight, ChevronLeft, CheckCircle } from 'lucide-react';

const questions = [
  {
    id: 'duration',
    question: 'How long have you had this skin condition?',
    type: 'radio',
    options: [
      { value: 'less_24h', label: 'Less than 24 hours' },
      { value: '1_7_days', label: '1-7 days' },
      { value: '1_4_weeks', label: '1-4 weeks' },
      { value: 'more_month', label: 'More than a month' }
    ]
  },
  {
    id: 'symptoms',
    question: 'Are you experiencing any of these symptoms?',
    type: 'checkbox',
    options: [
      { value: 'itching', label: 'Itching' },
      { value: 'burning', label: 'Burning sensation' },
      { value: 'pain', label: 'Pain or tenderness' },
      { value: 'swelling', label: 'Swelling' },
      { value: 'bleeding', label: 'Bleeding or oozing' },
      { value: 'fever', label: 'Fever or chills' }
    ]
  },
  {
    id: 'spreading',
    question: 'Is the condition spreading or changing?',
    type: 'radio',
    options: [
      { value: 'spreading', label: 'Yes, it\'s spreading' },
      { value: 'stable', label: 'No, it\'s staying the same' },
      { value: 'improving', label: 'It\'s getting better' },
      { value: 'worse', label: 'It\'s getting worse' }
    ]
  },
  {
    id: 'triggers',
    question: 'Have you noticed any triggers or causes?',
    type: 'checkbox',
    options: [
      { value: 'new_product', label: 'New skincare/cosmetic product' },
      { value: 'food', label: 'Certain foods' },
      { value: 'medication', label: 'New medication' },
      { value: 'stress', label: 'Stress' },
      { value: 'sun', label: 'Sun exposure' },
      { value: 'contact', label: 'Contact with something' },
      { value: 'unknown', label: 'Unknown' }
    ]
  },
  {
    id: 'history',
    question: 'Do you have any relevant medical history?',
    type: 'checkbox',
    options: [
      { value: 'allergies', label: 'Known allergies' },
      { value: 'eczema', label: 'History of eczema' },
      { value: 'psoriasis', label: 'History of psoriasis' },
      { value: 'autoimmune', label: 'Autoimmune condition' },
      { value: 'diabetes', label: 'Diabetes' },
      { value: 'none', label: 'None of the above' }
    ]
  },
  {
    id: 'additional',
    question: 'Any additional details you\'d like to share?',
    type: 'text'
  }
];

export default function SymptomQuestionnaire({ onComplete, onSkip }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState({});

  const currentQuestion = questions[currentStep];
  const progress = ((currentStep + 1) / questions.length) * 100;

  const handleRadioChange = (value) => {
    setAnswers(prev => ({ ...prev, [currentQuestion.id]: value }));
  };

  const handleCheckboxChange = (value, checked) => {
    setAnswers(prev => {
      const current = prev[currentQuestion.id] || [];
      if (checked) {
        return { ...prev, [currentQuestion.id]: [...current, value] };
      }
      return { ...prev, [currentQuestion.id]: current.filter(v => v !== value) };
    });
  };

  const handleTextChange = (value) => {
    setAnswers(prev => ({ ...prev, [currentQuestion.id]: value }));
  };

  const canProceed = () => {
    const answer = answers[currentQuestion.id];
    if (currentQuestion.type === 'text') return true;
    if (currentQuestion.type === 'checkbox') return answer?.length > 0;
    return !!answer;
  };

  const handleNext = () => {
    if (currentStep < questions.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      onComplete(answers);
    }
  };

  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-100">
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-slate-500">Question {currentStep + 1} of {questions.length}</span>
          <Button variant="ghost" size="sm" onClick={onSkip} className="text-slate-500">
            Skip questionnaire
          </Button>
        </div>
        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-teal-500 to-teal-400"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="min-h-[300px]"
        >
          <h3 className="text-xl font-semibold text-slate-800 mb-6">
            {currentQuestion.question}
          </h3>

          {currentQuestion.type === 'radio' && (
            <RadioGroup
              value={answers[currentQuestion.id] || ''}
              onValueChange={handleRadioChange}
              className="space-y-3"
            >
              {currentQuestion.options.map(option => (
                <div
                  key={option.value}
                  className={`
                    flex items-center space-x-3 p-4 rounded-xl border-2 cursor-pointer transition-all
                    ${answers[currentQuestion.id] === option.value
                      ? 'border-teal-500 bg-teal-50'
                      : 'border-slate-100 hover:border-slate-200'}
                  `}
                  onClick={() => handleRadioChange(option.value)}
                >
                  <RadioGroupItem value={option.value} id={option.value} />
                  <Label htmlFor={option.value} className="cursor-pointer flex-1">
                    {option.label}
                  </Label>
                </div>
              ))}
            </RadioGroup>
          )}

          {currentQuestion.type === 'checkbox' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {currentQuestion.options.map(option => {
                const isChecked = (answers[currentQuestion.id] || []).includes(option.value);
                return (
                  <div
                    key={option.value}
                    className={`
                      flex items-center space-x-3 p-4 rounded-xl border-2 cursor-pointer transition-all
                      ${isChecked ? 'border-teal-500 bg-teal-50' : 'border-slate-100 hover:border-slate-200'}
                    `}
                    onClick={() => handleCheckboxChange(option.value, !isChecked)}
                  >
                    <Checkbox
                      checked={isChecked}
                      onCheckedChange={(checked) => handleCheckboxChange(option.value, checked)}
                    />
                    <Label className="cursor-pointer flex-1">{option.label}</Label>
                  </div>
                );
              })}
            </div>
          )}

          {currentQuestion.type === 'text' && (
            <Textarea
              placeholder="Share any additional information that might be helpful..."
              value={answers[currentQuestion.id] || ''}
              onChange={(e) => handleTextChange(e.target.value)}
              className="min-h-[150px] text-base"
            />
          )}
        </motion.div>
      </AnimatePresence>

      <div className="flex justify-between mt-6 pt-4 border-t border-slate-100">
        <Button
          variant="outline"
          onClick={() => setCurrentStep(prev => prev - 1)}
          disabled={currentStep === 0}
          className="rounded-full"
        >
          <ChevronLeft className="w-4 h-4 mr-2" />
          Previous
        </Button>
        <Button
          onClick={handleNext}
          disabled={!canProceed()}
          className="bg-teal-600 hover:bg-teal-700 rounded-full"
        >
          {currentStep === questions.length - 1 ? (
            <>
              <CheckCircle className="w-4 h-4 mr-2" />
              Complete
            </>
          ) : (
            <>
              Next
              <ChevronRight className="w-4 h-4 ml-2" />
            </>
          )}
        </Button>
      </div>
    </div>
  );
}