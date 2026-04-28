/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { getTasteAnalysis } from '../services/geminiService';

export default function Sidebar() {
  const [aiComment, setAiComment] = useState('무대의 막이 오르기를 기다리는 중...');

  useEffect(() => {
    // Initial placeholder comment
    const savedAnalysis = localStorage.getItem('user_taste_analysis');
    setAiComment(savedAnalysis || '당신의 다음 최애 뮤지컬을 찾기 위해 분석 중이에요.');
  }, []);

  return (
    <aside id="sidebar" className="w-80 h-screen bg-theatre-onyx border-l border-white/5 p-6 flex flex-col gap-8 sticky top-0 z-50">
      <div className="mt-auto">
        <div className="bg-gradient-to-br from-theatre-gold to-[#FFD700] p-6 rounded-2xl shadow-2xl relative overflow-hidden border border-white/10 shadow-theatre-gold/20">
          <div className="absolute -right-4 -top-4 opacity-20 text-theatre-onyx">
            <MessageCircle size={100} />
          </div>
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-3 text-theatre-onyx/80">
              <MessageCircle size={16} />
              <span className="text-[10px] font-serif font-bold uppercase tracking-[0.2em]">AI 취향 코멘트</span>
            </div>
            <p className="text-theatre-onyx text-sm leading-relaxed font-bold italic">
              "{aiComment}"
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}
