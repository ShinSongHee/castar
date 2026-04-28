/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TASTE_QUESTIONS } from '../constants';
import { TasteTestAnswer, AIRecommendation, UserType } from '../types';
import { getTasteAnalysis, getAIRecommendations } from '../services/geminiService';
import { Loader2, ArrowRight, Sparkles, Music } from 'lucide-react';

interface Props {
  onFinish: () => void;
  userType: UserType;
}

export default function ScreenTasteTest({ onFinish, userType }: Props) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<TasteTestAnswer[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [recommendations, setRecommendations] = useState<AIRecommendation[]>([]);

  const handleAnswer = (answer: string) => {
    const newAnswers = [...answers, { questionId: TASTE_QUESTIONS[currentIdx].id, answer }];
    setAnswers(newAnswers);

    if (currentIdx < TASTE_QUESTIONS.length - 1) {
      setCurrentIdx(currentIdx + 1);
    } else {
      finishTest(newAnswers);
    }
  };

  const finishTest = async (finalAnswers: TasteTestAnswer[]) => {
    setIsAnalyzing(true);
    try {
      const [analysisResult, recs] = await Promise.all([
        getTasteAnalysis(finalAnswers),
        getAIRecommendations(userType || 'beginner')
      ]);
      setAnalysis(analysisResult);
      setRecommendations(recs);
      
      // Save for persistent use
      localStorage.setItem('user_taste_analysis', analysisResult);
      localStorage.setItem('user_taste_answers', JSON.stringify(finalAnswers));
      localStorage.setItem('user_type', userType || 'beginner');
      
      // Navigate to main screen immediately after analysis
      onFinish();
    } catch (err) {
      console.error(err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  if (isAnalyzing) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6 text-center">
        <div className="relative">
           <motion.div 
             animate={{ rotate: 360 }}
             transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
             className="w-24 h-24 border-b-2 border-theatre-gold rounded-full"
           />
           <Music className="absolute inset-0 m-auto text-theatre-gold animate-bounce" size={32} />
        </div>
        <div className="space-y-2">
          <p className="text-2xl font-serif font-bold text-white tracking-widest uppercase">당신의 취향을 분석 중</p>
          <p className="text-gray-400 font-sans font-light">당신만을 위한 완벽한 무대를 준비하고 있습니다...</p>
        </div>
      </div>
    );
  }

  if (analysis) {
    return (
      <div id="test-result" className="p-8 space-y-12">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
          <div className="flex items-center gap-2 text-theatre-gold">
            <Sparkles size={20} />
            <h2 className="text-xl font-serif uppercase tracking-[0.2em]">나의 뮤지컬 모티프</h2>
          </div>
          <div className="theatre-card border-theatre-gold/30 p-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-theatre-red/10 rotate-45 translate-x-12 -translate-y-12" />
            <p className="relative text-xl font-serif italic text-white leading-relaxed">
              "{analysis}"
            </p>
          </div>
        </motion.div>

        <div className="space-y-8">
          <h3 className="text-2xl font-serif font-bold text-white tracking-tight">추천 공연 리스트</h3>
          <div className="grid grid-cols-1 gap-6">
            {recommendations.map((rec, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                className="theatre-card gold-border p-6 space-y-4 hover:bg-white/10 transition-colors"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[10px] font-bold text-theatre-gold uppercase tracking-[0.2em] bg-theatre-gold/10 px-2 py-0.5 rounded border border-theatre-gold/20">추천작</span>
                    <h4 className="text-2xl font-serif font-bold text-white mt-2">{rec.workTitle}</h4>
                  </div>
                  <div className="text-right">
                    <p className="text-xs uppercase tracking-widest text-gray-500 mb-1">{rec.role}</p>
                    <p className="text-lg font-serif font-bold text-theatre-gold">{rec.actor}</p>
                  </div>
                </div>
                <div className="h-[1px] w-full bg-white/10" />
                <p className="text-sm text-gray-400 font-sans font-light leading-relaxed italic">
                  "{rec.reason}"
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        <button 
          onClick={onFinish}
          className="velvet-button w-full font-serif uppercase tracking-widest"
        >
          더 많은 캐스팅 탐색하기
        </button>
      </div>
    );
  }

  const question = TASTE_QUESTIONS[currentIdx];

  return (
    <div id="taste-test" className="p-8 space-y-12">
      <div className="space-y-3">
        <div className="flex justify-between text-[10px] items-end uppercase tracking-[0.3em] font-serif font-bold text-theatre-gold/60">
           <span>Act {currentIdx + 1}</span>
           <span>Finale {TASTE_QUESTIONS.length}</span>
        </div>
        <div className="w-full bg-white/5 h-[1px] relative">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${((currentIdx + 1) / TASTE_QUESTIONS.length) * 100}%` }}
            className="bg-theatre-gold h-full shadow-[0_0_10px_rgba(251,191,36,0.5)]"
          />
        </div>
      </div>

      <div className="space-y-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={question.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-10"
          >
            <h2 className="text-4xl font-serif font-bold text-white leading-snug">
              {question.question}
            </h2>

            <div className="grid grid-cols-1 gap-4">
              {question.options.map((opt) => (
                <button
                  key={opt}
                  onClick={() => handleAnswer(opt)}
                  className="group theatre-card gold-border p-6 text-left hover:bg-theatre-red/10 transition-all flex items-center justify-between cursor-pointer"
                >
                  <span className="text-lg font-serif italic text-white group-hover:text-theatre-gold transition-colors">{opt}</span>
                  <ArrowRight className="text-theatre-gold opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all" size={20} />
                </button>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
