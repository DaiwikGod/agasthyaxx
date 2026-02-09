import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Search, 
  BookOpen, 
  AlertCircle, 
  Pill, 
  Shield, 
  ChevronRight,
  X,
  ExternalLink
} from 'lucide-react';

const conditions = [
  {
    id: 1,
    name: 'Eczema (Atopic Dermatitis)',
    category: 'inflammatory',
    severity: 'varies',
    image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=300&h=200&fit=crop',
    description: 'A chronic condition causing dry, itchy, inflamed skin patches.',
    symptoms: ['Dry, scaly skin', 'Intense itching', 'Red or brownish patches', 'Small raised bumps that may leak fluid'],
    causes: ['Genetic factors', 'Immune system dysfunction', 'Environmental triggers', 'Skin barrier defects'],
    prevention: ['Moisturize regularly', 'Avoid harsh soaps', 'Use lukewarm water', 'Identify and avoid triggers'],
    treatment: ['Moisturizers', 'Topical corticosteroids', 'Antihistamines', 'Phototherapy']
  },
  {
    id: 2,
    name: 'Psoriasis',
    category: 'autoimmune',
    severity: 'moderate',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=300&h=200&fit=crop',
    description: 'An autoimmune condition causing rapid skin cell buildup resulting in scales and red patches.',
    symptoms: ['Thick, silvery scales', 'Dry, cracked skin', 'Itching or burning', 'Swollen, stiff joints'],
    causes: ['Immune system overactivity', 'Genetic predisposition', 'Stress', 'Infections'],
    prevention: ['Manage stress', 'Avoid skin injuries', 'Maintain healthy weight', 'Limit alcohol'],
    treatment: ['Topical treatments', 'Light therapy', 'Systemic medications', 'Biologics']
  },
  {
    id: 3,
    name: 'Contact Dermatitis',
    category: 'allergic',
    severity: 'mild',
    image: 'https://images.unsplash.com/photo-1584515933487-779824d29309?w=300&h=200&fit=crop',
    description: 'Skin inflammation caused by direct contact with allergens or irritants.',
    symptoms: ['Red rash', 'Itching', 'Blisters', 'Swelling'],
    causes: ['Cosmetics', 'Jewelry metals', 'Plants like poison ivy', 'Cleaning products'],
    prevention: ['Identify triggers', 'Wear protective gloves', 'Patch test new products', 'Rinse skin after contact'],
    treatment: ['Avoid irritant', 'Cool compresses', 'Anti-itch creams', 'Oral antihistamines']
  },
  {
    id: 4,
    name: 'Acne Vulgaris',
    category: 'inflammatory',
    severity: 'varies',
    image: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=300&h=200&fit=crop',
    description: 'Common skin condition occurring when hair follicles become clogged with oil and dead skin.',
    symptoms: ['Blackheads', 'Whiteheads', 'Papules and pustules', 'Cystic lesions'],
    causes: ['Excess oil production', 'Bacteria', 'Hormonal changes', 'Certain medications'],
    prevention: ['Gentle cleansing', 'Non-comedogenic products', 'Avoid touching face', 'Healthy diet'],
    treatment: ['Benzoyl peroxide', 'Retinoids', 'Antibiotics', 'Hormonal therapy']
  },
  {
    id: 5,
    name: 'Rosacea',
    category: 'inflammatory',
    severity: 'moderate',
    image: 'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=300&h=200&fit=crop',
    description: 'Chronic skin condition causing facial redness, visible blood vessels, and sometimes acne-like bumps.',
    symptoms: ['Facial redness', 'Visible blood vessels', 'Swollen bumps', 'Eye irritation'],
    causes: ['Blood vessel abnormalities', 'Genetics', 'Demodex mites', 'H. pylori bacteria'],
    prevention: ['Avoid triggers', 'Sun protection', 'Gentle skincare', 'Stress management'],
    treatment: ['Topical medications', 'Oral antibiotics', 'Laser therapy', 'Lifestyle changes']
  },
  {
    id: 6,
    name: 'Fungal Infection (Ringworm)',
    category: 'infectious',
    severity: 'mild',
    image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=300&h=200&fit=crop',
    description: 'Contagious fungal infection causing ring-shaped, scaly patches on the skin.',
    symptoms: ['Ring-shaped rash', 'Scaly border', 'Itching', 'Hair loss in affected area'],
    causes: ['Dermatophyte fungi', 'Direct contact', 'Contaminated objects', 'Warm, moist environments'],
    prevention: ['Keep skin dry', 'Don\'t share personal items', 'Wear sandals in public areas', 'Treat infected pets'],
    treatment: ['Antifungal creams', 'Oral antifungals', 'Keep area clean and dry', 'Continue treatment after clearing']
  },
  {
    id: 7,
    name: 'Vitiligo',
    category: 'autoimmune',
    severity: 'varies',
    image: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=300&h=200&fit=crop',
    description: 'Condition where skin loses pigment cells, causing discolored patches.',
    symptoms: ['White patches on skin', 'Premature whitening of hair', 'Loss of color in mouth/nose', 'Change in eye color'],
    causes: ['Autoimmune destruction of melanocytes', 'Genetic factors', 'Oxidative stress', 'Nerve damage'],
    prevention: ['Protect from sun damage', 'Avoid skin trauma', 'Manage stress', 'Regular monitoring'],
    treatment: ['Topical corticosteroids', 'Light therapy', 'Depigmentation', 'Skin grafting']
  },
  {
    id: 8,
    name: 'Lupus Skin Manifestations',
    category: 'systemic',
    severity: 'moderate',
    image: 'https://images.unsplash.com/photo-1551884170-09fb70a3a2ed?w=300&h=200&fit=crop',
    description: 'Skin symptoms associated with systemic lupus erythematosus (SLE).',
    symptoms: ['Butterfly-shaped facial rash', 'Photosensitivity', 'Discoid lesions', 'Mouth ulcers'],
    causes: ['Autoimmune dysfunction', 'Genetic factors', 'UV light exposure', 'Hormonal influences'],
    prevention: ['Sun protection', 'Avoid UV exposure', 'Stress management', 'Regular monitoring'],
    treatment: ['Antimalarial drugs', 'Topical steroids', 'Immunosuppressants', 'Lifestyle modifications']
  }
];

