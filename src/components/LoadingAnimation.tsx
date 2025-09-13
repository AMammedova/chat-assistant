'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Brain, 
  FileText, 
  Search, 
  Lightbulb, 
  Target, 
  Shield, 
  TrendingUp,
  Sparkles,
  Zap,
  Eye
} from 'lucide-react';

interface LoadingAnimationProps {
  fileName?: string;
}

const LoadingAnimation: React.FC<LoadingAnimationProps> = ({ fileName }) => {
  const [currentStage, setCurrentStage] = useState(0);
  const [progress, setProgress] = useState(0);

  const stages = [
    {
      icon: FileText,
      key: 'parsing',
      az: 'Oxunur...',
      en: 'Reading...',
      ru: 'Чтение...',
      color: 'text-blue-400',
      bgColor: 'from-blue-500/20 to-cyan-500/20'
    },
    {
      icon: Brain,
      key: 'analyzing',
      az: 'AI analizi...',
      en: 'AI analyzing...',
      ru: 'ИИ анализ...',
      color: 'text-purple-400',
      bgColor: 'from-purple-500/20 to-pink-500/20'
    },
    {
      icon: TrendingUp,
      key: 'finalizing',
      az: 'Tamamlanır...',
      en: 'Finalizing...',
      ru: 'Завершение...',
      color: 'text-emerald-400',
      bgColor: 'from-emerald-500/20 to-green-500/20'
    }
  ];

  useEffect(() => {
    const stageInterval = setInterval(() => {
      setCurrentStage((prev) => (prev + 1) % stages.length);
    }, 2500); // Change stage every 2.5 seconds

    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) return 0;
        return prev + Math.random() * 5 + 2; // Random progress increment
      });
    }, 200);

    return () => {
      clearInterval(stageInterval);
      clearInterval(progressInterval);
    };
  }, [stages.length]);

  const currentStageData = stages[currentStage];

  return (
    <div className="text-center">
      <div className="bg-white/5 backdrop-blur-lg rounded-3xl p-8 border border-white/10">
        {/* Main Animation Container */}
        <div className="relative mb-8">
          {/* Background Glow Effect */}
          <motion.div
            className={`absolute inset-0 rounded-full bg-gradient-to-r ${currentStageData.bgColor} blur-3xl opacity-30`}
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />

          {/* Central Brain Icon */}
          <motion.div
            className="relative z-10 mx-auto w-24 h-24 flex items-center justify-center bg-gradient-to-r from-blue-500/20 to-purple-600/20 rounded-full border border-white/20"
            animate={{
              rotate: 360,
              scale: [1, 1.05, 1],
            }}
            transition={{
              rotate: { duration: 20, repeat: Infinity, ease: "linear" },
              scale: { duration: 2, repeat: Infinity, ease: "easeInOut" }
            }}
          >
            <Brain className="w-12 h-12 text-white" />
            
            {/* Orbiting Icons */}
            {stages.map((stage, index) => {
              const StageIcon = stage.icon;
              const angle = (index / stages.length) * 360;
              const isActive = index === currentStage;
              
              return (
                <motion.div
                  key={stage.key}
                  className={`absolute w-10 h-10 flex items-center justify-center rounded-full ${
                    isActive 
                      ? `bg-gradient-to-r ${stage.bgColor} border-2 border-white/40` 
                      : 'bg-white/10 border border-white/20'
                  }`}
                  style={{
                    transformOrigin: '0 0',
                  }}
                  animate={{
                    rotate: [0, 360],
                    scale: isActive ? [1, 1.3, 1] : 1,
                    x: Math.cos((angle * Math.PI) / 180) * 60,
                    y: Math.sin((angle * Math.PI) / 180) * 60,
                  }}
                  transition={{
                    rotate: { duration: 15, repeat: Infinity, ease: "linear" },
                    scale: isActive ? { duration: 1, repeat: Infinity, ease: "easeInOut" } : {},
                    x: { duration: 15, repeat: Infinity, ease: "linear" },
                    y: { duration: 15, repeat: Infinity, ease: "linear" },
                  }}
                >
                  <StageIcon 
                    className={`w-5 h-5 ${isActive ? stage.color : 'text-gray-400'}`} 
                  />
                </motion.div>
              );
            })}
          </motion.div>

          {/* Particle Effects */}
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-blue-400 rounded-full opacity-60"
              style={{
                left: '50%',
                top: '50%',
              }}
              animate={{
                x: [0, Math.cos((i * 60 * Math.PI) / 180) * 150],
                y: [0, Math.sin((i * 60 * Math.PI) / 180) * 150],
                opacity: [0.6, 0, 0.6],
                scale: [0, 1, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: i * 0.5,
                ease: "easeOut"
              }}
            />
          ))}
        </div>

        {/* Stage Information */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStage}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="mb-6"
          >
            <h3 className={`text-2xl font-bold mb-2 ${currentStageData.color}`}>
              {currentStageData.az}
            </h3>
            {fileName && (
              <p className="text-gray-400 text-sm mb-4">
                {fileName}
              </p>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Progress Bar */}
        <div className="w-full bg-white/10 rounded-full h-3 mb-6 overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full relative"
            initial={{ width: 0 }}
            animate={{ width: `${Math.min(progress, 95)}%` }}
            transition={{ duration: 0.3 }}
          >
            {/* Shimmer effect */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
              animate={{ x: ['-100%', '100%'] }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            />
          </motion.div>
        </div>

        {/* Fun Facts */}
        <motion.div
          className="text-sm text-gray-300 space-y-2"
          animate={{ opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="flex items-center justify-center gap-2">
            <Sparkles className="w-4 h-4 text-yellow-400" />
            <span>AI həqiqətən düşünür və analiz edir</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <Zap className="w-4 h-4 text-blue-400" />
            <span>3 dildə professional nəticə hazırlanır</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <Eye className="w-4 h-4 text-purple-400" />
            <span>Manager səviyyəsində qərar dəstəyi</span>
          </div>
        </motion.div>

        {/* Floating Elements */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-3xl">
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-white/30 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -20, 0],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default LoadingAnimation;
