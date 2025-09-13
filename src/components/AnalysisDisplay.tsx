'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  CheckCircle, 
  AlertTriangle, 
  TrendingUp, 
  Brain, 
  Download, 
  Copy, 
  Eye,
  EyeOff,
  BarChart3,
  Clock,
  Flag,
  Lightbulb,
  Shield,
  Target,
  FileText
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { MultilingualAnalysisResult, MultilingualText } from '@/lib/types';

interface AnalysisDisplayProps {
  analysis: MultilingualAnalysisResult;
  onReset: () => void;
}

const AnalysisDisplay: React.FC<AnalysisDisplayProps> = ({ analysis, onReset }) => {
  const { currentLanguage, t } = useLanguage();
  const [showRawJSON, setShowRawJSON] = useState(false);
  const [copiedToClipboard, setCopiedToClipboard] = useState(false);

  // Helper function to get text in current language
  const getText = (multilingualText: MultilingualText): string => {
    return multilingualText[currentLanguage] || multilingualText.en;
  };

  const getRiskColor = (level: string) => {
    switch (level) {
      case 'High': return 'text-red-400 bg-red-500/10 border-red-500/20';
      case 'Medium': return 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20';
      case 'Low': return 'text-green-400 bg-green-500/10 border-green-500/20';
      default: return 'text-gray-400 bg-gray-500/10 border-gray-500/20';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High': return 'text-red-400 bg-red-500/20';
      case 'Medium': return 'text-yellow-400 bg-yellow-500/20';
      case 'Low': return 'text-green-400 bg-green-500/20';
      default: return 'text-gray-400 bg-gray-500/20';
    }
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(analysis, null, 2));
      setCopiedToClipboard(true);
      setTimeout(() => setCopiedToClipboard(false), 2000);
    } catch (err) {
      console.error('Failed to copy to clipboard:', err);
    }
  };

  const downloadJSON = () => {
    const dataStr = JSON.stringify(analysis, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'analysis-results.json';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Header with Actions */}
      <motion.div
        className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 p-6 bg-white/5 backdrop-blur-lg rounded-3xl border border-white/10"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center gap-3">
          <div className="p-3 bg-gradient-to-r from-green-500/20 to-blue-500/20 rounded-xl">
            <Brain className="w-6 h-6 text-green-400" />
          </div>
          <div>
            <h2 className="text-2xl font-bold">{t('analysisComplete')}</h2>
            <p className="text-gray-300">
              {t('confidence')}: {(analysis.confidence * 100).toFixed(1)}%
            </p>
          </div>
        </div>
        
        <div className="flex gap-3">
          <motion.button
            onClick={() => setShowRawJSON(!showRawJSON)}
            className="flex items-center gap-2 px-4 py-2 bg-gray-600/50 rounded-xl hover:bg-gray-600/70 transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {showRawJSON ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
{showRawJSON ? t('hideJSON') : t('showJSON')}
          </motion.button>
          
          <motion.button
            onClick={copyToClipboard}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600/50 rounded-xl hover:bg-blue-600/70 transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Copy className="w-4 h-4" />
{copiedToClipboard ? t('copied') : t('copy')}
          </motion.button>
          
          <motion.button
            onClick={downloadJSON}
            className="flex items-center gap-2 px-4 py-2 bg-purple-600/50 rounded-xl hover:bg-purple-600/70 transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Download className="w-4 h-4" />
{t('download')}
          </motion.button>
          
          <motion.button
            onClick={onReset}
            className="flex items-center gap-2 px-4 py-2 bg-gray-600/50 rounded-xl hover:bg-gray-600/70 transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
{t('newAnalysis')}
          </motion.button>
        </div>
      </motion.div>

      {/* Raw JSON View */}
      <AnimatePresence>
        {showRawJSON && (
          <motion.div
            className="p-6 bg-black/40 backdrop-blur-lg rounded-3xl border border-white/10"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <pre className="text-sm text-gray-300 overflow-x-auto whitespace-pre-wrap">
              {JSON.stringify(analysis, null, 2)}
            </pre>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Document Purpose Section */}
      <motion.div
        className="p-6 bg-white/5 backdrop-blur-lg rounded-3xl border border-white/10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <div className="flex items-center gap-3 mb-4">
          <FileText className="w-6 h-6 text-cyan-400" />
          <h3 className="text-xl font-bold">{t('documentPurpose')}</h3>
        </div>
        <p className="text-gray-300 leading-relaxed">{getText(analysis.documentPurpose)}</p>
      </motion.div>

      {/* Summary Section */}
      <motion.div
        className="p-6 bg-white/5 backdrop-blur-lg rounded-3xl border border-white/10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.15 }}
      >
        <div className="flex items-center gap-3 mb-4">
          <BarChart3 className="w-6 h-6 text-blue-400" />
          <h3 className="text-xl font-bold">{t('executiveSummary')}</h3>
        </div>
        <p className="text-gray-300 leading-relaxed">{getText(analysis.summary)}</p>
      </motion.div>

      {/* Key Insights */}
      <motion.div
        className="p-6 bg-white/5 backdrop-blur-lg rounded-3xl border border-white/10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <div className="flex items-center gap-3 mb-4">
          <Lightbulb className="w-6 h-6 text-yellow-400" />
          <h3 className="text-xl font-bold">{t('keyInsights')}</h3>
        </div>
        <div className="space-y-3">
          {analysis.keyInsights.map((insight, index) => (
            <motion.div
              key={index}
              className="flex items-start gap-3 p-3 bg-white/5 rounded-xl"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <div className="w-2 h-2 bg-yellow-400 rounded-full mt-2 flex-shrink-0" />
              <p className="text-gray-300">{getText(insight)}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Risk Assessment */}
      <motion.div
        className="p-6 bg-white/5 backdrop-blur-lg rounded-3xl border border-white/10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <div className="flex items-center gap-3 mb-4">
          <Shield className="w-6 h-6 text-orange-400" />
          <h3 className="text-xl font-bold">{t('riskAssessment')}</h3>
        </div>
        <div className="space-y-4">
          <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl border ${getRiskColor(analysis.riskAssessment.level)}`}>
            <AlertTriangle className="w-4 h-4" />
            <span className="font-semibold">{t(`${analysis.riskAssessment.level.toLowerCase()}Risk` as keyof typeof import('@/lib/types').UI_TRANSLATIONS.en)}</span>
          </div>
          <div className="space-y-2">
            {analysis.riskAssessment.factors.map((factor, index) => (
              <motion.div
                key={index}
                className="flex items-start gap-3 p-3 bg-white/5 rounded-xl"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <div className="w-2 h-2 bg-orange-400 rounded-full mt-2 flex-shrink-0" />
                <p className="text-gray-300">{getText(factor)}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Decision Guidance */}
      <motion.div
        className="p-6 bg-white/5 backdrop-blur-lg rounded-3xl border border-white/10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <div className="flex items-center gap-3 mb-4">
          <TrendingUp className="w-6 h-6 text-indigo-400" />
          <h3 className="text-xl font-bold">{t('decisionGuidance')}</h3>
        </div>
        <p className="text-gray-300 leading-relaxed">{getText(analysis.decisionGuidance)}</p>
      </motion.div>

      {/* Recommendations */}
      <motion.div
        className="p-6 bg-white/5 backdrop-blur-lg rounded-3xl border border-white/10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.45 }}
      >
        <div className="flex items-center gap-3 mb-4">
          <Target className="w-6 h-6 text-green-400" />
          <h3 className="text-xl font-bold">{t('recommendations')}</h3>
        </div>
        <div className="space-y-3">
          {analysis.recommendations.map((recommendation, index) => (
            <motion.div
              key={index}
              className="flex items-start gap-3 p-3 bg-white/5 rounded-xl"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <CheckCircle className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
              <p className="text-gray-300">{getText(recommendation)}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Implementation Approach */}
      <motion.div
        className="p-6 bg-white/5 backdrop-blur-lg rounded-3xl border border-white/10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
      >
        <div className="flex items-center gap-3 mb-4">
          <Brain className="w-6 h-6 text-pink-400" />
          <h3 className="text-xl font-bold">{t('implementationApproach')}</h3>
        </div>
        <p className="text-gray-300 leading-relaxed">{getText(analysis.implementationApproach)}</p>
      </motion.div>

      {/* Action Items */}
      <motion.div
        className="p-6 bg-white/5 backdrop-blur-lg rounded-3xl border border-white/10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.55 }}
      >
        <div className="flex items-center gap-3 mb-4">
          <Flag className="w-6 h-6 text-purple-400" />
          <h3 className="text-xl font-bold">{t('actionItems')}</h3>
        </div>
        <div className="space-y-4">
          {analysis.actionItems.map((item, index) => (
            <motion.div
              key={index}
              className="p-4 bg-white/5 rounded-xl border border-white/10"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <div className="flex items-start justify-between gap-4 mb-2">
                <div className="flex-1">
                  <p className="text-white font-medium">{getText(item.task)}</p>
                </div>
                <div className={`px-3 py-1 rounded-full text-xs font-semibold ${getPriorityColor(item.priority)}`}>
                  {t(`${item.priority.toLowerCase()}Priority` as keyof typeof import('@/lib/types').UI_TRANSLATIONS.en)}
                </div>
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <Clock className="w-4 h-4" />
                <span className="text-sm">{getText(item.timeline)}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default AnalysisDisplay;
