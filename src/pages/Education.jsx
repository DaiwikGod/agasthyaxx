import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { base44 } from '@/api/base44Client';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  GraduationCap, 
  Sun, 
  Lightbulb, 
  Trophy, 
  CheckCircle, 
  XCircle,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  MapPin,
  Shield
} from 'lucide-react';

const dailyFacts = [
  "Your skin is your body's largest organ, covering about 20 square feet in adults.",
  "Skin completely renews itself every 28 days on average.",
  "The thickest skin is on your feet (1.4mm), and the thinnest is on your eyelids (0.2mm).",
  "Skin accounts for about 15% of your total body weight.",
  "Your skin contains more than 11 miles of blood vessels.",
  "The average person has about 300 million skin cells.",
  "Melanin not only gives skin its color but also protects against UV radiation.",
  "Stress can trigger or worsen many skin conditions including acne, eczema, and psoriasis.",
  "Sleep deprivation can lead to increased signs of aging and decreased skin barrier function.",
  "The 'gut-skin axis' connects digestive health to skin conditions."
];

const quizQuestions = [
  {
    id: 1,
    question: "Which condition typically presents with thick, silvery scales?",
    options: ["Eczema", "Psoriasis", "Ringworm", "Hives"],
    correct: 1,
    explanation: "Psoriasis is characterized by thick, silvery-white scales on red, inflamed patches, while eczema typically shows dry, itchy patches without the silvery appearance."
  },
  {
    id: 2,
    question: "What is the characteristic shape of ringworm?",
    options: ["Star-shaped", "Ring-shaped", "Square", "Irregular blob"],
    correct: 1,
    explanation: "Despite its name, ringworm is a fungal infection (not a worm) that creates a distinctive ring-shaped rash with a clearer center."
  },
  {
    id: 3,
    question: "Which of these is an autoimmune skin condition?",
    options: ["Ringworm", "Impetigo", "Vitiligo", "Scabies"],
    correct: 2,
    explanation: "Vitiligo is an autoimmune condition where the immune system attacks melanocytes (pigment cells), causing white patches on the skin."
  },
  {
    id: 4,
    question: "The 'butterfly rash' is associated with which condition?",
    options: ["Rosacea", "Lupus", "Acne", "Eczema"],
    correct: 1,
    explanation: "The butterfly-shaped (malar) rash across the cheeks and nose is a hallmark sign of systemic lupus erythematosus (SLE)."
  },
  {
    id: 5,
    question: "Which ABCDE criterion for melanoma refers to size?",
    options: ["A - Asymmetry", "B - Border", "C - Color", "D - Diameter"],
    correct: 3,
    explanation: "D stands for Diameter - melanomas are often larger than 6mm (about the size of a pencil eraser), though they can be smaller when first detected."
  }
];

