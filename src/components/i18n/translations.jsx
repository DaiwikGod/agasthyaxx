import React from 'react';

// Centralized translations for the app
export const translations = {
  en: {
    nav: {
      home: "Home",
      scan: "Scan",
      history: "History",
      encyclopedia: "Encyclopedia",
      aiChat: "AI Chat"
    },
    home: {
      greeting: "Hi, {{name}}, welcome to AgasthyaX",
      greetingDefault: "Hi there, welcome to AgasthyaX",
      completeProfile: "Complete your profile",
      dailyTip: "Daily Skin Tip",
      quickActions: "Quick Actions",
      newScan: "New Scan",
      trackProgress: "Track Progress",
      recentActivity: "Recent Activity",
      noScans: "No scans yet",
      getStarted: "Get started with your first skin analysis",
      startFirstScan: "Start First Scan",
      viewDetails: "View Details",
      trustIndicators: "Why Trust Our AI?",
      transparency: "AI Transparency",
      transparencyDesc: "See how our AI works",
      encyclopedia: "Condition Encyclopedia",
      encyclopediaDesc: "Browse 500+ conditions",
      footer: "AgasthyaX",
      footerTagline: "Your trusted dermatology AI assistant"
    },
    analyze: {
      title: "Skin Analysis",
      uploadImage: "Upload Image",
      dragDrop: "Drag and drop or click to upload",
      selectLocation: "Select Body Location",
      analyzing: "Analyzing",
      pleaseWait: "Please wait while we analyze your image",
      results: "Analysis Results",
      healthySkin: "Your skin appears healthy!",
      healthyDesc: "Based on our analysis, no significant skin concerns were detected. Continue monitoring your skin health.",
      topConditions: "Top Conditions Detected",
      visibleFeatures: "Visible Features",
      recommendations: "Recommendations",
      saveAnalysis: "Save Analysis",
      startNew: "Start New Scan",
      trackCondition: "Track This Condition",
      disclaimer: "Medical Disclaimer",
      disclaimerText: "This is an AI-powered screening tool and not a substitute for professional medical advice. Please consult a dermatologist for accurate diagnosis."
    },
    progress: {
      title: "Progress Tracker",
      trackCondition: "Track a Condition",
      selectCondition: "Select Condition",
      addPhoto: "Add Photo",
      severityRating: "Severity Rating (1-10)",
      notes: "Notes",
      symptomsPresent: "Symptoms Present",
      treatmentsApplied: "Treatments Applied",
      saveEntry: "Save Entry",
      cancel: "Cancel",
      progressHistory: "Progress History",
      noEntries: "No progress entries yet",
      startTracking: "Start tracking your skin condition progress",
      recentAnalyses: "Recent Analyses",
      startTrackingFromAnalysis: "Start tracking from your analysis results",
      trend: "Trend",
      improving: "Improving",
      stable: "Stable",
      worsening: "Worsening",
      entries: "entries"
    },
    database: {
      title: "Condition Database",
      description: "Browse our comprehensive library of skin conditions",
      search: "Search conditions...",
      allConditions: "All Conditions",
      inflammatory: "Inflammatory",
      autoimmune: "Autoimmune",
      allergic: "Allergic",
      infectious: "Infectious",
      systemic: "Systemic",
      pigmentation: "Pigmentation",
      severity: "severity",
      symptoms: "Symptoms",
      causes: "Causes",
      prevention: "Prevention",
      treatment: "Treatment",
      disclaimer: "Disclaimer",
      disclaimerText: "This information is for educational purposes only. Always consult a healthcare professional for accurate diagnosis and treatment."
    },
    chat: {
      title: "AI Dermatology Assistant",
      description: "Ask questions about skin conditions, treatments, and skincare",
      typeMessage: "Type your message...",
      send: "Send",
      newConversation: "New Conversation",
      conversations: "Conversations",
      noConversations: "No conversations yet",
      startChatting: "Start chatting with the AI assistant"
    },
    settings: {
      title: "Settings",
      appearance: "Appearance",
      theme: "Theme",
      light: "Light",
      dark: "Dark",
      system: "System",
      language: "App Language",
      english: "English",
      spanish: "Spanish",
      hindi: "Hindi",
      profile: "Your Profile",
      name: "Name",
      email: "Email",
      saveProfile: "Save Profile",
      familyProfiles: "Family Profiles",
      addMember: "Add Family Member",
      memberName: "Member Name",
      relationship: "Relationship",
      addProfile: "Add Profile",
      deleteMember: "Delete Member",
      legal: "Legal & Support",
      privacyPolicy: "Privacy Policy",
      termsOfService: "Terms of Service",
      contactUs: "Contact Us",
      profileSaved: "Profile saved successfully",
      memberAdded: "Family member added",
      memberDeleted: "Family member deleted"
    },
    common: {
      loading: "Loading...",
      error: "Error",
      success: "Success",
      close: "Close",
      save: "Save",
      cancel: "Cancel",
      delete: "Delete",
      edit: "Edit",
      view: "View",
      add: "Add",
      back: "Back",
      next: "Next",
      confirm: "Confirm",
      yes: "Yes",
      no: "No"
    }
  },
  es: {
    nav: {
      home: "Inicio",
      scan: "Escanear",
      history: "Historial",
      encyclopedia: "Enciclopedia",
      aiChat: "Chat IA"
    },
    home: {
      greeting: "Hola, {{name}}, bienvenido a AgasthyaX",
      greetingDefault: "Hola, bienvenido a AgasthyaX",
      completeProfile: "Completa tu perfil",
      dailyTip: "Consejo Diario",
      quickActions: "Acciones Rápidas",
      newScan: "Nuevo Escaneo",
      trackProgress: "Seguir Progreso",
      recentActivity: "Actividad Reciente",
      noScans: "Aún no hay escaneos",
      getStarted: "Comienza con tu primer análisis de piel",
      startFirstScan: "Iniciar Primer Escaneo",
      viewDetails: "Ver Detalles",
      trustIndicators: "¿Por Qué Confiar en Nuestra IA?",
      transparency: "Transparencia de IA",
      transparencyDesc: "Ve cómo funciona nuestra IA",
      encyclopedia: "Enciclopedia de Condiciones",
      encyclopediaDesc: "Explora más de 500 condiciones",
      footer: "AgasthyaX",
      footerTagline: "Tu asistente confiable de dermatología IA"
    },
    analyze: {
      title: "Análisis de Piel",
      uploadImage: "Subir Imagen",
      dragDrop: "Arrastra y suelta o haz clic para subir",
      selectLocation: "Seleccionar Ubicación Corporal",
      analyzing: "Analizando",
      pleaseWait: "Por favor espera mientras analizamos tu imagen",
      results: "Resultados del Análisis",
      healthySkin: "¡Tu piel parece saludable!",
      healthyDesc: "Según nuestro análisis, no se detectaron problemas significativos en la piel. Continúa monitoreando tu salud cutánea.",
      topConditions: "Principales Condiciones Detectadas",
      visibleFeatures: "Características Visibles",
      recommendations: "Recomendaciones",
      saveAnalysis: "Guardar Análisis",
      startNew: "Iniciar Nuevo Escaneo",
      trackCondition: "Seguir Esta Condición",
      disclaimer: "Aviso Médico",
      disclaimerText: "Esta es una herramienta de detección con IA y no sustituye el consejo médico profesional. Consulta a un dermatólogo para un diagnóstico preciso."
    },
    progress: {
      title: "Seguimiento de Progreso",
      trackCondition: "Seguir una Condición",
      selectCondition: "Seleccionar Condición",
      addPhoto: "Agregar Foto",
      severityRating: "Calificación de Gravedad (1-10)",
      notes: "Notas",
      symptomsPresent: "Síntomas Presentes",
      treatmentsApplied: "Tratamientos Aplicados",
      saveEntry: "Guardar Entrada",
      cancel: "Cancelar",
      progressHistory: "Historial de Progreso",
      noEntries: "Aún no hay entradas de progreso",
      startTracking: "Comienza a seguir el progreso de tu condición de piel",
      recentAnalyses: "Análisis Recientes",
      startTrackingFromAnalysis: "Comienza a seguir desde tus resultados de análisis",
      trend: "Tendencia",
      improving: "Mejorando",
      stable: "Estable",
      worsening: "Empeorando",
      entries: "entradas"
    },
    database: {
      title: "Base de Datos de Condiciones",
      description: "Explora nuestra biblioteca completa de condiciones de piel",
      search: "Buscar condiciones...",
      allConditions: "Todas las Condiciones",
      inflammatory: "Inflamatorio",
      autoimmune: "Autoinmune",
      allergic: "Alérgico",
      infectious: "Infeccioso",
      systemic: "Sistémico",
      pigmentation: "Pigmentación",
      severity: "gravedad",
      symptoms: "Síntomas",
      causes: "Causas",
      prevention: "Prevención",
      treatment: "Tratamiento",
      disclaimer: "Aviso Legal",
      disclaimerText: "Esta información es solo para fines educativos. Siempre consulta a un profesional de la salud para un diagnóstico y tratamiento precisos."
    },
    chat: {
      title: "Asistente de Dermatología IA",
      description: "Haz preguntas sobre condiciones de piel, tratamientos y cuidado de la piel",
      typeMessage: "Escribe tu mensaje...",
      send: "Enviar",
      newConversation: "Nueva Conversación",
      conversations: "Conversaciones",
      noConversations: "Aún no hay conversaciones",
      startChatting: "Comienza a chatear con el asistente IA"
    },
    settings: {
      title: "Configuración",
      appearance: "Apariencia",
      theme: "Tema",
      light: "Claro",
      dark: "Oscuro",
      system: "Sistema",
      language: "Idioma de la Aplicación",
      english: "Inglés",
      spanish: "Español",
      hindi: "Hindi",
      profile: "Tu Perfil",
      name: "Nombre",
      email: "Correo Electrónico",
      saveProfile: "Guardar Perfil",
      familyProfiles: "Perfiles Familiares",
      addMember: "Agregar Miembro Familiar",
      memberName: "Nombre del Miembro",
      relationship: "Relación",
      addProfile: "Agregar Perfil",
      deleteMember: "Eliminar Miembro",
      legal: "Legal y Soporte",
      privacyPolicy: "Política de Privacidad",
      termsOfService: "Términos de Servicio",
      contactUs: "Contáctanos",
      profileSaved: "Perfil guardado exitosamente",
      memberAdded: "Miembro familiar agregado",
      memberDeleted: "Miembro familiar eliminado"
    },
    common: {
      loading: "Cargando...",
      error: "Error",
      success: "Éxito",
      close: "Cerrar",
      save: "Guardar",
      cancel: "Cancelar",
      delete: "Eliminar",
      edit: "Editar",
      view: "Ver",
      add: "Agregar",
      back: "Atrás",
      next: "Siguiente",
      confirm: "Confirmar",
      yes: "Sí",
      no: "No"
    }
  },
  hi: {
    nav: {
      home: "होम",
      scan: "स्कैन",
      history: "इतिहास",
      encyclopedia: "विश्वकोश",
      aiChat: "AI चैट"
    },
    home: {
      greeting: "नमस्ते, {{name}}, AgasthyaX में आपका स्वागत है",
      greetingDefault: "नमस्ते, AgasthyaX में आपका स्वागत है",
      completeProfile: "अपनी प्रोफ़ाइल पूरी करें",
      dailyTip: "दैनिक त्वचा टिप",
      quickActions: "त्वरित क्रियाएं",
      newScan: "नया स्कैन",
      trackProgress: "प्रगति ट्रैक करें",
      recentActivity: "हालिया गतिविधि",
      noScans: "अभी तक कोई स्कैन नहीं",
      getStarted: "अपने पहले त्वचा विश्लेषण के साथ शुरुआत करें",
      startFirstScan: "पहला स्कैन शुरू करें",
      viewDetails: "विवरण देखें",
      trustIndicators: "हमारे AI पर क्यों भरोसा करें?",
      transparency: "AI पारदर्शिता",
      transparencyDesc: "देखें कि हमारा AI कैसे काम करता है",
      encyclopedia: "रोग विश्वकोश",
      encyclopediaDesc: "500+ स्थितियों को ब्राउज़ करें",
      footer: "AgasthyaX",
      footerTagline: "आपका विश्वसनीय त्वचा विज्ञान AI सहायक"
    },
    analyze: {
      title: "त्वचा विश्लेषण",
      uploadImage: "छवि अपलोड करें",
      dragDrop: "अपलोड करने के लिए खींचें और छोड़ें या क्लिक करें",
      selectLocation: "शरीर का स्थान चुनें",
      analyzing: "विश्लेषण कर रहे हैं",
      pleaseWait: "कृपया प्रतीक्षा करें जब तक हम आपकी छवि का विश्लेषण करते हैं",
      results: "विश्लेषण परिणाम",
      healthySkin: "आपकी त्वचा स्वस्थ दिखाई देती है!",
      healthyDesc: "हमारे विश्लेषण के आधार पर, कोई महत्वपूर्ण त्वचा संबंधी चिंताएं नहीं पाई गईं। अपने त्वचा स्वास्थ्य की निगरानी जारी रखें।",
      topConditions: "शीर्ष पहचानी गई स्थितियां",
      visibleFeatures: "दृश्य विशेषताएं",
      recommendations: "सिफारिशें",
      saveAnalysis: "विश्लेषण सहेजें",
      startNew: "नया स्कैन शुरू करें",
      trackCondition: "इस स्थिति को ट्रैक करें",
      disclaimer: "चिकित्सा अस्वीकरण",
      disclaimerText: "यह एक AI-संचालित स्क्रीनिंग उपकरण है और पेशेवर चिकित्सा सलाह का विकल्प नहीं है। सटीक निदान के लिए कृपया त्वचा विशेषज्ञ से परामर्श करें।"
    },
    progress: {
      title: "प्रगति ट्रैकर",
      trackCondition: "एक स्थिति ट्रैक करें",
      selectCondition: "स्थिति चुनें",
      addPhoto: "फोटो जोड़ें",
      severityRating: "गंभीरता रेटिंग (1-10)",
      notes: "टिप्पणियां",
      symptomsPresent: "उपस्थित लक्षण",
      treatmentsApplied: "लागू उपचार",
      saveEntry: "प्रविष्टि सहेजें",
      cancel: "रद्द करें",
      progressHistory: "प्रगति इतिहास",
      noEntries: "अभी तक कोई प्रगति प्रविष्टियां नहीं",
      startTracking: "अपनी त्वचा की स्थिति प्रगति को ट्रैक करना शुरू करें",
      recentAnalyses: "हालिया विश्लेषण",
      startTrackingFromAnalysis: "अपने विश्लेषण परिणामों से ट्रैकिंग शुरू करें",
      trend: "रुझान",
      improving: "सुधार हो रहा है",
      stable: "स्थिर",
      worsening: "बिगड़ रहा है",
      entries: "प्रविष्टियां"
    },
    database: {
      title: "स्थिति डेटाबेस",
      description: "त्वचा की स्थितियों की हमारी व्यापक लाइब्रेरी ब्राउज़ करें",
      search: "स्थितियां खोजें...",
      allConditions: "सभी स्थितियां",
      inflammatory: "सूजन",
      autoimmune: "ऑटोइम्यून",
      allergic: "एलर्जी",
      infectious: "संक्रामक",
      systemic: "प्रणालीगत",
      pigmentation: "रंजकता",
      severity: "गंभीरता",
      symptoms: "लक्षण",
      causes: "कारण",
      prevention: "रोकथाम",
      treatment: "उपचार",
      disclaimer: "अस्वीकरण",
      disclaimerText: "यह जानकारी केवल शैक्षिक उद्देश्यों के लिए है। सटीक निदान और उपचार के लिए हमेशा स्वास्थ्य पेशेवर से परामर्श करें।"
    },
    chat: {
      title: "AI त्वचाविज्ञान सहायक",
      description: "त्वचा की स्थितियों, उपचारों और त्वचा देखभाल के बारे में प्रश्न पूछें",
      typeMessage: "अपना संदेश टाइप करें...",
      send: "भेजें",
      newConversation: "नई बातचीत",
      conversations: "बातचीत",
      noConversations: "अभी तक कोई बातचीत नहीं",
      startChatting: "AI सहायक के साथ चैट करना शुरू करें"
    },
    settings: {
      title: "सेटिंग्स",
      appearance: "उपस्थिति",
      theme: "थीम",
      light: "प्रकाश",
      dark: "अंधेरा",
      system: "सिस्टम",
      language: "ऐप भाषा",
      english: "अंग्रेज़ी",
      spanish: "स्पेनिश",
      hindi: "हिन्दी",
      profile: "आपकी प्रोफ़ाइल",
      name: "नाम",
      email: "ईमेल",
      saveProfile: "प्रोफ़ाइल सहेजें",
      familyProfiles: "पारिवारिक प्रोफाइल",
      addMember: "परिवार का सदस्य जोड़ें",
      memberName: "सदस्य का नाम",
      relationship: "रिश्ता",
      addProfile: "प्रोफ़ाइल जोड़ें",
      deleteMember: "सदस्य हटाएं",
      legal: "कानूनी और सहायता",
      privacyPolicy: "गोपनीयता नीति",
      termsOfService: "सेवा की शर्तें",
      contactUs: "हमसे संपर्क करें",
      profileSaved: "प्रोफ़ाइल सफलतापूर्वक सहेजी गई",
      memberAdded: "परिवार का सदस्य जोड़ा गया",
      memberDeleted: "परिवार का सदस्य हटाया गया"
    },
    common: {
      loading: "लोड हो रहा है...",
      error: "त्रुटि",
      success: "सफलता",
      close: "बंद करें",
      save: "सहेजें",
      cancel: "रद्द करें",
      delete: "हटाएं",
      edit: "संपादित करें",
      view: "देखें",
      add: "जोड़ें",
      back: "पीछे",
      next: "अगला",
      confirm: "पुष्टि करें",
      yes: "हां",
      no: "नहीं"
    }
  }
};

