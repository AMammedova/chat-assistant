import OpenAI from 'openai';
import { MultilingualAnalysisResult, MultilingualText } from './types';

export interface AnalysisResult {
  summary: string;
  keyInsights: string[];
  recommendations: string[];
  riskAssessment: {
    level: 'Low' | 'Medium' | 'High';
    factors: string[];
  };
  actionItems: {
    priority: 'High' | 'Medium' | 'Low';
    task: string;
    timeline: string;
  }[];
  confidence: number;
}

/* eslint-disable @typescript-eslint/no-explicit-any */
export class AIAnalyzer {
  private openai: OpenAI | null = null;

  constructor() {
    // Initialize OpenAI only if API key is provided
    const apiKey = process.env.OPENAI_API_KEY;
    console.log('API Key exists:', !!apiKey);
    if (apiKey && apiKey !== 'your_openai_api_key_here') {
      this.openai = new OpenAI({
        apiKey: apiKey,
      });
      console.log('OpenAI client initialized successfully');
    } else {
      console.log('OpenAI API key not found or invalid, using mock analysis');
    }
  }

  async analyzeDocument(text: string, metadata: { fileType: string; fileName?: string; wordCount?: number; pages?: number }): Promise<AnalysisResult> {
    // If OpenAI is not configured, fall back to mock analysis
    if (!this.openai) {
      console.log('OpenAI API key not configured, using mock analysis');
      return this.getMockAnalysis(metadata.fileType);
    }

    try {
      const prompt = this.buildAnalysisPrompt(text, metadata);
      
      const completion = await this.openai.chat.completions.create({
        model: "gpt-4o-mini", // Using the latest and most cost-effective model
        messages: [
          {
            role: "system",
            content: `You are an expert business analyst and management consultant. Your role is to provide comprehensive, actionable analysis of documents with manager-style insights. Always respond in valid JSON format only, no additional text.`
          },
          {
            role: "user",
            content: prompt
          }
        ],
        temperature: 0.7,
        max_tokens: 2000,
      });

      const responseText = completion.choices[0]?.message?.content;
      if (!responseText) {
        throw new Error('No response from OpenAI');
      }

      // Parse and validate the JSON response
      const analysis = JSON.parse(responseText);
      return this.validateAndCleanAnalysis(analysis);

    } catch (error) {
      console.error('OpenAI API error:', error);
      // Fall back to mock analysis on error
      return this.getMockAnalysis(metadata.fileType);
    }
  }