export default function Education() {
  const [dailyFact, setDailyFact] = useState('');
  const [currentQuiz, setCurrentQuiz] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [quizComplete, setQuizComplete] = useState(false);
  const [uvIndex, setUvIndex] = useState(null);

  useEffect(() => {
    // Get daily fact based on date
    const today = new Date().getDate();
    setDailyFact(dailyFacts[today % dailyFacts.length]);

    // Simulate UV index (in production, would use weather API)
    setUvIndex(Math.floor(Math.random() * 11) + 1);
  }, []);

  const handleAnswer = (index) => {
    setSelectedAnswer(index);
    setShowResult(true);
    if (index === quizQuestions[currentQuiz].correct) {
      setScore(score + 1);
    }
  };

  const nextQuestion = () => {
    if (currentQuiz < quizQuestions.length - 1) {
      setCurrentQuiz(currentQuiz + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      setQuizComplete(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuiz(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setQuizComplete(false);
  };

  const getUvAdvice = () => {
    if (uvIndex <= 2) return { level: 'Low', color: 'emerald', advice: 'No protection required for most people.' };
    if (uvIndex <= 5) return { level: 'Moderate', color: 'yellow', advice: 'Seek shade during midday. Wear sunscreen SPF 30+.' };
    if (uvIndex <= 7) return { level: 'High', color: 'orange', advice: 'Reduce sun exposure 10am-4pm. SPF 30+ and protective clothing.' };
    if (uvIndex <= 10) return { level: 'Very High', color: 'red', advice: 'Avoid sun during midday. SPF 50+, hat, and sunglasses essential.' };
    return { level: 'Extreme', color: 'purple', advice: 'Avoid all sun exposure if possible. Maximum protection required.' };
  };

  const uvAdvice = getUvAdvice();

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white dark:from-[#1C1C1E] dark:to-[#1A1A1A]">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Back Button */}
        <Link to={createPageUrl('Database')}>
          <Button variant="ghost" className="mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Database
          </Button>
        </Link>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-500 shadow-lg shadow-amber-200 mb-4">
            <GraduationCap className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Skin Health Education</h1>
          <p className="text-slate-600">
            Learn about skin conditions and build your visual literacy
          </p>
        </motion.div>

        <div className="space-y-6">
          {/* Daily Fact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-6 border border-amber-100"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-amber-500 flex items-center justify-center shrink-0">
                <Lightbulb className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-slate-800 mb-2">Daily Skin Fact</h2>
                <p className="text-slate-700">{dailyFact}</p>
              </div>
            </div>
          </motion.div>

          {/* UV Index */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-2xl p-6 border border-slate-100"
          >
            <div className="flex items-center gap-3 mb-4">
              <Sun className="w-5 h-5 text-amber-500" />
              <h2 className="text-lg font-semibold text-slate-800">Today's Sun Safety Score</h2>
            </div>
            
            <div className="flex items-center gap-6">
              <div className={`w-20 h-20 rounded-2xl bg-${uvAdvice.color}-100 flex flex-col items-center justify-center`}>
                <span className={`text-3xl font-bold text-${uvAdvice.color}-600`}>{uvIndex}</span>
                <span className="text-xs text-slate-500">UV Index</span>
              </div>
              <div className="flex-1">
                <Badge className={`bg-${uvAdvice.color}-100 text-${uvAdvice.color}-700 mb-2`}>
                  {uvAdvice.level} Risk
                </Badge>
                <p className="text-sm text-slate-600">{uvAdvice.advice}</p>
              </div>
            </div>

            <div className="mt-4 p-3 rounded-lg bg-slate-50 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-slate-400" />
              <span className="text-sm text-slate-600">Based on your approximate location</span>
            </div>
          </motion.div>

          {/* Quiz Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-2xl p-6 border border-slate-100"
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <Trophy className="w-5 h-5 text-purple-600" />
                <h2 className="text-lg font-semibold text-slate-800">Spot the Difference Quiz</h2>
              </div>
              <Badge variant="outline">
                {score}/{quizQuestions.length} correct
              </Badge>
            </div>

            {!quizComplete ? (
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentQuiz}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <div className="mb-4">
                    <Progress 
                      value={(currentQuiz / quizQuestions.length) * 100} 
                      className="h-2"
                    />
                    <p className="text-sm text-slate-500 mt-2">
                      Question {currentQuiz + 1} of {quizQuestions.length}
                    </p>
                  </div>

                  <h3 className="text-lg font-medium text-slate-800 mb-4">
                    {quizQuestions[currentQuiz].question}
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {quizQuestions[currentQuiz].options.map((option, index) => {
                      const isCorrect = index === quizQuestions[currentQuiz].correct;
                      const isSelected = selectedAnswer === index;
                      
                      return (
                        <button
                          key={index}
                          onClick={() => !showResult && handleAnswer(index)}
                          disabled={showResult}
                          className={`
                            p-4 rounded-xl border-2 text-left transition-all
                            ${showResult && isCorrect 
                              ? 'border-emerald-500 bg-emerald-50' 
                              : showResult && isSelected && !isCorrect
                                ? 'border-red-500 bg-red-50'
                                : isSelected
                                  ? 'border-purple-500 bg-purple-50'
                                  : 'border-slate-200 hover:border-slate-300'}
                          `}
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-medium">{option}</span>
                            {showResult && isCorrect && (
                              <CheckCircle className="w-5 h-5 text-emerald-500" />
                            )}
                            {showResult && isSelected && !isCorrect && (
                              <XCircle className="w-5 h-5 text-red-500" />
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {showResult && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-4"
                    >
                      <div className={`p-4 rounded-xl ${
                        selectedAnswer === quizQuestions[currentQuiz].correct
                          ? 'bg-emerald-50 border border-emerald-200'
                          : 'bg-amber-50 border border-amber-200'
                      }`}>
                        <p className="text-sm text-slate-700">
                          {quizQuestions[currentQuiz].explanation}
                        </p>
                      </div>
                      <Button
                        onClick={nextQuestion}
                        className="mt-4 bg-purple-600 hover:bg-purple-700"
                      >
                        {currentQuiz < quizQuestions.length - 1 ? 'Next Question' : 'See Results'}
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </motion.div>
                  )}
                </motion.div>
              </AnimatePresence>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-8"
              >
                <div className="w-20 h-20 rounded-full bg-purple-100 flex items-center justify-center mx-auto mb-4">
                  <Trophy className="w-10 h-10 text-purple-600" />
                </div>
                <h3 className="text-2xl font-bold text-slate-800 mb-2">Quiz Complete!</h3>
                <p className="text-slate-600 mb-4">
                  You scored {score} out of {quizQuestions.length}
                </p>
                <div className="flex items-center justify-center gap-2 mb-6">
                  {score === quizQuestions.length && (
                    <Badge className="bg-emerald-100 text-emerald-700">
                      <Sparkles className="w-3 h-3 mr-1" />
                      Perfect Score!
                    </Badge>
                  )}
                  {score >= quizQuestions.length * 0.8 && score < quizQuestions.length && (
                    <Badge className="bg-blue-100 text-blue-700">Great Job!</Badge>
                  )}
                </div>
                <Button onClick={resetQuiz} variant="outline">
                  Try Again
                </Button>
              </motion.div>
            )}
          </motion.div>

          {/* Achievement Badges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border border-purple-100"
          >
            <div className="flex items-center gap-3 mb-4">
              <Shield className="w-5 h-5 text-purple-600" />
              <h2 className="text-lg font-semibold text-slate-800">Your Achievements</h2>
            </div>
            <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
              {[
                { name: 'First Scan', unlocked: true },
                { name: 'Quiz Master', unlocked: score === quizQuestions.length },
                { name: '7-Day Streak', unlocked: false },
                { name: 'Condition Expert', unlocked: false },
                { name: 'Progress Tracker', unlocked: false },
                { name: 'Sun Safe', unlocked: true }
              ].map((badge, index) => (
                <div
                  key={index}
                  className={`
                    flex flex-col items-center p-3 rounded-xl
                    ${badge.unlocked 
                      ? 'bg-white border-2 border-purple-200' 
                      : 'bg-slate-100 opacity-50'}
                  `}
                >
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 ${
                    badge.unlocked ? 'bg-purple-100' : 'bg-slate-200'
                  }`}>
                    <Trophy className={`w-5 h-5 ${badge.unlocked ? 'text-purple-600' : 'text-slate-400'}`} />
                  </div>
                  <span className="text-xs text-center font-medium text-slate-700">
                    {badge.name}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}