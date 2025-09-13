'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Brain, 
  Lightbulb, 
  Search,
  Target,
  TrendingUp,
  AlertTriangle,
  CheckCircle
} from 'lucide-react';

interface AIThoughtsProps {
  isAnalyzing: boolean;
  fileName?: string;
}

const AIThoughts: React.FC<AIThoughtsProps> = ({ isAnalyzing, fileName }) => {
  const [currentThought, setCurrentThought] = useState(0);
  const [visibleThoughts, setVisibleThoughts] = useState<number[]>([]);

  const thoughts = [
    {
      icon: Search,
      text: "Sənəd oxunur və təhlil edilir...",
      type: "analyzing",
      color: "text-blue-400",
      bgColor: "bg-blue-500/10"
    },
    {
      icon: Brain,
      text: "AI analizi aparılır...",
      type: "processing",
      color: "text-purple-400",
      bgColor: "bg-purple-500/10"
    },
    {
      icon: Lightbulb,
      text: "Nəticələr və tövsiyələr hazırlanır...",
      type: "insight",
      color: "text-yellow-400",
      bgColor: "bg-yellow-500/10"
    },
    {
      icon: CheckCircle,
      text: "Analiz tamamlandı, nəticələr hazırdır...",
      type: "finalizing",
      color: "text-emerald-400",
      bgColor: "bg-emerald-500/10"
    }
  ];

  useEffect(() => {
    if (!isAnalyzing) {
      setVisibleThoughts([]);
      setCurrentThought(0);
      return;
    }

    let thoughtIndex = 0;
    const showNextThought = () => {
      if (thoughtIndex < thoughts.length) {
        setVisibleThoughts(prev => [...prev, thoughtIndex]);
        setCurrentThought(thoughtIndex);
        thoughtIndex++;
        
        // Random delay between thoughts (1-2 seconds)
        const delay = Math.random() * 1000 + 1000;
        setTimeout(showNextThought, delay);
      }
    };

    // Start showing thoughts after a small delay
    setTimeout(showNextThought, 1000);
  }, [isAnalyzing, thoughts.length]);

  if (!isAnalyzing || visibleThoughts.length === 0) return null;

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="bg-white/5 backdrop-blur-lg rounded-3xl p-6 border border-white/10">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <motion.div
            className="p-2 bg-gradient-to-r from-blue-500/20 to-purple-600/20 rounded-xl"
            animate={{
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <Brain className="w-6 h-6 text-blue-400" />
          </motion.div>
          <div>
            <h3 className="text-lg font-bold text-white">AI Düşüncələri</h3>
            <p className="text-sm text-gray-400">
              {fileName ? `${fileName} təhlil edilir` : 'Sənəd təhlil edilir'}
            </p>
          </div>
        </div>

        {/* Thoughts List */}
        <div className="space-y-2 max-h-48 overflow-y-auto">
          <AnimatePresence>
            {visibleThoughts.map((thoughtIndex, mapIndex) => {
              const thought = thoughts[thoughtIndex];
              const ThoughtIcon = thought.icon;
              const isLatest = thoughtIndex === currentThought;

              return (
                <motion.div
                  key={`thought-${thoughtIndex}-${mapIndex}`}
                  initial={{ opacity: 0, x: -20, scale: 0.9 }}
                  animate={{ 
                    opacity: isLatest ? 1 : 0.7, 
                    x: 0, 
                    scale: 1,
                    y: 0
                  }}
                  exit={{ opacity: 0, x: 20, scale: 0.9 }}
                  transition={{ 
                    duration: 0.5,
                    type: "spring",
                    stiffness: 100
                  }}
                  className={`
                    flex items-start gap-3 p-3 rounded-2xl transition-all duration-300
                    ${isLatest 
                      ? `${thought.bgColor} border border-white/20 shadow-lg` 
                      : 'bg-white/5 border border-white/10'
                    }
                  `}
                >
                  {/* Icon */}
                  <div className={`
                    w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0
                    ${isLatest ? thought.bgColor : 'bg-white/5'}
                  `}>
                    <ThoughtIcon 
                      className={`w-4 h-4 ${isLatest ? thought.color : 'text-gray-500'}`} 
                    />
                  </div>

                  {/* Text */}
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm ${
                      isLatest ? 'text-white' : 'text-gray-400'
                    }`}>
                      {thought.text}
                    </p>
                  </div>

                  {/* Typing indicator for latest thought */}
                  {isLatest && (
                    <motion.div
                      className="flex gap-1"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.3 }}
                    >
                      {[...Array(3)].map((_, i) => (
                        <motion.div
                          key={i}
                          className="w-1 h-1 bg-blue-400 rounded-full"
                          animate={{
                            scale: [1, 1.5, 1],
                            opacity: [0.5, 1, 0.5],
                          }}
                          transition={{
                            duration: 1,
                            repeat: Infinity,
                            delay: i * 0.2,
                          }}
                        />
                      ))}
                    </motion.div>
                  )}
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Progress indicator */}
        <div className="mt-4 pt-4 border-t border-white/10">
          <div className="flex items-center justify-between text-xs text-gray-400 mb-2">
            <span>Düşüncə prosesi</span>
            <span>{visibleThoughts.length}/{thoughts.length}</span>
          </div>
          <div className="w-full bg-white/10 rounded-full h-1">
            <motion.div
              className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${(visibleThoughts.length / thoughts.length) * 100}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIThoughts;
