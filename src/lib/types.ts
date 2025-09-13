export type Language = 'az' | 'en' | 'ru';

export interface MultilingualText {
  az: string;
  en: string;
  ru: string;
}

export interface MultilingualAnalysisResult {
  documentPurpose: MultilingualText;
  summary: MultilingualText;
  keyInsights: MultilingualText[];
  riskAssessment: {
    level: 'Low' | 'Medium' | 'High';
    factors: MultilingualText[];
  };
  decisionGuidance: MultilingualText;
  recommendations: MultilingualText[];
  implementationApproach: MultilingualText;
  actionItems: {
    priority: 'High' | 'Medium' | 'Low';
    task: MultilingualText;
    timeline: MultilingualText;
  }[];
  confidence: number;
}

export interface LanguageConfig {
  code: Language;
  name: string;
  flag: string;
  nativeName: string;
}

export const SUPPORTED_LANGUAGES: LanguageConfig[] = [
  {
    code: 'az',
    name: 'Azerbaijani',
    flag: '🇦🇿',
    nativeName: 'Azərbaycan'
  },
  {
    code: 'en',
    name: 'English',
    flag: '🇺🇸',
    nativeName: 'English'
  },
  {
    code: 'ru',
    name: 'Russian',
    flag: '🇷🇺',
    nativeName: 'Русский'
  }
];

// UI translations
export const UI_TRANSLATIONS = {
  az: {
    title: 'AI Köməkçisi',
    subtitle: 'Sənədinizi yükləyin və dərhal menecer səviyyəsində analiz alın',
    uploadDocument: 'Sənədinizi Yükləyin',
    dragDrop: 'Faylınızı bura sürükləyin və ya seçmək üçün klikləyin',
    chooseFile: 'Fayl Seç',
    documentReady: 'Sənəd Hazırdır',
    analyzeDocument: 'Sənədi Təhlil Et',
    chooseDifferentFile: 'Fərqli Fayl Seç',
    analyzing: 'Təhlil edilir...',
    analysisComplete: 'Təhlil Tamamlandı',
    confidence: 'Etibarlılıq',
    showJSON: 'JSON Göstər',
    hideJSON: 'JSON Gizlə',
    copy: 'Kopyala',
    copied: 'Kopyalandı!',
    download: 'Yüklə',
    newAnalysis: 'Yeni Təhlil',
    documentPurpose: 'Sənədin Məqsədi',
    executiveSummary: 'İcraçı Xülasəsi',
    keyInsights: 'Əsas Fikirlər',
    riskAssessment: 'Risk Qiymətləndirməsi',
    decisionGuidance: 'Qərar Təlimatı',
    recommendations: 'Tövsiyələr',
    implementationApproach: 'Tətbiq Yanaşması',
    actionItems: 'Fəaliyyət Maddələri',
    lowRisk: 'Aşağı Risk',
    mediumRisk: 'Orta Risk',
    highRisk: 'Yüksək Risk',
    highPriority: 'Yüksək',
    mediumPriority: 'Orta',
    lowPriority: 'Aşağı'
  },
  en: {
    title: 'AI Assistant',
    subtitle: 'Upload your document and get instant manager-style analysis with actionable insights',
    uploadDocument: 'Upload Your Document',
    dragDrop: 'Drag & drop your file here, or click to browse',
    chooseFile: 'Choose File',
    documentReady: 'Document Ready',
    analyzeDocument: 'Analyze Document',
    chooseDifferentFile: 'Choose Different File',
    analyzing: 'Analyzing Document...',
    analysisComplete: 'Analysis Complete',
    confidence: 'Confidence',
    showJSON: 'Show JSON',
    hideJSON: 'Hide JSON',
    copy: 'Copy',
    copied: 'Copied!',
    download: 'Download',
    newAnalysis: 'New Analysis',
    documentPurpose: 'Document Purpose',
    executiveSummary: 'Executive Summary',
    keyInsights: 'Key Insights',
    riskAssessment: 'Risk Assessment',
    decisionGuidance: 'Decision Guidance',
    recommendations: 'Recommendations',
    implementationApproach: 'Implementation Approach',
    actionItems: 'Action Items',
    lowRisk: 'Low Risk',
    mediumRisk: 'Medium Risk',
    highRisk: 'High Risk',
    highPriority: 'High',
    mediumPriority: 'Medium',
    lowPriority: 'Low'
  },
  ru: {
    title: 'ИИ Помощник',
    subtitle: 'Загрузите документ и получите мгновенный анализ на управленческом уровне',
    uploadDocument: 'Загрузите Ваш Документ',
    dragDrop: 'Перетащите файл сюда или нажмите для выбора',
    chooseFile: 'Выбрать Файл',
    documentReady: 'Документ Готов',
    analyzeDocument: 'Анализировать Документ',
    chooseDifferentFile: 'Выбрать Другой Файл',
    analyzing: 'Анализ документа...',
    analysisComplete: 'Анализ Завершен',
    confidence: 'Достоверность',
    showJSON: 'Показать JSON',
    hideJSON: 'Скрыть JSON',
    copy: 'Копировать',
    copied: 'Скопировано!',
    download: 'Скачать',
    newAnalysis: 'Новый Анализ',
    documentPurpose: 'Цель Документа',
    executiveSummary: 'Резюме для Руководства',
    keyInsights: 'Ключевые Выводы',
    riskAssessment: 'Оценка Рисков',
    decisionGuidance: 'Руководство по Решениям',
    recommendations: 'Рекомендации',
    implementationApproach: 'Подход к Реализации',
    actionItems: 'План Действий',
    lowRisk: 'Низкий Риск',
    mediumRisk: 'Средний Риск',
    highRisk: 'Высокий Риск',
    highPriority: 'Высокий',
    mediumPriority: 'Средний',
    lowPriority: 'Низкий'
  }
};