  async analyzeDocumentMultilingual(text: string, metadata: { fileType: string; fileName?: string; wordCount?: number; pages?: number }): Promise<MultilingualAnalysisResult> {
    // If OpenAI is not configured, fall back to mock analysis
    if (!this.openai) {
      console.log('OpenAI API key not configured, using mock multilingual analysis');
      return this.getMockMultilingualAnalysis(metadata.fileType);
    }

    try {
      const prompt = this.buildMultilingualAnalysisPrompt(text, metadata);
      
      const completion = await this.openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content: `You are an expert business analyst and management consultant fluent in Azerbaijani, English, and Russian. Provide comprehensive analysis in all three languages with identical content but culturally appropriate language. Always respond in valid JSON format only.`
          },
          {
            role: "user",
            content: prompt
          }
        ],
        temperature: 0.7,
        max_tokens: 4000, // Increased for multilingual content
      });

      const responseText = completion.choices[0]?.message?.content;
      if (!responseText) {
        throw new Error('No response from OpenAI');
      }

      // Clean the response text from markdown formatting
      const cleanedResponse = this.cleanResponseText(responseText);
      
      // Parse and validate the JSON response
      const analysis = JSON.parse(cleanedResponse);
      return this.validateAndCleanMultilingualAnalysis(analysis);

    } catch (error) {
      console.error('OpenAI API error:', error);
      // Fall back to mock analysis on error
      return this.getMockMultilingualAnalysis(metadata.fileType);
    }
  }

  private buildAnalysisPrompt(text: string, metadata: { fileType: string; fileName?: string; wordCount?: number; pages?: number }): string {
    return `
Analyze the following ${metadata.fileType} document and provide a comprehensive business analysis in JSON format.

Document Details:
- File: ${metadata.fileName}
- Type: ${metadata.fileType}
- Word Count: ${metadata.wordCount}
${metadata.pages ? `- Pages: ${metadata.pages}` : ''}

Document Content:
${text.substring(0, 4000)}${text.length > 4000 ? '\n... [content truncated]' : ''}

Please provide your analysis in the following JSON structure:
{
  "summary": "Executive summary of the document (2-3 sentences)",
  "keyInsights": ["insight 1", "insight 2", "insight 3", "insight 4", "insight 5"],
  "recommendations": ["recommendation 1", "recommendation 2", "recommendation 3", "recommendation 4"],
  "riskAssessment": {
    "level": "Low|Medium|High",
    "factors": ["risk factor 1", "risk factor 2", "risk factor 3"]
  },
  "actionItems": [
    {
      "priority": "High|Medium|Low",
      "task": "specific actionable task",
      "timeline": "timeframe for completion"
    }
  ],
  "confidence": 0.85
}

Focus on:
1. Business implications and strategic insights
2. Actionable recommendations with clear priorities
3. Risk assessment based on the content
4. Specific, measurable action items
5. Professional, manager-level analysis

Return only valid JSON, no additional text or formatting.
    `;
  }

  private buildMultilingualAnalysisPrompt(text: string, metadata: { fileType: string; fileName?: string; wordCount?: number; pages?: number }): string {
    return `
You are a senior business consultant and strategic analyst. Analyze the following ${metadata.fileType} document and provide a COMPREHENSIVE, DETAILED business analysis in THREE languages: Azerbaijani (az), English (en), and Russian (ru).

Document Details:
- File: ${metadata.fileName}
- Type: ${metadata.fileType}
- Word Count: ${metadata.wordCount}
${metadata.pages ? `- Pages: ${metadata.pages}` : ''}

Document Content:
${text.substring(0, 5000)}${text.length > 5000 ? '\n... [content truncated for length]' : ''}

ANALYSIS REQUIREMENTS:
1. DEEP CONTENT ANALYSIS: What is this document actually about? What's the main subject, purpose, and context?
2. BUSINESS IMPLICATIONS: What are the strategic, operational, and financial implications?
3. RISK ASSESSMENT: Identify specific risks, their likelihood, and potential impact
4. DECISION-MAKING GUIDANCE: What decisions need to be made and how to approach them
5. IMPLEMENTATION STRATEGY: Concrete steps and approaches for execution

Provide your analysis in this EXACT JSON structure (no markdown, no extra text):

{
  "documentPurpose": {
    "az": "Sənədin əsas məqsədi və konteksti haqqında ətraflı izahat (3-4 cümlə)",
    "en": "Detailed explanation of the document's main purpose and context (3-4 sentences)",
    "ru": "Подробное объяснение основной цели и контекста документа (3-4 предложения)"
  },
  "summary": {
    "az": "Sənədin əsas məzmunu və əhəmiyyəti haqqında ətraflı icraçı xülasəsi (4-5 cümlə)",
    "en": "Comprehensive executive summary of the document's content and significance (4-5 sentences)",
    "ru": "Подробное резюме содержания и значимости документа для руководства (4-5 предложений)"
  },
  "keyInsights": [
    {
      "az": "Birinci əsas fikir - konkret məlumat və rəqəmlər ilə",
      "en": "First key insight - with specific data and numbers",
      "ru": "Первый ключевой вывод - с конкретными данными и цифрами"
    },
    {
      "az": "İkinci əsas fikir - trend və ya pattern haqqında",
      "en": "Second key insight - about trends or patterns",
      "ru": "Второй ключевой вывод - о трендах или закономерностях"
    },
    {
      "az": "Üçüncü əsas fikir - biznes prosesləri haqqında",
      "en": "Third key insight - about business processes",
      "ru": "Третий ключевой вывод - о бизнес-процессах"
    },
    {
      "az": "Dördüncü əsas fikir - imkanlar və çətinliklər",
      "en": "Fourth key insight - opportunities and challenges",
      "ru": "Четвертый ключевой вывод - возможности и вызовы"
    },
    {
      "az": "Beşinci əsas fikir - strateji əhəmiyyət",
      "en": "Fifth key insight - strategic significance",
      "ru": "Пятый ключевой вывод - стратегическое значение"
    },
    {
      "az": "Altıncı əsas fikir - gələcək perspektivlər",
      "en": "Sixth key insight - future perspectives",
      "ru": "Шестой ключевой вывод - будущие перспективы"
    }
  ],
  "riskAssessment": {
    "level": "Low|Medium|High",
    "factors": [
      {
        "az": "Əsas risk faktoru - konkret təhlükə və onun mənbəyi",
        "en": "Primary risk factor - specific threat and its source",
        "ru": "Основной фактор риска - конкретная угроза и ее источник"
      },
      {
        "az": "İkinci risk faktoru - maliyyə və ya əməliyyat riski",
        "en": "Secondary risk factor - financial or operational risk",
        "ru": "Вторичный фактор риска - финансовый или операционный риск"
      },
      {
        "az": "Üçüncü risk faktoru - bazar və ya rəqabət riski",
        "en": "Third risk factor - market or competitive risk",
        "ru": "Третий фактор риска - рыночный или конкурентный риск"
      },
      {
        "az": "Dördüncü risk faktoru - tənzimləmə və ya uyğunluq riski",
        "en": "Fourth risk factor - regulatory or compliance risk",
        "ru": "Четвертый фактор риска - регулятивный риск или риск соответствия"
      }
    ]
  },
  "decisionGuidance": {
    "az": "Qərar qəbul etmə üçün ətraflı yanaşma və metodologiya (5-6 cümlə)",
    "en": "Detailed decision-making approach and methodology (5-6 sentences)",
    "ru": "Подробный подход к принятию решений и методология (5-6 предложений)"
  },
  "recommendations": [
    {
      "az": "Birinci tövsiyə - dərhal həyata keçirilməli olan fəaliyyət",
      "en": "First recommendation - immediate action to be taken",
      "ru": "Первая рекомендация - немедленное действие для выполнения"
    },
    {
      "az": "İkinci tövsiyə - qısamüddətli strateji addım",
      "en": "Second recommendation - short-term strategic step",
      "ru": "Вторая рекомендация - краткосрочный стратегический шаг"
    },
    {
      "az": "Üçüncü tövsiyə - uzunmüddətli inkişaf planı",
      "en": "Third recommendation - long-term development plan",
      "ru": "Третья рекомендация - долгосрочный план развития"
    },
    {
      "az": "Dördüncü tövsiyə - risk idarəetmə tədbirləri",
      "en": "Fourth recommendation - risk management measures",
      "ru": "Четвертая рекомендация - меры управления рисками"
    },
    {
      "az": "Beşinci tövsiyə - performans monitorinq sistemi",
      "en": "Fifth recommendation - performance monitoring system",
      "ru": "Пятая рекомендация - система мониторинга производительности"
    }
  ],
  "implementationApproach": {
    "az": "Tətbiq yanaşması və metodologiyası haqqında ətraflı təlimat (4-5 cümlə)",
    "en": "Detailed implementation approach and methodology guidance (4-5 sentences)",
    "ru": "Подробное руководство по подходу и методологии реализации (4-5 предложений)"
  },
  "actionItems": [
    {
      "priority": "High",
      "task": {
        "az": "Yüksək prioritetli tapşırıq - konkret addımlar və məsuliyyət",
        "en": "High priority task - specific steps and responsibility",
        "ru": "Задача высокого приоритета - конкретные шаги и ответственность"
      },
      "timeline": {
        "az": "1-2 həftə ərzində",
        "en": "Within 1-2 weeks",
        "ru": "В течение 1-2 недель"
      }
    },
    {
      "priority": "High",
      "task": {
        "az": "İkinci yüksək prioritetli tapşırıq - təcili qərar tələb edən məsələ",
        "en": "Second high priority task - urgent decision required",
        "ru": "Вторая задача высокого приоритета - требуется срочное решение"
      },
      "timeline": {
        "az": "2-3 həftə ərzində",
        "en": "Within 2-3 weeks",
        "ru": "В течение 2-3 недель"
      }
    },
    {
      "priority": "Medium",
      "task": {
        "az": "Orta prioritetli tapşırıq - sistem və ya proses təkmilləşdirmə",
        "en": "Medium priority task - system or process improvement",
        "ru": "Задача средней приоритета - улучшение системы или процесса"
      },
      "timeline": {
        "az": "1-2 ay ərzində",
        "en": "Within 1-2 months",
        "ru": "В течение 1-2 месяцев"
      }
    },
    {
      "priority": "Medium",
      "task": {
        "az": "İkinci orta prioritetli tapşırıq - resurs planlaması və təyinatı",
        "en": "Second medium priority task - resource planning and allocation",
        "ru": "Вторая задача средней приоритета - планирование и распределение ресурсов"
      },
      "timeline": {
        "az": "2-3 ay ərzində",
        "en": "Within 2-3 months",
        "ru": "В течение 2-3 месяцев"
      }
    },
    {
      "priority": "Low",
      "task": {
        "az": "Aşağı prioritetli tapşırıq - uzunmüddətli strategiya işləmə",
        "en": "Low priority task - long-term strategy development",
        "ru": "Задача низкого приоритета - разработка долгосрочной стратегии"
      },
      "timeline": {
        "az": "3-6 ay ərzində",
        "en": "Within 3-6 months",
        "ru": "В течение 3-6 месяцев"
      }
    }
  ],
  "confidence": 0.88
}

CRITICAL: Return ONLY the JSON object above. No markdown formatting, no explanatory text, no code blocks. Just pure JSON.
    `;
  }

  private cleanResponseText(responseText: string): string {
    // Remove markdown code blocks
    let cleaned = responseText.replace(/```json\s*/g, '').replace(/```\s*/g, '');
    
    // Remove any leading/trailing whitespace
    cleaned = cleaned.trim();
    
    // If the response starts with any non-JSON text, try to find the JSON part
    const jsonStart = cleaned.indexOf('{');
    const jsonEnd = cleaned.lastIndexOf('}');
    
    if (jsonStart !== -1 && jsonEnd !== -1 && jsonEnd > jsonStart) {
      cleaned = cleaned.substring(jsonStart, jsonEnd + 1);
    }
    
    return cleaned;
  }

  private validateAndCleanAnalysis(analysis: any): AnalysisResult {
    // Ensure all required fields exist with defaults
    return {
      summary: analysis.summary || "Analysis completed successfully.",
      keyInsights: Array.isArray(analysis.keyInsights) ? analysis.keyInsights.slice(0, 6) : [],
      recommendations: Array.isArray(analysis.recommendations) ? analysis.recommendations.slice(0, 5) : [],
      riskAssessment: {
        level: ['Low', 'Medium', 'High'].includes(analysis.riskAssessment?.level) 
          ? analysis.riskAssessment.level 
          : 'Medium',
        factors: Array.isArray(analysis.riskAssessment?.factors) 
          ? analysis.riskAssessment.factors.slice(0, 4) 
          : []
      },
      actionItems: Array.isArray(analysis.actionItems) 
        ? analysis.actionItems.slice(0, 5).map((item: any) => ({
            priority: ['High', 'Medium', 'Low'].includes(item.priority) ? item.priority : 'Medium',
            task: item.task || 'Review document content',
            timeline: item.timeline || 'TBD'
          }))
        : [],
      confidence: typeof analysis.confidence === 'number' 
        ? Math.max(0.5, Math.min(1.0, analysis.confidence))
        : 0.85
    };
  }

  // Fallback mock analysis for when OpenAI is not available
  private getMockAnalysis(fileType: string): AnalysisResult {
    const templates = {
      'PDF': {
        summary: "This PDF document contains strategic business information requiring management attention. The content suggests operational improvements and growth opportunities that align with current market trends.",
        keyInsights: [
          "Document contains structured business data with clear performance metrics",
          "Content indicates focus on operational efficiency and strategic planning",
          "Multiple stakeholder perspectives are represented in the document",
          "Financial implications require executive-level decision making",
          "Timeline-sensitive items identified requiring immediate attention"
        ],
        riskLevel: 'Medium' as const
      },
      'Excel Spreadsheet': {
        summary: "The spreadsheet contains quantitative business data with performance indicators and financial metrics. Analysis reveals both opportunities for optimization and areas requiring strategic attention.",
        keyInsights: [
          "Numerical data shows clear trends in business performance",
          "Multiple data categories suggest comprehensive business tracking",
          "Quantitative metrics indicate measurable business outcomes",
          "Data structure supports strategic decision-making processes",
          "Performance indicators align with industry best practices"
        ],
        riskLevel: 'Low' as const
      },
      default: {
        summary: "The document provides valuable business insights and contains information relevant to strategic decision-making. Content analysis reveals actionable opportunities for organizational improvement.",
        keyInsights: [
          "Document structure indicates professional business communication",
          "Content suggests strategic planning and operational focus",
          "Information density supports comprehensive business analysis",
          "Multiple business domains are covered in the content",
          "Document timing suggests relevance to current business cycles"
        ],
        riskLevel: 'Medium' as const
      }
    };

    const template = templates[fileType as keyof typeof templates] || templates.default;

    return {
      summary: template.summary,
      keyInsights: template.keyInsights,
      recommendations: [
        "Implement data-driven decision making processes based on document insights",
        "Establish regular review cycles for key performance indicators",
        "Develop action plans for identified improvement opportunities",
        "Create stakeholder communication strategy for key findings",
        "Monitor progress against established benchmarks and timelines"
      ],
      riskAssessment: {
        level: template.riskLevel,
        factors: [
          "Information requires timely action to maintain competitive advantage",
          "Strategic decisions may impact multiple business units",
          "Market conditions could affect implementation timelines",
          "Resource allocation decisions needed for optimal outcomes"
        ]
      },
      actionItems: [
        {
          priority: 'High' as const,
          task: "Review document findings with key stakeholders",
          timeline: "Within 1 week"
        },
        {
          priority: 'High' as const,
          task: "Develop implementation plan for priority recommendations",
          timeline: "Within 2 weeks"
        },
        {
          priority: 'Medium' as const,
          task: "Establish metrics tracking for identified opportunities",
          timeline: "Within 1 month"
        },
        {
          priority: 'Medium' as const,
          task: "Conduct risk assessment for proposed changes",
          timeline: "Within 6 weeks"
        },
        {
          priority: 'Low' as const,
          task: "Schedule quarterly review of progress and outcomes",
          timeline: "Within 3 months"
        }
      ],
      confidence: 0.82
    };
  }

  private validateAndCleanMultilingualAnalysis(analysis: any): MultilingualAnalysisResult {
    // Helper function to ensure multilingual text exists
    const ensureMultilingualText = (text: any, fallback: string): MultilingualText => {
      if (text && typeof text === 'object' && text.az && text.en && text.ru) {
        return text;
      }
      return {
        az: fallback,
        en: fallback,
        ru: fallback
      };
    };

    return {
      documentPurpose: ensureMultilingualText(
        analysis.documentPurpose, 
        "Sənədin məqsədi müəyyən edilməmişdir / Document purpose not determined / Цель документа не определена"
      ),
      summary: ensureMultilingualText(
        analysis.summary, 
        "Analiz tamamlandı / Analysis completed / Анализ завершен"
      ),
      keyInsights: Array.isArray(analysis.keyInsights) 
        ? analysis.keyInsights.slice(0, 6).map((insight: any) => 
            ensureMultilingualText(insight, "Əsas fikir / Key insight / Ключевой вывод")
          )
        : [],
      riskAssessment: {
        level: ['Low', 'Medium', 'High'].includes(analysis.riskAssessment?.level) 
          ? analysis.riskAssessment.level 
          : 'Medium',
        factors: Array.isArray(analysis.riskAssessment?.factors) 
          ? analysis.riskAssessment.factors.slice(0, 4).map((factor: any) => 
              ensureMultilingualText(factor, "Risk faktoru / Risk factor / Фактор риска")
            )
          : []
      },
      decisionGuidance: ensureMultilingualText(
        analysis.decisionGuidance,
        "Qərar təlimatı / Decision guidance / Руководство по решению"
      ),
      recommendations: Array.isArray(analysis.recommendations) 
        ? analysis.recommendations.slice(0, 5).map((rec: any) => 
            ensureMultilingualText(rec, "Tövsiyə / Recommendation / Рекомендация")
          )
        : [],
      implementationApproach: ensureMultilingualText(
        analysis.implementationApproach,
        "Tətbiq yanaşması / Implementation approach / Подход к реализации"
      ),
      actionItems: Array.isArray(analysis.actionItems) 
        ? analysis.actionItems.slice(0, 5).map((item: any) => ({
            priority: ['High', 'Medium', 'Low'].includes(item.priority) ? item.priority : 'Medium',
            task: ensureMultilingualText(item.task, "Tapşırıq / Task / Задача"),
            timeline: ensureMultilingualText(item.timeline, "Müddət / Timeline / Срок")
          }))
        : [],
      confidence: typeof analysis.confidence === 'number' 
        ? Math.max(0.5, Math.min(1.0, analysis.confidence))
        : 0.85
    };
  }

  private getMockMultilingualAnalysis(fileType: string): MultilingualAnalysisResult {
    const templates = {
      'PDF': {
        summary: {
          az: "Bu PDF sənədi strateji biznes məlumatları ehtiva edir və dərhal diqqət tələb edir. Sənəd əməliyyat problemlərini və müxtəlif şöbələrdə təkmilləşdirmə imkanlarını təqdim edir.",
          en: "This PDF document contains strategic business information requiring immediate attention. The document outlines operational challenges and improvement opportunities across departments.",
          ru: "Этот PDF документ содержит стратегическую бизнес-информацию, требующую немедленного внимания. Документ описывает операционные проблемы и возможности улучшения в различных отделах."
        },
        keyInsights: [
          {
            az: "Gəlir axınları 15% rüblük artım göstərir, lakin mənfəət marjları azalır",
            en: "Revenue streams show 15% quarterly growth but profit margins are declining",
            ru: "Потоки доходов показывают 15% квартальный рост, но прибыльность снижается"
          },
          {
            az: "Müştəri cəlb etmə xərcləri son 6 ayda 23% artıb",
            en: "Customer acquisition costs have increased by 23% over the last 6 months",
            ru: "Расходы на привлечение клиентов выросли на 23% за последние 6 месяцев"
          },
          {
            az: "Avropa və Asiya bazarlarında genişlənmə imkanları mövcuddur",
            en: "Market expansion opportunities exist in European and Asian markets",
            ru: "Возможности расширения рынка существуют в европейских и азиатских регионах"
          }
        ],
        riskLevel: 'Medium' as const
      },
      default: {
        summary: {
          az: "Sənəd dəyərli biznes anlayışları təqdim edir və strateji qərar qəbul etmə üçün məlumat ehtiva edir.",
          en: "The document provides valuable business insights and contains information relevant to strategic decision-making.",
          ru: "Документ предоставляет ценные бизнес-инсайты и содержит информацию для стратегического принятия решений."
        },
        keyInsights: [
          {
            az: "Sənəd strukturu peşəkar biznes ünsiyyətini göstərir",
            en: "Document structure indicates professional business communication",
            ru: "Структура документа указывает на профессиональную бизнес-коммуникацию"
          },
          {
            az: "Məzmun strateji planlaşdırma və əməliyyat fokusunu təklif edir",
            en: "Content suggests strategic planning and operational focus",
            ru: "Содержание предполагает стратегическое планирование и операционный фокус"
          }
        ],
        riskLevel: 'Medium' as const
      }
    };

    const template = templates[fileType as keyof typeof templates] || templates.default;

    return {
      documentPurpose: {
        az: "Bu sənəd biznes strategiyası və əməliyyat proseslərinin təkmilləşdirilməsi məqsədilə hazırlanmışdır. Sənəddə mövcud vəziyyətin təhlili və gələcək inkişaf istiqamətləri müəyyən edilir.",
        en: "This document is prepared for the purpose of improving business strategy and operational processes. The document analyzes the current situation and defines future development directions.",
        ru: "Этот документ подготовлен с целью улучшения бизнес-стратегии и операционных процессов. В документе анализируется текущая ситуация и определяются направления будущего развития."
      },
      summary: template.summary,
      keyInsights: template.keyInsights,
      decisionGuidance: {
        az: "Qərar qəbul etmək üçün əvvəlcə bütün maraqlı tərəflərlə məsləhətləşmə aparın. Riskləri qiymətləndirin və alternativ həlləri nəzərdən keçirin. Maliyyə və əməliyyat təsirini hesablayın. Tətbiq üçün mərhələli yanaşma seçin və nəticələri mütəmadi olaraq monitorinq edin.",
        en: "To make decisions, first consult with all stakeholders. Assess risks and consider alternative solutions. Calculate financial and operational impact. Choose a phased approach for implementation and regularly monitor results.",
        ru: "Для принятия решений сначала проконсультируйтесь со всеми заинтересованными сторонами. Оцените риски и рассмотрите альтернативные решения. Рассчитайте финансовое и операционное воздействие. Выберите поэтапный подход к реализации и регулярно отслеживайте результаты."
      },
      recommendations: [
        {
          az: "Sənəd anlayışlarına əsaslanan məlumat əsaslı qərar qəbul etmə proseslərini tətbiq edin",
          en: "Implement data-driven decision making processes based on document insights",
          ru: "Внедрить процессы принятия решений на основе данных из документа"
        },
        {
          az: "Əsas performans göstəriciləri üçün müntəzəm nəzərdən keçirmə dövrləri yaradın",
          en: "Establish regular review cycles for key performance indicators",
          ru: "Установить регулярные циклы пересмотра ключевых показателей эффективности"
        },
        {
          az: "Müəyyən edilmiş təkmilləşdirmə imkanları üçün fəaliyyət planları hazırlayın",
          en: "Develop action plans for identified improvement opportunities",
          ru: "Разработать планы действий для выявленных возможностей улучшения"
        }
      ],
      implementationApproach: {
        az: "Tətbiq prosesini üç mərhələdə həyata keçirin: hazırlıq, pilot tətbiq və tam genişləndirmə. Hər mərhələdə nəticələri qiymətləndirin və lazımi düzəlişləri edin. Komanda üzvlərini öyrədin və dəstək sistemi yaradın.",
        en: "Implement the process in three phases: preparation, pilot implementation, and full rollout. Evaluate results at each stage and make necessary adjustments. Train team members and create a support system.",
        ru: "Реализуйте процесс в три этапа: подготовка, пилотное внедрение и полное развертывание. Оценивайте результаты на каждом этапе и вносите необходимые корректировки. Обучите членов команды и создайте систему поддержки."
      },
      riskAssessment: {
        level: template.riskLevel,
        factors: [
          {
            az: "Məlumat rəqabət üstünlüyünü saxlamaq üçün vaxtında hərəkət tələb edir",
            en: "Information requires timely action to maintain competitive advantage",
            ru: "Информация требует своевременных действий для поддержания конкурентного преимущества"
          },
          {
            az: "Strateji qərarlar çoxlu biznes bölmələrinə təsir edə bilər",
            en: "Strategic decisions may impact multiple business units",
            ru: "Стратегические решения могут повлиять на несколько бизнес-подразделений"
          }
        ]
      },
      actionItems: [
        {
          priority: 'High' as const,
          task: {
            az: "Sənəd nəticələrini əsas maraqlı tərəflərlə nəzərdən keçirin",
            en: "Review document findings with key stakeholders",
            ru: "Обсудить результаты документа с ключевыми заинтересованными сторонами"
          },
          timeline: {
            az: "1 həftə ərzində",
            en: "Within 1 week",
            ru: "В течение 1 недели"
          }
        },
        {
          priority: 'Medium' as const,
          task: {
            az: "Prioritet tövsiyələri üçün tətbiq planı hazırlayın",
            en: "Develop implementation plan for priority recommendations", 
            ru: "Разработать план реализации приоритетных рекомендаций"
          },
          timeline: {
            az: "2 həftə ərzində",
            en: "Within 2 weeks",
            ru: "В течение 2 недель"
          }
        }
      ],
      confidence: 0.82
    };
  }
}

export default AIAnalyzer;
