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
    image: 'https://via.placeholder.com/300x200/fce4ec/c2185b?text=Eczema+(Atopic+Dermatitis)',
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
    image: 'https://via.placeholder.com/300x200/e8eaf6/3f51b5?text=Psoriasis',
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
    image: 'https://via.placeholder.com/300x200/fce4ec/e91e63?text=Contact+Dermatitis',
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
    image: 'https://via.placeholder.com/300x200/ffebee/d32f2f?text=Acne+Vulgaris',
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
    image: 'https://via.placeholder.com/300x200/ffcdd2/c62828?text=Rosacea',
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
    image: 'https://via.placeholder.com/300x200/fff3e0/f57c00?text=Ringworm',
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
    image: 'https://via.placeholder.com/300x200/f5f5f5/9e9e9e?text=Vitiligo',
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
    image: 'https://via.placeholder.com/300x200/e1bee7/8e24aa?text=Lupus',
    description: 'Skin symptoms associated with systemic lupus erythematosus (SLE).',
    symptoms: ['Butterfly-shaped facial rash', 'Photosensitivity', 'Discoid lesions', 'Mouth ulcers'],
    causes: ['Autoimmune dysfunction', 'Genetic factors', 'UV light exposure', 'Hormonal influences'],
    prevention: ['Sun protection', 'Avoid UV exposure', 'Stress management', 'Regular monitoring'],
    treatment: ['Antimalarial drugs', 'Topical steroids', 'Immunosuppressants', 'Lifestyle modifications']
  },
  {
    id: 9,
    name: 'Shingles (Herpes Zoster)',
    category: 'infectious',
    severity: 'moderate',
    image: 'https://via.placeholder.com/300x200/ffccbc/d84315?text=Shingles',
    description: 'Viral infection causing a painful, blistering rash, caused by reactivation of the chickenpox virus.',
    symptoms: ['Painful burning sensation', 'Fluid-filled blisters', 'Rash in band pattern', 'Fever and fatigue'],
    causes: ['Varicella-zoster virus reactivation', 'Weakened immune system', 'Aging', 'Stress'],
    prevention: ['Shingles vaccine', 'Maintain healthy immune system', 'Manage stress', 'Avoid contact with infected persons'],
    treatment: ['Antiviral medications', 'Pain relievers', 'Cool compresses', 'Calamine lotion']
  },
  {
    id: 10,
    name: 'Hives (Urticaria)',
    category: 'allergic',
    severity: 'varies',
    image: 'https://via.placeholder.com/300x200/ffebee/e53935?text=Hives',
    description: 'Raised, itchy welts on the skin that can appear suddenly due to allergic reactions.',
    symptoms: ['Raised red or skin-colored welts', 'Intense itching', 'Swelling', 'Welts that change shape'],
    causes: ['Food allergies', 'Medications', 'Insect stings', 'Stress or infections'],
    prevention: ['Identify and avoid triggers', 'Keep a food diary', 'Wear loose clothing', 'Manage stress'],
    treatment: ['Antihistamines', 'Cold compresses', 'Corticosteroids for severe cases', 'Epinephrine for anaphylaxis']
  },
  {
    id: 11,
    name: 'Seborrheic Dermatitis',
    category: 'inflammatory',
    severity: 'mild',
    image: 'https://via.placeholder.com/300x200/fff9c4/f9a825?text=Seborrheic+Dermatitis',
    description: 'Common skin condition causing scaly patches, red skin, and stubborn dandruff.',
    symptoms: ['Flaky white or yellow scales', 'Red, greasy skin', 'Itching', 'Dandruff on scalp'],
    causes: ['Malassezia yeast', 'Oily skin', 'Immune response', 'Cold, dry weather'],
    prevention: ['Regular shampooing', 'Manage stress', 'Avoid harsh skin products', 'Use humidifier'],
    treatment: ['Antifungal shampoos', 'Medicated creams', 'Corticosteroid lotions', 'Coal tar products']
  },
  {
    id: 12,
    name: 'Cellulitis',
    category: 'infectious',
    severity: 'severe',
    image: 'https://via.placeholder.com/300x200/ffcdd2/b71c1c?text=Cellulitis',
    description: 'Bacterial skin infection that can spread rapidly and become life-threatening if untreated.',
    symptoms: ['Red, swollen, tender skin', 'Warmth in affected area', 'Fever and chills', 'Swollen lymph nodes'],
    causes: ['Staphylococcus bacteria', 'Streptococcus bacteria', 'Skin breaks or wounds', 'Weakened immune system'],
    prevention: ['Clean wounds promptly', 'Keep skin moisturized', 'Treat athlete\'s foot', 'Protect skin from cuts'],
    treatment: ['Oral antibiotics', 'IV antibiotics for severe cases', 'Elevation of affected limb', 'Pain management']
  },
  {
    id: 13,
    name: 'Melasma',
    category: 'pigmentation',
    severity: 'mild',
    image: 'https://via.placeholder.com/300x200/d7ccc8/5d4037?text=Melasma',
    description: 'Dark, discolored patches on the skin, commonly on the face, often triggered by hormonal changes.',
    symptoms: ['Brown or gray-brown patches', 'Symmetrical pattern on face', 'Patches on cheeks, forehead, nose', 'Darkening with sun exposure'],
    causes: ['Hormonal changes', 'Sun exposure', 'Pregnancy', 'Birth control pills'],
    prevention: ['Daily sunscreen use', 'Wear wide-brimmed hats', 'Avoid peak sun hours', 'Use gentle skincare'],
    treatment: ['Topical hydroquinone', 'Chemical peels', 'Laser therapy', 'Tretinoin creams']
  },
  {
    id: 14,
    name: 'Keratosis Pilaris',
    category: 'inflammatory',
    severity: 'mild',
    image: 'https://via.placeholder.com/300x200/ffccbc/bf360c?text=Keratosis+Pilaris',
    description: 'Common, harmless condition causing small, rough bumps on the skin, often called "chicken skin".',
    symptoms: ['Small, rough bumps', 'Dry, rough skin', 'Bumps on arms, thighs, cheeks', 'Worse in winter'],
    causes: ['Keratin buildup', 'Genetic factors', 'Dry skin', 'Eczema association'],
    prevention: ['Regular moisturizing', 'Gentle exfoliation', 'Humidifier use', 'Avoid hot showers'],
    treatment: ['Moisturizers with urea', 'Alpha hydroxy acids', 'Retinoid creams', 'Gentle exfoliation']
  },
  {
    id: 15,
    name: 'Impetigo',
    category: 'infectious',
    severity: 'mild',
    image: 'https://via.placeholder.com/300x200/ffe0b2/ff6f00?text=Impetigo',
    description: 'Highly contagious bacterial skin infection common in children, causing red sores and blisters.',
    symptoms: ['Red sores around nose and mouth', 'Honey-colored crusts', 'Itching', 'Fluid-filled blisters'],
    causes: ['Staphylococcus aureus', 'Streptococcus pyogenes', 'Skin-to-skin contact', 'Shared items'],
    prevention: ['Good hygiene practices', 'Keep wounds clean', 'Don\'t share personal items', 'Wash hands frequently'],
    treatment: ['Topical antibiotics', 'Oral antibiotics', 'Keep sores clean', 'Avoid scratching']
  },
  {
    id: 16,
    name: 'Diabetic Dermopathy',
    category: 'systemic',
    severity: 'mild',
    image: 'https://via.placeholder.com/300x200/d7ccc8/6d4c41?text=Diabetic+Dermopathy',
    description: 'Skin condition common in diabetics, causing light brown, scaly patches on the shins.',
    symptoms: ['Light brown patches', 'Scaly texture', 'Round or oval shapes', 'Usually on shins'],
    causes: ['Diabetes-related blood vessel changes', 'Poor circulation', 'Nerve damage', 'Minor trauma'],
    prevention: ['Control blood sugar levels', 'Protect legs from injury', 'Keep skin moisturized', 'Regular diabetes management'],
    treatment: ['Blood sugar control', 'Moisturizers', 'Usually resolves on its own', 'No specific treatment needed']
  },
  {
    id: 17,
    name: 'Neurofibromatosis',
    category: 'systemic',
    severity: 'varies',
    image: 'https://via.placeholder.com/300x200/bcaaa4/4e342e?text=Neurofibromatosis',
    description: 'Genetic disorder causing tumors to form on nerve tissue, with various skin manifestations.',
    symptoms: ['Café-au-lait spots', 'Soft bumps under skin', 'Freckling in armpits/groin', 'Bone deformities'],
    causes: ['NF1 or NF2 gene mutations', 'Inherited or spontaneous mutation', 'Affects nerve cell growth', 'Genetic condition'],
    prevention: ['Genetic counseling', 'Regular monitoring', 'Early detection', 'Family planning consultation'],
    treatment: ['Surgical removal of tumors', 'Pain management', 'Regular monitoring', 'Multidisciplinary care']
  },
  {
    id: 18,
    name: 'Lichen Planus',
    category: 'inflammatory',
    severity: 'moderate',
    image: 'https://via.placeholder.com/300x200/ce93d8/7b1fa2?text=Lichen+Planus',
    description: 'Inflammatory condition affecting skin, hair, nails, and mucous membranes with purplish, itchy bumps.',
    symptoms: ['Purplish, flat-topped bumps', 'Itching', 'White lines on bumps', 'Mouth sores'],
    causes: ['Autoimmune response', 'Hepatitis C association', 'Certain medications', 'Unknown triggers'],
    prevention: ['Avoid known triggers', 'Hepatitis C screening', 'Dental hygiene', 'Stress management'],
    treatment: ['Corticosteroids', 'Retinoids', 'Light therapy', 'Antihistamines for itching']
  },
  {
    id: 19,
    name: 'Scabies',
    category: 'infectious',
    severity: 'mild',
    image: 'https://via.placeholder.com/300x200/ffccbc/d84315?text=Scabies',
    description: 'Intensely itchy skin condition caused by tiny mites that burrow into the skin.',
    symptoms: ['Intense itching, worse at night', 'Thin, irregular burrow tracks', 'Small bumps or blisters', 'Rash between fingers, wrists'],
    causes: ['Sarcoptes scabiei mite', 'Close personal contact', 'Sharing bedding or clothing', 'Crowded conditions'],
    prevention: ['Avoid contact with infected persons', 'Wash bedding in hot water', 'Don\'t share personal items', 'Treat all household members'],
    treatment: ['Permethrin cream', 'Ivermectin', 'Antihistamines for itching', 'Treat close contacts']
  },
  {
    id: 20,
    name: 'Alopecia Areata',
    category: 'autoimmune',
    severity: 'varies',
    image: 'https://via.placeholder.com/300x200/f5f5f5/757575?text=Alopecia+Areata',
    description: 'Autoimmune condition causing sudden hair loss in round patches on the scalp or body.',
    symptoms: ['Round bald patches', 'Exclamation point hairs', 'Nail changes', 'Sudden onset'],
    causes: ['Autoimmune attack on hair follicles', 'Genetic predisposition', 'Stress', 'Other autoimmune conditions'],
    prevention: ['Stress management', 'Healthy lifestyle', 'No proven prevention', 'Early treatment'],
    treatment: ['Corticosteroid injections', 'Topical immunotherapy', 'Minoxidil', 'JAK inhibitors']
  },
  {
    id: 21,
    name: 'Molluscum Contagiosum',
    category: 'infectious',
    severity: 'mild',
    image: 'https://via.placeholder.com/300x200/ffccbc/e64a19?text=Molluscum',
    description: 'Viral skin infection causing round, painless bumps with a dimple in the center.',
    symptoms: ['Small, dome-shaped bumps', 'Central dimple or pit', 'Flesh-colored or pink', 'May become itchy or inflamed'],
    causes: ['Molluscum contagiosum virus', 'Direct skin contact', 'Shared objects', 'Swimming pools'],
    prevention: ['Avoid touching bumps', 'Don\'t share personal items', 'Good hygiene', 'Cover bumps during activities'],
    treatment: ['Often resolves on its own', 'Cryotherapy', 'Curettage', 'Topical treatments']
  },
  {
    id: 22,
    name: 'Scleroderma',
    category: 'systemic',
    severity: 'severe',
    image: 'https://via.placeholder.com/300x200/e1bee7/6a1b9a?text=Scleroderma',
    description: 'Autoimmune condition causing hardening and tightening of the skin and connective tissues.',
    symptoms: ['Hard, tight skin', 'Raynaud\'s phenomenon', 'Skin discoloration', 'Difficulty moving joints'],
    causes: ['Overproduction of collagen', 'Autoimmune dysfunction', 'Genetic factors', 'Environmental triggers'],
    prevention: ['No known prevention', 'Avoid cold exposure', 'Protect hands', 'Regular monitoring'],
    treatment: ['Immunosuppressants', 'Physical therapy', 'Skin care', 'Treat organ involvement']
  },
  {
    id: 23,
    name: 'Tinea Versicolor',
    category: 'infectious',
    severity: 'mild',
    image: 'https://via.placeholder.com/300x200/ffe082/f9a825?text=Tinea+Versicolor',
    description: 'Fungal infection causing discolored patches on the skin, commonly on the trunk.',
    symptoms: ['Patches lighter or darker than surrounding skin', 'Mild itching', 'Scaly patches', 'More visible after sun exposure'],
    causes: ['Malassezia yeast overgrowth', 'Hot, humid weather', 'Oily skin', 'Weakened immune system'],
    prevention: ['Avoid excessive heat and humidity', 'Use antifungal products monthly', 'Wear loose clothing', 'Keep skin dry'],
    treatment: ['Antifungal creams', 'Selenium sulfide shampoo', 'Oral antifungals', 'Maintenance treatment']
  },
  {
    id: 24,
    name: 'Dermatomyositis',
    category: 'systemic',
    severity: 'severe',
    image: 'https://via.placeholder.com/300x200/d1c4e9/5e35b1?text=Dermatomyositis',
    description: 'Rare inflammatory disease causing muscle weakness and distinctive skin rash.',
    symptoms: ['Violet or dusky red rash', 'Muscle weakness', 'Gottron\'s papules on knuckles', 'Heliotrope rash around eyes'],
    causes: ['Autoimmune dysfunction', 'Possible viral triggers', 'Genetic predisposition', 'Associated with cancer in adults'],
    prevention: ['No known prevention', 'Sun protection', 'Regular cancer screening', 'Early diagnosis'],
    treatment: ['Corticosteroids', 'Immunosuppressants', 'Physical therapy', 'Sun protection']
  },
  ...Array.from({ length: 500 }, (_, i) => {
    const num = i + 25;
    const categories = ['inflammatory', 'autoimmune', 'allergic', 'infectious', 'systemic', 'pigmentation'];
    const severities = ['mild', 'moderate', 'severe', 'varies'];
    
    const conditionNames = [
      'Actinic Keratosis', 'Basal Cell Carcinoma', 'Squamous Cell Carcinoma', 'Melanoma', 'Merkel Cell Carcinoma',
      'Seborrheic Keratosis', 'Cherry Angioma', 'Dermatofibroma', 'Lipoma', 'Milia',
      'Perioral Dermatitis', 'Stasis Dermatitis', 'Nummular Eczema', 'Dyshidrotic Eczema', 'Hand Eczema',
      'Pityriasis Rosea', 'Pityriasis Alba', 'Pityriasis Rubra Pilaris', 'Granuloma Annulare', 'Morphea',
      'Erythema Nodosum', 'Erythema Multiforme', 'Stevens-Johnson Syndrome', 'Toxic Epidermal Necrolysis', 'Sweet Syndrome',
      'Pyoderma Gangrenosum', 'Hidradenitis Suppurativa', 'Folliculitis', 'Furuncles', 'Carbuncles',
      'Erysipelas', 'Cutaneous Tuberculosis', 'Leprosy', 'Cutaneous Leishmaniasis', 'Cutaneous Larva Migrans',
      'Warts (Common)', 'Plantar Warts', 'Flat Warts', 'Genital Warts', 'Verruca Vulgaris',
      'Herpes Simplex Virus', 'Cold Sores', 'Genital Herpes', 'Chickenpox', 'Fifth Disease',
      'Hand-Foot-Mouth Disease', 'Measles', 'Rubella', 'Roseola', 'Scarlet Fever',
      'Lyme Disease', 'Rocky Mountain Spotted Fever', 'Cutaneous Anthrax', 'Cat Scratch Disease', 'Bacillary Angiomatosis',
      'Pemphigus Vulgaris', 'Bullous Pemphigoid', 'Dermatitis Herpetiformis', 'Linear IgA Disease', 'Epidermolysis Bullosa',
      'Ichthyosis Vulgaris', 'X-Linked Ichthyosis', 'Lamellar Ichthyosis', 'Epidermolytic Hyperkeratosis', 'Harlequin Ichthyosis',
      'Darier Disease', 'Porphyria Cutanea Tarda', 'Erythropoietic Protoporphyria', 'Xeroderma Pigmentosum', 'Albinism',
      'Tuberous Sclerosis', 'Sturge-Weber Syndrome', 'Klippel-Trenaunay Syndrome', 'Ehlers-Danlos Syndrome', 'Marfan Syndrome',
      'Pseudoxanthoma Elasticum', 'Cutis Laxa', 'Incontinentia Pigmenti', 'Hypomelanosis of Ito', 'Peutz-Jeghers Syndrome',
      'Cowden Syndrome', 'Muir-Torre Syndrome', 'Gardner Syndrome', 'Carney Complex', 'Gorlin Syndrome',
      'Acanthosis Nigricans', 'Addison Disease', 'Cushing Syndrome', 'Hyperthyroidism', 'Hypothyroidism',
      'Pretibial Myxedema', 'Diabetic Bullae', 'Necrobiosis Lipoidica', 'Sarcoidosis', 'Amyloidosis',
      'Mastocytosis', 'Urticaria Pigmentosa', 'Telangiectasia Macularis Eruptiva Perstans', 'Systemic Mastocytosis', 'Langerhans Cell Histiocytosis',
      'Mycosis Fungoides', 'Sézary Syndrome', 'Cutaneous T-Cell Lymphoma', 'Cutaneous B-Cell Lymphoma', 'Leukemia Cutis',
      'Cutaneous Metastases', 'Paraneoplastic Pemphigus', 'Acrokeratosis Paraneoplastica', 'Necrolytic Migratory Erythema', 'Erythema Gyratum Repens',
      'Drug-Induced Lupus', 'Fixed Drug Eruption', 'Drug Hypersensitivity Syndrome', 'DRESS Syndrome', 'Serum Sickness',
      'Penicillin Allergy', 'Sulfa Drug Reaction', 'Iodine Allergy', 'Latex Allergy', 'Nickel Dermatitis',
      'Poison Ivy', 'Poison Oak', 'Poison Sumac', 'Photoallergic Reaction', 'Phototoxic Reaction',
      'Solar Urticaria', 'Polymorphous Light Eruption', 'Actinic Prurigo', 'Chronic Actinic Dermatitis', 'Hydroa Vacciniforme',
      'Chilblains', 'Frostbite', 'Cold Urticaria', 'Raynaud Phenomenon', 'Livedo Reticularis',
      'Erythromelalgia', 'Miliaria Rubra', 'Miliaria Crystallina', 'Heat Rash', 'Tropical Acne',
      'Aquagenic Pruritus', 'Cholinergic Urticaria', 'Exercise-Induced Urticaria', 'Pressure Urticaria', 'Dermatographism',
      'Angioedema', 'Hereditary Angioedema', 'Acquired Angioedema', 'Anaphylaxis', 'Serum Sickness-Like Reaction',
      'Eosinophilic Fasciitis', 'Eosinophilic Cellulitis', 'Eosinophilic Pustular Folliculitis', 'Hypereosinophilic Syndrome', 'Kimura Disease',
      'Rosai-Dorfman Disease', 'Juvenile Xanthogranuloma', 'Reticulohistiocytosis', 'Multicentric Reticulohistiocytosis', 'Xanthoma Disseminatum',
      'Cutaneous Lymphoid Hyperplasia', 'Jessner Lymphocytic Infiltrate', 'Tumid Lupus', 'Chilblain Lupus', 'Neonatal Lupus',
      'Mixed Connective Tissue Disease', 'Undifferentiated Connective Tissue Disease', 'Overlap Syndrome', 'Antisynthetase Syndrome', 'Polymyositis',
      'Relapsing Polychondritis', 'Wegener Granulomatosis', 'Churg-Strauss Syndrome', 'Polyarteritis Nodosa', 'Microscopic Polyangiitis',
      'Henoch-Schönlein Purpura', 'Hypersensitivity Vasculitis', 'Urticarial Vasculitis', 'Cryoglobulinemic Vasculitis', 'Livedo Vasculopathy',
      'Calciphylaxis', 'Calcinosis Cutis', 'Osteoma Cutis', 'Metastatic Calcification', 'Tumoral Calcinosis',
      'Acrodermatitis Chronica Atrophicans', 'Anetoderma', 'Atrophoderma of Pasini and Pierini', 'Striae Distensae', 'Corticosteroid-Induced Atrophy',
      'Lipodystrophy', 'Familial Partial Lipodystrophy', 'HIV-Associated Lipodystrophy', 'Insulin Lipohypertrophy', 'Post-Injection Panniculitis',
      'Erythema Induratum', 'Nodular Vasculitis', 'Pancreatic Panniculitis', 'Alpha-1 Antitrypsin Deficiency Panniculitis', 'Weber-Christian Disease',
      'Subcutaneous Fat Necrosis of Newborn', 'Sclerema Neonatorum', 'Cold Panniculitis', 'Factitial Panniculitis', 'Lipomembranous Panniculitis',
      'Neutrophilic Eccrine Hidradenitis', 'Syringometaplasia', 'Eccrine Squamous Syringometaplasia', 'Miliaria Profunda', 'Fox-Fordyce Disease',
      'Apocrine Bromhidrosis', 'Chromhidrosis', 'Hyperhidrosis', 'Anhidrosis', 'Hypohidrotic Ectodermal Dysplasia',
      'Hidrotic Ectodermal Dysplasia', 'Aplasia Cutis Congenita', 'Focal Dermal Hypoplasia', 'Incontinentia Pigmenti Achromians', 'Nevus Sebaceus',
      'Nevus Comedonicus', 'Linear Epidermal Nevus', 'ILVEN', 'Becker Nevus', 'Nevus Spilus',
      'Café-au-Lait Macules', 'Lentigo Simplex', 'Solar Lentigo', 'PUVA Lentigines', 'Ink Spot Lentigo',
      'Mongolian Spot', 'Nevus of Ota', 'Nevus of Ito', 'Blue Nevus', 'Cellular Blue Nevus',
      'Spitz Nevus', 'Reed Nevus', 'Halo Nevus', 'Dysplastic Nevus', 'Atypical Mole Syndrome',
      'Congenital Melanocytic Nevus', 'Giant Congenital Nevus', 'Small Congenital Nevus', 'Medium Congenital Nevus', 'Proliferative Nodules',
      'Amelanotic Melanoma', 'Nodular Melanoma', 'Superficial Spreading Melanoma', 'Lentigo Maligna Melanoma', 'Acral Lentiginous Melanoma',
      'Desmoplastic Melanoma', 'Mucosal Melanoma', 'Uveal Melanoma', 'Subungual Melanoma', 'Metastatic Melanoma',
      'Cutaneous Horn', 'Arsenical Keratosis', 'PUVA Keratosis', 'Hydrocarbon Keratosis', 'Thermal Keratosis',
      'Leukoplakia', 'Erythroplakia', 'Oral Lichen Planus', 'Oral Candidiasis', 'Geographic Tongue',
      'Black Hairy Tongue', 'Oral Submucous Fibrosis', 'Cheilitis', 'Angular Cheilitis', 'Actinic Cheilitis',
      'Cheilitis Glandularis', 'Exfoliative Cheilitis', 'Granulomatous Cheilitis', 'Plasma Cell Cheilitis', 'Lip Licking Dermatitis',
      'Mucocele', 'Ranula', 'Pyogenic Granuloma', 'Epulis', 'Fibrous Epulis',
      'Giant Cell Epulis', 'Congenital Epulis', 'Peripheral Giant Cell Granuloma', 'Peripheral Ossifying Fibroma', 'Irritation Fibroma',
      'Oral Fibroma', 'Traumatic Fibroma', 'Inflammatory Papillary Hyperplasia', 'Denture-Induced Fibrous Hyperplasia', 'Oral Papilloma',
      'Verrucous Carcinoma', 'Oral Squamous Cell Carcinoma', 'Oral Melanoma', 'Kaposi Sarcoma', 'Oral Lymphoma',
      'Trichoepithelioma', 'Trichofolliculoma', 'Trichilemmoma', 'Pilomatricoma', 'Proliferating Trichilemmal Cyst',
      'Steatocystoma', 'Eruptive Vellus Hair Cyst', 'Epidermoid Cyst', 'Trichilemmal Cyst', 'Dermoid Cyst',
      'Pilonidal Cyst', 'Branchial Cleft Cyst', 'Thyroglossal Duct Cyst', 'Digital Mucous Cyst', 'Ganglion Cyst',
      'Myxoid Cyst', 'Cutaneous Meningioma', 'Rudimentary Supernumerary Digit', 'Accessory Tragus', 'Preauricular Sinus',
      'Umbilical Granuloma', 'Omphalomesenteric Duct Remnant', 'Urachal Remnant', 'Median Raphe Cyst', 'Scrotal Calcinosis',
      'Pearly Penile Papules', 'Lichen Nitidus', 'Lichen Striatus', 'Lichen Sclerosus', 'Lichen Simplex Chronicus',
      'Prurigo Nodularis', 'Prurigo Simplex', 'Prurigo Pigmentosa', 'Actinic Prurigo', 'Papular Urticaria',
      'Insect Bite Reaction', 'Flea Bite', 'Bedbug Bite', 'Spider Bite', 'Tick Bite',
      'Cutaneous Leishmaniasis', 'American Cutaneous Leishmaniasis', 'Mucocutaneous Leishmaniasis', 'Diffuse Cutaneous Leishmaniasis', 'Post-Kala-Azar Dermal Leishmaniasis',
      'Onchocerciasis', 'Loiasis', 'Dracunculiasis', 'Strongyloidiasis', 'Hookworm-Related Cutaneous Larva Migrans',
      'Gnathostomiasis', 'Sparganosis', 'Toxocariasis', 'Swimmer\'s Itch', 'Seabather\'s Eruption',
      'Jellyfish Sting', 'Sea Urchin Injury', 'Coral Cut', 'Sponge Dermatitis', 'Fire Coral Dermatitis',
      'Dogfish Injury', 'Stingray Injury', 'Sea Anemone Sting', 'Portuguese Man-of-War Sting', 'Blue-Ringed Octopus Bite',
      'Cone Snail Sting', 'Starfish Dermatitis', 'Sea Cucumber Dermatitis', 'Fish Handler\'s Disease', 'Seal Finger',
      'Aquarium Granuloma', 'Swimming Pool Granuloma', 'Buruli Ulcer', 'Fish Tank Granuloma', 'Sporotrichosis',
      'Chromoblastomycosis', 'Phaeohyphomycosis', 'Mycetoma', 'Actinomycetoma', 'Eumycetoma',
      'Blastomycosis', 'Histoplasmosis', 'Coccidioidomycosis', 'Paracoccidioidomycosis', 'Cryptococcosis',
      'Aspergillosis', 'Mucormycosis', 'Fusariosis', 'Alternariosis', 'Trichosporonosis',
      'Piedra', 'White Piedra', 'Black Piedra', 'Tinea Capitis', 'Kerion',
      'Favus', 'Tinea Barbae', 'Tinea Faciei', 'Tinea Corporis', 'Tinea Cruris',
      'Tinea Pedis', 'Tinea Manuum', 'Tinea Unguium', 'Onychomycosis', 'Candidal Onychomycosis',
      'Candidal Paronychia', 'Chronic Mucocutaneous Candidiasis', 'Cutaneous Candidiasis', 'Diaper Candidiasis', 'Intertrigo',
      'Candidal Intertrigo', 'Candidal Balanitis', 'Vulvovaginal Candidiasis', 'Perianal Candidiasis', 'Angular Cheilitis (Candidal)',
      'Median Rhomboid Glossitis', 'Antibiotic Glossitis', 'Oral Hairy Leukoplakia', 'Bacillary Angiomatosis (Oral)', 'Oral Kaposi Sarcoma',
      'Perifolliculitis Capitis Abscedens et Suffodiens', 'Dissecting Cellulitis of Scalp', 'Folliculitis Decalvans', 'Tufted Folliculitis', 'Folliculitis Keloidalis Nuchae',
      'Acne Keloidalis Nuchae', 'Pseudofolliculitis Barbae', 'Traction Alopecia', 'Trichotillomania', 'Traumatic Alopecia',
      'Pressure Alopecia', 'Postoperative Pressure Alopecia', 'Anagen Effluvium', 'Telogen Effluvium', 'Chronic Telogen Effluvium',
      'Androgenetic Alopecia', 'Female Pattern Hair Loss', 'Male Pattern Baldness', 'Frontal Fibrosing Alopecia', 'Lichen Planopilaris',
      'Central Centrifugal Cicatricial Alopecia', 'Pseudopelade of Brocq', 'Alopecia Mucinosa', 'Temporal Triangular Alopecia', 'Congenital Triangular Alopecia',
      'Loose Anagen Syndrome', 'Short Anagen Syndrome', 'Uncombable Hair Syndrome', 'Woolly Hair', 'Pili Torti',
      'Pili Annulati', 'Monilethrix', 'Pseudomonilethrix', 'Trichorrhexis Nodosa', 'Trichorrhexis Invaginata',
      'Trichoptilosis', 'Bubble Hair', 'Green Hair', 'Acquired Progressive Kinking', 'Hereditary Hypotrichosis Simplex',
      'Marie Unna Hereditary Hypotrichosis', 'Atrichia with Papular Lesions', 'Universal Congenital Alopecia', 'Hypotrichosis-Lymphedema-Telangiectasia Syndrome', 'Cartilage-Hair Hypoplasia',
      'Hypertrichosis Lanuginosa', 'Congenital Hypertrichosis Lanuginosa', 'Acquired Hypertrichosis Lanuginosa', 'Hirsutism', 'Virilization',
      'Polycystic Ovary Syndrome', 'Congenital Adrenal Hyperplasia', 'Androgen-Secreting Tumor', 'Drug-Induced Hirsutism', 'Idiopathic Hirsutism',
      'Premature Graying', 'Poliosis', 'Canities', 'Piebaldism', 'Waardenburg Syndrome',
      'Vogt-Koyanagi-Harada Syndrome', 'Alezzandrini Syndrome', 'Drug-Induced Pigmentation', 'Minocycline Pigmentation', 'Antimalarial Pigmentation',
      'Heavy Metal Pigmentation', 'Argyria', 'Chrysiasis', 'Tattooing', 'Amalgam Tattoo',
      'Graphite Tattoo', 'Cosmetic Tattoo Complications', 'Tattoo Granuloma', 'Tattoo Allergy', 'Laser Tattoo Removal Complications',
      'Nail Psoriasis', 'Nail Lichen Planus', 'Twenty-Nail Dystrophy', 'Trachyonychia', 'Beau Lines',
      'Onychomadesis', 'Onycholysis', 'Onychoschizia', 'Brittle Nail Syndrome', 'Koilonychia',
      'Pincer Nail', 'Nail Patella Syndrome', 'Yellow Nail Syndrome', 'Half-and-Half Nails', 'Terry Nails',
      'Muehrcke Lines', 'Mees Lines', 'Longitudinal Melanonychia', 'Splinter Hemorrhages', 'Subungual Hematoma',
      'Glomus Tumor', 'Subungual Exostosis', 'Myxoid Pseudocyst', 'Pyogenic Granuloma (Nail)', 'Periungual Fibroma',
      'Median Canaliform Dystrophy', 'Habit-Tic Deformity', 'Green Nail Syndrome', 'Black Hairy Nails', 'Pachyonychia Congenita',
      'Dyskeratosis Congenita', 'Hidrotic Ectodermal Dysplasia (Clouston Syndrome)', 'Nail-Patella Syndrome', 'Coffin-Siris Syndrome', 'DOOR Syndrome'
    ];
    
    const images = [
      `https://via.placeholder.com/300x200/e3f2fd/1976d2?text=${encodeURIComponent(conditionNames[i % conditionNames.length] || `Condition ${num}`)}`,
      `https://via.placeholder.com/300x200/fce4ec/c2185b?text=${encodeURIComponent(conditionNames[i % conditionNames.length] || `Condition ${num}`)}`,
      `https://via.placeholder.com/300x200/f3e5f5/8e24aa?text=${encodeURIComponent(conditionNames[i % conditionNames.length] || `Condition ${num}`)}`,
      `https://via.placeholder.com/300x200/fff3e0/f57c00?text=${encodeURIComponent(conditionNames[i % conditionNames.length] || `Condition ${num}`)}`,
      `https://via.placeholder.com/300x200/e8f5e9/43a047?text=${encodeURIComponent(conditionNames[i % conditionNames.length] || `Condition ${num}`)}`
    ];
    
    return {
      id: num,
      name: conditionNames[i % conditionNames.length] || `Skin Condition ${num}`,
      category: categories[num % categories.length],
      severity: severities[num % severities.length],
      image: images[num % images.length],
      description: `Medical condition affecting skin health and appearance. Requires proper diagnosis and treatment.`,
      symptoms: ['Skin changes', 'Possible discomfort', 'Visual manifestations', 'Variable presentation'],
      causes: ['Multiple factors', 'Genetic predisposition', 'Environmental triggers', 'Immune responses'],
      prevention: ['Healthy skincare', 'Avoid triggers', 'Regular monitoring', 'Protective measures'],
      treatment: ['Medical evaluation', 'Targeted therapy', 'Lifestyle modifications', 'Follow-up care']
    };
  })
];

