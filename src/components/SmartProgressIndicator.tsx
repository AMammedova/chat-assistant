'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { 
  FileText, 
  Search, 
  Brain, 
  Lightbulb, 
  Target, 
  Shield,
  CheckCircle,
  Clock,
  Zap
} from 'lucide-react';

interface SmartProgressIndicatorProps {
  fileName?: string;
  fileSize?: number;
  isAnalyzing: boolean;
}

const SmartProgressIndicator: React.FC<SmartProgressIndicatorProps> = ({ 
  fileName, 
  fileSize, 
  isAnalyzing 
}) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [estimatedTime, setEstimatedTime] = useState(30);

  const steps = useMemo(() => [
    {
      id: 'parsing',
      icon: Search,
      title: 'Oxunur',
      description: 'Sənəd təhlil edilir',
      color: 'text-blue-400',
      bgColor: 'bg-blue-500/20',
      duration: 2000
    },
    {
      id: 'analyzing',
      icon: Brain,
      title: 'AI Analizi',
      description: 'Məzmun təhlil edilir',
      color: 'text-purple-400',
      bgColor: 'bg-purple-500/20',
      duration: 4000
    },
    {
      id: 'finalizing',
      icon: CheckCircle,
      title: 'Tamamlanır',
      description: 'Nəticələr hazırlanır',
      color: 'text-emerald-400',
      bgColor: 'bg-emerald-500/20',
      duration: 1000
    }
  ], []);

  useEffect(() => {
    if (!isAnalyzing) return;

    // Estimate time based on file size
    const baseTime = 8; // seconds
    const sizeMultiplier = fileSize ? Math.min(fileSize / (1024 * 1024), 2) : 1;
    setEstimatedTime(Math.round(baseTime + sizeMultiplier * 3));

    let stepIndex = 0;
    const progressThroughSteps = () => {
      if (stepIndex < steps.length - 1) {
        setTimeout(() => {
          setCurrentStep(stepIndex + 1);
          stepIndex++;
          progressThroughSteps();
        }, steps[stepIndex].duration);
      }
    };

    progressThroughSteps();

    // Time counter
    const timeInterval = setInterval(() => {
      setTimeElapsed(prev => prev + 1);
    }, 1000);

    return () => {
      clearInterval(timeInterval);
      setCurrentStep(0);
      setTimeElapsed(0);
    };
  }, [isAnalyzing, fileSize, steps]);

  if (!isAnalyzing) return null;

  const completedSteps = currentStep;
  const totalSteps = steps.length - 1; // Exclude complete step
  const progressPercentage = (completedSteps / totalSteps) * 100;

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Header with file info */}
      <div className="mb-8 text-center">
        <h3 className="text-2xl font-bold mb-2 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
          AI Analizi Davam Edir
        </h3>
        {fileName && (
          <p className="text-gray-400 text-sm mb-2">{fileName}</p>
        )}
        <div className="flex items-center justify-center gap-4 text-sm text-gray-300">
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>{timeElapsed}s</span>
          </div>
          <div className="flex items-center gap-1">
            <Zap className="w-4 h-4" />
            <span>~{estimatedTime}s</span>
          </div>
        </div>
      </div>

      {/* Progress Steps */}
      <div className="space-y-4">
        {steps.slice(0, -1).map((step, index) => {
          const StepIcon = step.icon;
          const isCompleted = index < currentStep;
          const isActive = index === currentStep;

          return (
            <motion.div
              key={step.id}
              className={`
                flex items-center gap-4 p-4 rounded-2xl border transition-all duration-500
                ${isCompleted 
                  ? 'bg-white/10 border-green-500/30' 
                  : isActive 
                  ? `${step.bgColor} border-white/30 shadow-lg` 
                  : 'bg-white/5 border-white/10'
                }
              `}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              {/* Step Icon */}
              <div className={`
                relative w-12 h-12 rounded-full flex items-center justify-center
                ${isCompleted 
                  ? 'bg-green-500/20 border-2 border-green-500/50' 
                  : isActive 
                  ? `${step.bgColor} border-2 border-white/30` 
                  : 'bg-white/5 border border-white/20'
                }
              `}>
                {isCompleted ? (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 500 }}
                  >
                    <CheckCircle className="w-6 h-6 text-green-400" />
                  </motion.div>
                ) : (
                  <StepIcon 
                    className={`w-6 h-6 ${
                      isActive ? step.color : 'text-gray-500'
                    }`} 
                  />
                )}

                {/* Active pulse effect */}
                {isActive && (
                  <motion.div
                    className={`absolute inset-0 rounded-full ${step.bgColor} opacity-50`}
                    animate={{
                      scale: [1, 1.5, 1],
                      opacity: [0.5, 0, 0.5],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />
                )}
              </div>

              {/* Step Content */}
              <div className="flex-1">
                <h4 className={`font-semibold ${
                  isCompleted 
                    ? 'text-green-300' 
                    : isActive 
                    ? 'text-white' 
                    : 'text-gray-400'
                }`}>
                  {step.title}
                </h4>
                <p className={`text-sm ${
                  isCompleted 
                    ? 'text-green-400/80' 
                    : isActive 
                    ? 'text-gray-300' 
                    : 'text-gray-500'
                }`}>
                  {step.description}
                </p>
              </div>

              {/* Loading spinner for active step */}
              {isActive && (
                <motion.div
                  className="w-6 h-6 border-2 border-white/20 border-t-white rounded-full"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                />
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Overall Progress Bar */}
      <div className="mt-8">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm text-gray-400">Ümumi İrəliləyiş</span>
          <span className="text-sm text-gray-400">{Math.round(progressPercentage)}%</span>
        </div>
        <div className="w-full bg-white/10 rounded-full h-2 overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-emerald-500 rounded-full relative"
            initial={{ width: 0 }}
            animate={{ width: `${progressPercentage}%` }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            {/* Shimmer effect */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
              animate={{ x: ['-100%', '100%'] }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            />
          </motion.div>
        </div>
      </div>

      {/* Fun AI Facts */}
      <motion.div
        className="mt-6 p-4 bg-white/5 rounded-2xl border border-white/10"
        animate={{ 
          backgroundColor: ['rgba(255,255,255,0.05)', 'rgba(255,255,255,0.1)', 'rgba(255,255,255,0.05)'] 
        }}
        transition={{ duration: 3, repeat: Infinity }}
      >
        <div className="text-center text-sm text-gray-300">
          <p className="mb-1">💡 <strong>Bildiniz mi?</strong></p>
          <p>AI-mız saniyədə 1000+ sözü təhlil edə bilir və 15 fərqli parametrə görə qiymətləndirmə aparır!</p>
        </div>
      </motion.div>
    </div>
  );
};

export default SmartProgressIndicator;