// Get nested value from translations
const getNestedValue = (obj, path) => {
  return path.split('.').reduce((current, key) => current?.[key], obj);
};

// Translate function with interpolation
export const t = (key, params = {}, lang = null) => {
  const currentLang = lang || localStorage.getItem('appLanguage') || 'en';
  const langData = translations[currentLang] || translations.en;
  
  let translation = getNestedValue(langData, key);
  
  // Fallback to English if not found
  if (!translation && currentLang !== 'en') {
    translation = getNestedValue(translations.en, key);
  }
  
  if (!translation) return key;
  
  // Handle interpolation {{param}}
  if (typeof translation === 'string' && params) {
    return translation.replace(/\{\{(\w+)\}\}/g, (match, param) => {
      return params[param] !== undefined ? params[param] : match;
    });
  }
  
  return translation;
};

// React hook for translations with live updates
export const useTranslation = () => {
  const [currentLanguage, setCurrentLanguage] = React.useState(
    localStorage.getItem('appLanguage') || 'en'
  );
  
  React.useEffect(() => {
    const handleLanguageChange = (e) => {
      setCurrentLanguage(e.detail?.language || localStorage.getItem('appLanguage') || 'en');
    };
    
    window.addEventListener('languageChange', handleLanguageChange);
    return () => window.removeEventListener('languageChange', handleLanguageChange);
  }, []);
  
  const translate = React.useCallback((key, params = {}) => {
    return t(key, params, currentLanguage);
  }, [currentLanguage]);
  
  return { t: translate, currentLanguage };
};

// Set language and notify all components
export const setLanguage = (lang) => {
  localStorage.setItem('appLanguage', lang);
  window.dispatchEvent(new CustomEvent('languageChange', { detail: { language: lang } }));
};

// Get current language
export const getCurrentLanguage = () => {
  return localStorage.getItem('appLanguage') || 'en';
};