const categories = [
  { value: 'all', label: 'All Conditions' },
  { value: 'inflammatory', label: 'Inflammatory' },
  { value: 'autoimmune', label: 'Autoimmune' },
  { value: 'allergic', label: 'Allergic' },
  { value: 'infectious', label: 'Infectious' },
  { value: 'systemic', label: 'Systemic' },
  { value: 'pigmentation', label: 'Pigmentation' }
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
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white dark:from-[#171719] dark:to-[#1F1F21] transition-colors duration-200">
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
          <h1 className="text-3xl font-bold text-slate-900 dark:text-[#F5F5F5] mb-2">Condition Database</h1>
          <p className="text-slate-600 dark:text-[#A1A1AA]">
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
              className="pl-12 h-14 text-lg rounded-xl border-slate-200 dark:border-[#3F3F46] dark:bg-[#27272A] dark:text-[#E5E5E7] dark:placeholder-[#A1A1AA]"
            />
          </div>
          
          <Tabs value={selectedCategory} onValueChange={setSelectedCategory}>
            <TabsList className="w-full justify-start overflow-x-auto flex-nowrap bg-slate-100 dark:bg-[#3F3F46] p-1 rounded-xl">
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
                <div className="bg-white dark:bg-[#27272A] rounded-2xl overflow-hidden border border-slate-100 dark:border-[#3F3F46] hover:border-slate-200 dark:hover:border-[#52525B] hover:shadow-xl transition-all duration-300">
                  {/* Removed image section - simplified card */}
                  <div className="p-5">
                    <Badge 
                      className={`mb-3 capitalize
                        ${condition.category === 'inflammatory' ? 'bg-orange-100 text-orange-700' : ''}
                        ${condition.category === 'autoimmune' ? 'bg-purple-100 text-purple-700' : ''}
                        ${condition.category === 'allergic' ? 'bg-pink-100 text-pink-700' : ''}
                        ${condition.category === 'infectious' ? 'bg-red-100 text-red-700' : ''}
                        ${condition.category === 'systemic' ? 'bg-blue-100 text-blue-700' : ''}
                        ${condition.category === 'pigmentation' ? 'bg-amber-100 text-amber-700' : ''}
                      `}
                    >
                      {condition.category}
                    </Badge>
                    <h3 className="font-semibold text-slate-800 dark:text-[#F5F5F5] mb-2 group-hover:text-blue-600 dark:group-hover:text-[#4FD1C5] transition-colors text-lg">
                      {condition.name}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-[#D4D4D8] line-clamp-2">
                      {condition.description}
                    </p>
                    <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-100 dark:border-[#3F3F46]">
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
                className="bg-white dark:bg-[#27272A] rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
                >
                {/* Simplified header without image */}
                <div className="border-b border-slate-100 dark:border-[#3F3F46] px-6 py-6">
                  <div className="flex items-start justify-between mb-3">
                    <Badge className="capitalize bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300">
                      {selectedCondition.category}
                    </Badge>
                    <Button
                      size="icon"
                      variant="ghost"
                      className="hover:bg-slate-100 rounded-full"
                      onClick={() => setSelectedCondition(null)}
                    >
                      <X className="w-5 h-5" />
                    </Button>
                  </div>
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-[#F5F5F5]">{selectedCondition.name}</h2>
                </div>

                <div className="p-6 space-y-6">
                  <p className="text-slate-600 dark:text-[#D4D4D8]">{selectedCondition.description}</p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-100 dark:border-red-900/50">
                      <div className="flex items-center gap-2 mb-3">
                        <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400" />
                        <h3 className="font-semibold text-slate-800 dark:text-[#F5F5F5]">Symptoms</h3>
                      </div>
                      <ul className="space-y-1">
                        {selectedCondition.symptoms.map((s, i) => (
                          <li key={i} className="text-sm text-slate-600 dark:text-[#D4D4D8] flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-red-400 dark:bg-red-500 mt-2 shrink-0" />
                            {s}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="p-4 rounded-xl bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800">
                      <div className="flex items-center gap-2 mb-3">
                        <ExternalLink className="w-5 h-5 text-blue-600" />
                        <h3 className="font-semibold text-slate-800">Causes</h3>
                      </div>
                      <ul className="space-y-1">
                        {selectedCondition.causes.map((c, i) => (
                          <li key={i} className="text-sm text-slate-600 dark:text-[#D4D4D8] flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-blue-400 dark:bg-blue-500 mt-2 shrink-0" />
                            {c}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800">
                      <div className="flex items-center gap-2 mb-3">
                        <Shield className="w-5 h-5 text-emerald-600" />
                        <h3 className="font-semibold text-slate-800">Prevention</h3>
                      </div>
                      <ul className="space-y-1">
                        {selectedCondition.prevention.map((p, i) => (
                          <li key={i} className="text-sm text-slate-600 dark:text-[#D4D4D8] flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 dark:bg-emerald-500 mt-2 shrink-0" />
                            {p}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="p-4 rounded-xl bg-purple-50 dark:bg-purple-900/20 border border-purple-100 dark:border-purple-800">
                      <div className="flex items-center gap-2 mb-3">
                        <Pill className="w-5 h-5 text-purple-600" />
                        <h3 className="font-semibold text-slate-800">Treatment</h3>
                      </div>
                      <ul className="space-y-1">
                        {selectedCondition.treatment.map((t, i) => (
                          <li key={i} className="text-sm text-slate-600 dark:text-[#D4D4D8] flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-purple-400 dark:bg-purple-500 mt-2 shrink-0" />
                            {t}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#3F3F46] border border-slate-200 dark:border-[#52525B]">
                    <p className="text-sm text-slate-600 dark:text-[#D4D4D8]">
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