const categories = [
  { value: 'all', label: 'All Conditions' },
  { value: 'inflammatory', label: 'Inflammatory' },
  { value: 'autoimmune', label: 'Autoimmune' },
  { value: 'allergic', label: 'Allergic' },
  { value: 'infectious', label: 'Infectious' },
  { value: 'systemic', label: 'Systemic' }
];

export default function Database() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedCondition, setSelectedCondition] = useState(null);

  const filteredConditions = conditions.filter(condition => {
    const matchesSearch = condition.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         condition.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || condition.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-500 shadow-lg shadow-blue-200 mb-4">
            <BookOpen className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Condition Database</h1>
          <p className="text-slate-600">
            Browse our comprehensive library of skin conditions
          </p>
        </motion.div>

        {/* Search and Filters */}
        <div className="space-y-4 mb-8">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <Input
              placeholder="Search conditions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 h-14 text-lg rounded-xl border-slate-200"
            />
          </div>
          
          <Tabs value={selectedCategory} onValueChange={setSelectedCategory}>
            <TabsList className="w-full justify-start overflow-x-auto flex-nowrap bg-slate-100 p-1 rounded-xl">
              {categories.map(cat => (
                <TabsTrigger 
                  key={cat.value} 
                  value={cat.value}
                  className="rounded-lg px-4 whitespace-nowrap"
                >
                  {cat.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>

        {/* Conditions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredConditions.map((condition, index) => (
              <motion.div
                key={condition.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => setSelectedCondition(condition)}
                className="group cursor-pointer"
              >
                <div className="bg-white rounded-2xl overflow-hidden border border-slate-100 hover:border-slate-200 hover:shadow-xl transition-all duration-300">
                  <div className="relative h-40 overflow-hidden">
                    <img 
                      src={condition.image} 
                      alt={condition.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <Badge 
                      className={`absolute top-3 right-3 capitalize
                        ${condition.category === 'inflammatory' ? 'bg-orange-100 text-orange-700' : ''}
                        ${condition.category === 'autoimmune' ? 'bg-purple-100 text-purple-700' : ''}
                        ${condition.category === 'allergic' ? 'bg-pink-100 text-pink-700' : ''}
                        ${condition.category === 'infectious' ? 'bg-red-100 text-red-700' : ''}
                        ${condition.category === 'systemic' ? 'bg-blue-100 text-blue-700' : ''}
                      `}
                    >
                      {condition.category}
                    </Badge>
                  </div>
                  <div className="p-5">
                    <h3 className="font-semibold text-slate-800 mb-2 group-hover:text-blue-600 transition-colors">
                      {condition.name}
                    </h3>
                    <p className="text-sm text-slate-600 line-clamp-2">
                      {condition.description}
                    </p>
                    <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-100">
                      <span className={`text-xs font-medium capitalize px-2 py-1 rounded-full
                        ${condition.severity === 'mild' ? 'bg-green-100 text-green-700' : ''}
                        ${condition.severity === 'moderate' ? 'bg-amber-100 text-amber-700' : ''}
                        ${condition.severity === 'varies' ? 'bg-slate-100 text-slate-700' : ''}
                      `}>
                        {condition.severity} severity
                      </span>
                      <ChevronRight className="w-5 h-5 text-slate-400 group-hover:text-blue-500 group-hover:translate-x-1 transition-all" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Condition Detail Modal */}
        <AnimatePresence>
          {selectedCondition && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
              onClick={() => setSelectedCondition(null)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="relative h-56">
                  <img 
                    src={selectedCondition.image} 
                    alt={selectedCondition.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
                  <Button
                    size="icon"
                    variant="ghost"
                    className="absolute top-4 right-4 text-white hover:bg-white/20 rounded-full"
                    onClick={() => setSelectedCondition(null)}
                  >
                    <X className="w-5 h-5" />
                  </Button>
                  <div className="absolute bottom-4 left-6 right-6">
                    <Badge className="mb-2 capitalize bg-white/20 text-white border-white/30">
                      {selectedCondition.category}
                    </Badge>
                    <h2 className="text-2xl font-bold text-white">{selectedCondition.name}</h2>
                  </div>
                </div>

                <div className="p-6 space-y-6">
                  <p className="text-slate-600">{selectedCondition.description}</p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl bg-red-50 border border-red-100">
                      <div className="flex items-center gap-2 mb-3">
                        <AlertCircle className="w-5 h-5 text-red-600" />
                        <h3 className="font-semibold text-slate-800">Symptoms</h3>
                      </div>
                      <ul className="space-y-1">
                        {selectedCondition.symptoms.map((s, i) => (
                          <li key={i} className="text-sm text-slate-600 flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-red-400 mt-2 shrink-0" />
                            {s}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="p-4 rounded-xl bg-blue-50 border border-blue-100">
                      <div className="flex items-center gap-2 mb-3">
                        <ExternalLink className="w-5 h-5 text-blue-600" />
                        <h3 className="font-semibold text-slate-800">Causes</h3>
                      </div>
                      <ul className="space-y-1">
                        {selectedCondition.causes.map((c, i) => (
                          <li key={i} className="text-sm text-slate-600 flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-2 shrink-0" />
                            {c}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-100">
                      <div className="flex items-center gap-2 mb-3">
                        <Shield className="w-5 h-5 text-emerald-600" />
                        <h3 className="font-semibold text-slate-800">Prevention</h3>
                      </div>
                      <ul className="space-y-1">
                        {selectedCondition.prevention.map((p, i) => (
                          <li key={i} className="text-sm text-slate-600 flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2 shrink-0" />
                            {p}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="p-4 rounded-xl bg-purple-50 border border-purple-100">
                      <div className="flex items-center gap-2 mb-3">
                        <Pill className="w-5 h-5 text-purple-600" />
                        <h3 className="font-semibold text-slate-800">Treatment</h3>
                      </div>
                      <ul className="space-y-1">
                        {selectedCondition.treatment.map((t, i) => (
                          <li key={i} className="text-sm text-slate-600 flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-purple-400 mt-2 shrink-0" />
                            {t}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                    <p className="text-sm text-slate-600">
                      <span className="font-medium">Disclaimer:</span> This information is for educational purposes only. 
                      Always consult a healthcare professional for accurate diagnosis and treatment.
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}