// Centralized localization system for AgasthyaX
import React from 'react';

const translations = {
  en: {
    // Navigation
    nav_home: 'Home',
    nav_scan: 'Scan',
    nav_history: 'History',
    nav_encyclopedia: 'Encyclopedia',
    nav_ai_chat: 'AI Chat',
    
    // Home Page
    home_greeting: 'Hi',
    home_welcome: 'welcome to AgasthyaX',
    home_greeting_default: 'Hi, there, welcome to AgasthyaX',
    home_daily_tip: 'Daily Skin Tip',
    home_quick_actions: 'Quick Actions',
    home_new_scan: 'New Scan',
    home_track_progress: 'Track Progress',
    home_recent_activity: 'Recent Activity',
    home_no_scans: 'No scans yet',
    home_no_scans_desc: 'Start your first skin analysis to see your results here',
    home_get_started: 'Get Started',
    home_trust_indicators: 'Trust & Transparency',
    home_ai_transparency: 'AI Transparency',
    home_ai_transparency_desc: 'Learn how our AI works',
    home_condition_encyclopedia: 'Condition Encyclopedia',
    home_condition_encyclopedia_desc: 'Browse 500+ conditions',
    home_powered_by: 'Powered by AgasthyaX',
    home_tagline: 'AI-Powered Dermatology for Everyone',
    
    // Settings Page
    settings_title: 'Settings',
    settings_subtitle: 'Manage your preferences',
    settings_appearance: 'Appearance',
    settings_theme: 'Theme',
    settings_theme_light: 'Light',
    settings_theme_dark: 'Dark',
    settings_theme_system: 'System',
    settings_language: 'App Language',
    settings_offline_mode: 'Offline Mode',
    settings_offline_desc: 'Save data locally',
    settings_profile: 'Profile Information',
    settings_name: 'Name',
    settings_email: 'Email',
    settings_save: 'Save Changes',
    settings_family: 'Family Profiles',
    settings_family_desc: 'Manage accounts for family members',
    settings_add_member: 'Add Family Member',
    settings_member_name: 'Member Name',
    settings_member_type: 'Profile Type',
    settings_type_adult: 'Adult',
    settings_type_pediatric: 'Child',
    settings_type_elderly: 'Elderly',
    settings_cancel: 'Cancel',
    settings_add: 'Add',
    settings_delete: 'Delete',
    settings_legal: 'Legal & Support',
    settings_privacy: 'Privacy Policy',
    settings_terms: 'Terms of Service',
    settings_contact: 'Contact Us',
    settings_success: 'Settings saved successfully',
    settings_profile_updated: 'Profile updated successfully',
    settings_member_added: 'Family member added',
    settings_member_deleted: 'Family member deleted',
    
    // Analyze Page
    analyze_title: 'Skin Analysis',
    analyze_upload: 'Upload Image',
    analyze_drag_drop: 'Drag & drop or click to upload',
    analyze_body_location: 'Body Location',
    analyze_select_location: 'Select location',
    analyze_questionnaire: 'Symptom Questionnaire',
    analyze_submit: 'Analyze',
    analyze_analyzing: 'Analyzing...',
    analyze_ai_working: 'Our AI is analyzing your skin...',
    analyze_results: 'Analysis Results',
    analyze_healthy_skin: 'Your skin appears healthy',
    analyze_healthy_desc: 'No significant skin conditions detected. Continue monitoring and maintaining good skin health.',
    analyze_top_conditions: 'Top Predicted Conditions',
    analyze_features: 'Visible Features',
    analyze_red_flags: 'Red Flags',
    analyze_recommendations: 'Recommendations',
    analyze_save: 'Save Analysis',
    analyze_new_scan: 'New Scan',
    analyze_track: 'Track This Condition',
    analyze_disclaimer: 'This is not a medical diagnosis. Always consult a healthcare professional.',
    
    // Progress Page
    progress_title: 'Progress Tracker',
    progress_subtitle: 'Monitor your skin health journey',
    progress_add_entry: 'Add Progress Entry',
    progress_condition: 'Condition',
    progress_severity: 'Severity (1-10)',
    progress_notes: 'Notes',
    progress_no_entries: 'No progress entries yet',
    progress_no_entries_desc: 'Start tracking your skin conditions',
    progress_recent_analyses: 'Recent Analyses',
    progress_track_condition: 'Track a Condition',
    progress_entries: 'entries',
    progress_latest: 'Latest',
    progress_trend: 'Trend',
    progress_avg_severity: 'Avg Severity',
    progress_improving: 'Improving',
    progress_stable: 'Stable',
    progress_worsening: 'Worsening',
    
    // Database Page
    database_title: 'Condition Database',
    database_subtitle: 'Browse our comprehensive library of skin conditions',
    database_search: 'Search conditions...',
    database_all: 'All Conditions',
    database_inflammatory: 'Inflammatory',
    database_autoimmune: 'Autoimmune',
    database_allergic: 'Allergic',
    database_infectious: 'Infectious',
    database_systemic: 'Systemic',
    database_pigmentation: 'Pigmentation',
    database_severity: 'severity',
    database_symptoms: 'Symptoms',
    database_causes: 'Causes',
    database_prevention: 'Prevention',
    database_treatment: 'Treatment',
    database_disclaimer: 'This information is for educational purposes only. Always consult a healthcare professional for accurate diagnosis and treatment.',
    
    // Chat Page
    chat_title: 'AI Assistant',
    chat_subtitle: 'Ask me anything about skin health',
    chat_type_message: 'Type your message...',
    chat_send: 'Send',
    
    // Common
    common_loading: 'Loading...',
    common_error: 'Error',
    common_success: 'Success',
    common_close: 'Close',
    common_view_details: 'View Details',
    common_learn_more: 'Learn More',
  },
  
  es: {
    // Navigation
    nav_home: 'Inicio',
    nav_scan: 'Escanear',
    nav_history: 'Historial',
    nav_encyclopedia: 'Enciclopedia',
    nav_ai_chat: 'Chat IA',
    
    // Home Page
    home_greeting: 'Hola',
    home_welcome: 'bienvenido a AgasthyaX',
    home_greeting_default: 'Hola, bienvenido a AgasthyaX',
    home_daily_tip: 'Consejo Diario',
    home_quick_actions: 'Acciones Rápidas',
    home_new_scan: 'Nuevo Escaneo',
    home_track_progress: 'Seguir Progreso',
    home_recent_activity: 'Actividad Reciente',
    home_no_scans: 'Sin escaneos aún',
    home_no_scans_desc: 'Comienza tu primer análisis de piel para ver tus resultados aquí',
    home_get_started: 'Comenzar',
    home_trust_indicators: 'Confianza y Transparencia',
    home_ai_transparency: 'Transparencia de IA',
    home_ai_transparency_desc: 'Aprende cómo funciona nuestra IA',
    home_condition_encyclopedia: 'Enciclopedia de Condiciones',
    home_condition_encyclopedia_desc: 'Explora 500+ condiciones',
    home_powered_by: 'Desarrollado por AgasthyaX',
    home_tagline: 'Dermatología con IA para Todos',
    
    // Settings Page
    settings_title: 'Configuración',
    settings_subtitle: 'Administra tus preferencias',
    settings_appearance: 'Apariencia',
    settings_theme: 'Tema',
    settings_theme_light: 'Claro',
    settings_theme_dark: 'Oscuro',
    settings_theme_system: 'Sistema',
    settings_language: 'Idioma de la App',
    settings_offline_mode: 'Modo Sin Conexión',
    settings_offline_desc: 'Guardar datos localmente',
    settings_profile: 'Información de Perfil',
    settings_name: 'Nombre',
    settings_email: 'Correo Electrónico',
    settings_save: 'Guardar Cambios',
    settings_family: 'Perfiles Familiares',
    settings_family_desc: 'Administrar cuentas de familiares',
    settings_add_member: 'Agregar Miembro',
    settings_member_name: 'Nombre del Miembro',
    settings_member_type: 'Tipo de Perfil',
    settings_type_adult: 'Adulto',
    settings_type_pediatric: 'Niño',
    settings_type_elderly: 'Anciano',
    settings_cancel: 'Cancelar',
    settings_add: 'Agregar',
    settings_delete: 'Eliminar',
    settings_legal: 'Legal y Soporte',
    settings_privacy: 'Política de Privacidad',
    settings_terms: 'Términos de Servicio',
    settings_contact: 'Contáctanos',
    settings_success: 'Configuración guardada exitosamente',
    settings_profile_updated: 'Perfil actualizado exitosamente',
    settings_member_added: 'Miembro familiar agregado',
    settings_member_deleted: 'Miembro familiar eliminado',
    
    // Analyze Page
    analyze_title: 'Análisis de Piel',
    analyze_upload: 'Subir Imagen',
    analyze_drag_drop: 'Arrastra y suelta o haz clic para subir',
    analyze_body_location: 'Ubicación del Cuerpo',
    analyze_select_location: 'Seleccionar ubicación',
    analyze_questionnaire: 'Cuestionario de Síntomas',
    analyze_submit: 'Analizar',
    analyze_analyzing: 'Analizando...',
    analyze_ai_working: 'Nuestra IA está analizando tu piel...',
    analyze_results: 'Resultados del Análisis',
    analyze_healthy_skin: 'Tu piel se ve saludable',
    analyze_healthy_desc: 'No se detectaron condiciones significativas de la piel. Continúa monitoreando y manteniendo una buena salud de la piel.',
    analyze_top_conditions: 'Principales Condiciones Predichas',
    analyze_features: 'Características Visibles',
    analyze_red_flags: 'Señales de Alerta',
    analyze_recommendations: 'Recomendaciones',
    analyze_save: 'Guardar Análisis',
    analyze_new_scan: 'Nuevo Escaneo',
    analyze_track: 'Seguir Esta Condición',
    analyze_disclaimer: 'Esto no es un diagnóstico médico. Siempre consulta a un profesional de la salud.',
    
    // Progress Page
    progress_title: 'Seguimiento de Progreso',
    progress_subtitle: 'Monitorea tu viaje de salud de la piel',
    progress_add_entry: 'Agregar Entrada',
    progress_condition: 'Condición',
    progress_severity: 'Severidad (1-10)',
    progress_notes: 'Notas',
    progress_no_entries: 'Sin entradas aún',
    progress_no_entries_desc: 'Comienza a rastrear tus condiciones de piel',
    progress_recent_analyses: 'Análisis Recientes',
    progress_track_condition: 'Rastrear una Condición',
    progress_entries: 'entradas',
    progress_latest: 'Último',
    progress_trend: 'Tendencia',
    progress_avg_severity: 'Severidad Promedio',
    progress_improving: 'Mejorando',
    progress_stable: 'Estable',
    progress_worsening: 'Empeorando',
    
    // Database Page
    database_title: 'Base de Datos de Condiciones',
    database_subtitle: 'Explora nuestra biblioteca completa de condiciones de la piel',
    database_search: 'Buscar condiciones...',
    database_all: 'Todas las Condiciones',
    database_inflammatory: 'Inflamatorias',
    database_autoimmune: 'Autoinmunes',
    database_allergic: 'Alérgicas',
    database_infectious: 'Infecciosas',
    database_systemic: 'Sistémicas',
    database_pigmentation: 'Pigmentación',
    database_severity: 'severidad',
    database_symptoms: 'Síntomas',
    database_causes: 'Causas',
    database_prevention: 'Prevención',
    database_treatment: 'Tratamiento',
    database_disclaimer: 'Esta información es solo para fines educativos. Siempre consulta a un profesional de la salud para un diagnóstico y tratamiento precisos.',
    
    // Chat Page
    chat_title: 'Asistente IA',
    chat_subtitle: 'Pregúntame cualquier cosa sobre salud de la piel',
    chat_type_message: 'Escribe tu mensaje...',
    chat_send: 'Enviar',
    
    // Common
    common_loading: 'Cargando...',
    common_error: 'Error',
    common_success: 'Éxito',
    common_close: 'Cerrar',
    common_view_details: 'Ver Detalles',
    common_learn_more: 'Aprender Más',
  },
  
  hi: {
    // Navigation
    nav_home: 'होम',
    nav_scan: 'स्कैन',
    nav_history: 'इतिहास',
    nav_encyclopedia: 'विश्वकोश',
    nav_ai_chat: 'एआई चैट',
    
    // Home Page
    home_greeting: 'नमस्ते',
    home_welcome: 'AgasthyaX में आपका स्वागत है',
    home_greeting_default: 'नमस्ते, AgasthyaX में आपका स्वागत है',
    home_daily_tip: 'दैनिक त्वचा सुझाव',
    home_quick_actions: 'त्वरित क्रियाएं',
    home_new_scan: 'नया स्कैन',
    home_track_progress: 'प्रगति ट्रैक करें',
    home_recent_activity: 'हाल की गतिविधि',
    home_no_scans: 'अभी तक कोई स्कैन नहीं',
    home_no_scans_desc: 'अपने परिणाम यहां देखने के लिए अपना पहला त्वचा विश्लेषण शुरू करें',
    home_get_started: 'शुरू करें',
    home_trust_indicators: 'विश्वास और पारदर्शिता',
    home_ai_transparency: 'एआई पारदर्शिता',
    home_ai_transparency_desc: 'जानें कि हमारा एआई कैसे काम करता है',
    home_condition_encyclopedia: 'स्थिति विश्वकोश',
    home_condition_encyclopedia_desc: '500+ स्थितियों को ब्राउज़ करें',
    home_powered_by: 'AgasthyaX द्वारा संचालित',
    home_tagline: 'सभी के लिए एआई-संचालित त्वचा विज्ञान',
    
    // Settings Page
    settings_title: 'सेटिंग्स',
    settings_subtitle: 'अपनी प्राथमिकताएं प्रबंधित करें',
    settings_appearance: 'रूप',
    settings_theme: 'थीम',
    settings_theme_light: 'प्रकाश',
    settings_theme_dark: 'अंधेरा',
    settings_theme_system: 'सिस्टम',
    settings_language: 'ऐप भाषा',
    settings_offline_mode: 'ऑफ़लाइन मोड',
    settings_offline_desc: 'डेटा स्थानीय रूप से सहेजें',
    settings_profile: 'प्रोफ़ाइल जानकारी',
    settings_name: 'नाम',
    settings_email: 'ईमेल',
    settings_save: 'परिवर्तन सहेजें',
    settings_family: 'पारिवारिक प्रोफाइल',
    settings_family_desc: 'परिवार के सदस्यों के खाते प्रबंधित करें',
    settings_add_member: 'परिवार का सदस्य जोड़ें',
    settings_member_name: 'सदस्य का नाम',
    settings_member_type: 'प्रोफ़ाइल प्रकार',
    settings_type_adult: 'वयस्क',
    settings_type_pediatric: 'बच्चा',
    settings_type_elderly: 'बुजुर्ग',
    settings_cancel: 'रद्द करें',
    settings_add: 'जोड़ें',
    settings_delete: 'हटाएं',
    settings_legal: 'कानूनी और सहायता',
    settings_privacy: 'गोपनीयता नीति',
    settings_terms: 'सेवा की शर्तें',
    settings_contact: 'हमसे संपर्क करें',
    settings_success: 'सेटिंग्स सफलतापूर्वक सहेजी गई',
    settings_profile_updated: 'प्रोफ़ाइल सफलतापूर्वक अपडेट की गई',
    settings_member_added: 'परिवार का सदस्य जोड़ा गया',
    settings_member_deleted: 'परिवार का सदस्य हटाया गया',
    
    // Analyze Page
    analyze_title: 'त्वचा विश्लेषण',
    analyze_upload: 'छवि अपलोड करें',
    analyze_drag_drop: 'अपलोड करने के लिए ड्रैग और ड्रॉप करें या क्लिक करें',
    analyze_body_location: 'शरीर का स्थान',
    analyze_select_location: 'स्थान चुनें',
    analyze_questionnaire: 'लक्षण प्रश्नावली',
    analyze_submit: 'विश्लेषण करें',
    analyze_analyzing: 'विश्लेषण हो रहा है...',
    analyze_ai_working: 'हमारा एआई आपकी त्वचा का विश्लेषण कर रहा है...',
    analyze_results: 'विश्लेषण परिणाम',
    analyze_healthy_skin: 'आपकी त्वचा स्वस्थ दिखती है',
    analyze_healthy_desc: 'कोई महत्वपूर्ण त्वचा स्थिति का पता नहीं चला। निगरानी जारी रखें और अच्छी त्वचा स्वास्थ्य बनाए रखें।',
    analyze_top_conditions: 'शीर्ष अनुमानित स्थितियां',
    analyze_features: 'दृश्य विशेषताएं',
    analyze_red_flags: 'चेतावनी संकेत',
    analyze_recommendations: 'सिफारिशें',
    analyze_save: 'विश्लेषण सहेजें',
    analyze_new_scan: 'नया स्कैन',
    analyze_track: 'इस स्थिति को ट्रैक करें',
    analyze_disclaimer: 'यह चिकित्सा निदान नहीं है। हमेशा एक स्वास्थ्य देखभाल पेशेवर से परामर्श लें।',
    
    // Progress Page
    progress_title: 'प्रगति ट्रैकर',
    progress_subtitle: 'अपनी त्वचा स्वास्थ्य यात्रा की निगरानी करें',
    progress_add_entry: 'प्रगति प्रविष्टि जोड़ें',
    progress_condition: 'स्थिति',
    progress_severity: 'गंभीरता (1-10)',
    progress_notes: 'नोट्स',
    progress_no_entries: 'अभी तक कोई प्रविष्टि नहीं',
    progress_no_entries_desc: 'अपनी त्वचा स्थितियों को ट्रैक करना शुरू करें',
    progress_recent_analyses: 'हाल के विश्लेषण',
    progress_track_condition: 'एक स्थिति को ट्रैक करें',
    progress_entries: 'प्रविष्टियां',
    progress_latest: 'नवीनतम',
    progress_trend: 'प्रवृत्ति',
    progress_avg_severity: 'औसत गंभीरता',
    progress_improving: 'सुधार हो रहा है',
    progress_stable: 'स्थिर',
    progress_worsening: 'बिगड़ रहा है',
    
    // Database Page
    database_title: 'स्थिति डेटाबेस',
    database_subtitle: 'त्वचा स्थितियों की हमारी व्यापक लाइब्रेरी ब्राउज़ करें',
    database_search: 'स्थितियां खोजें...',
    database_all: 'सभी स्थितियां',
    database_inflammatory: 'सूजन संबंधी',
    database_autoimmune: 'ऑटोइम्यून',
    database_allergic: 'एलर्जी',
    database_infectious: 'संक्रामक',
    database_systemic: 'प्रणालीगत',
    database_pigmentation: 'वर्णक',
    database_severity: 'गंभीरता',
    database_symptoms: 'लक्षण',
    database_causes: 'कारण',
    database_prevention: 'रोकथाम',
    database_treatment: 'उपचार',
    database_disclaimer: 'यह जानकारी केवल शैक्षिक उद्देश्यों के लिए है। सटीक निदान और उपचार के लिए हमेशा एक स्वास्थ्य देखभाल पेशेवर से परामर्श लें।',
    
    // Chat Page
    chat_title: 'एआई सहायक',
    chat_subtitle: 'त्वचा स्वास्थ्य के बारे में मुझसे कुछ भी पूछें',
    chat_type_message: 'अपना संदेश टाइप करें...',
    chat_send: 'भेजें',
    
    // Common
    common_loading: 'लोड हो रहा है...',
    common_error: 'त्रुटि',
    common_success: 'सफलता',
    common_close: 'बंद करें',
    common_view_details: 'विवरण देखें',
    common_learn_more: 'और जानें',
  },
};

// Get translation function
export const getTranslation = (key, lang = 'en') => {
  const language = translations[lang] || translations.en;
  return language[key] || translations.en[key] || key;
};

// Hook for using translations in components
export const useTranslation = () => {
  const [language, setLanguage] = React.useState(() => {
    return localStorage.getItem('app_language') || 'en';
  });

  React.useEffect(() => {
    const handleStorageChange = () => {
      const newLang = localStorage.getItem('app_language') || 'en';
      setLanguage(newLang);
    };
    
    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('languageChange', handleStorageChange);
    
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('languageChange', handleStorageChange);
    };
  }, []);

  const t = (key) => getTranslation(key, language);

  return { t, language, setLanguage };
};

// Get supported languages
export const getSupportedLanguages = () => [
  { value: 'en', label: 'English' },
  { value: 'es', label: 'Español' },
  { value: 'hi', label: 'हिन्दी' },
];