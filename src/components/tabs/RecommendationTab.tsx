/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Loader2, Theater, Search, X, Laugh, Syringe, Shirt, Box, RefreshCw, TrendingUp, Sparkles, Bookmark, Check, ChevronDown, ChevronUp } from 'lucide-react';
import LoadingScreen from '../LoadingScreen';
import { getAIRecommendations, getTasteAnalysis } from '../../services/geminiService';
import { AIRecommendation, MusicalWork } from '../../types';
import { WORKS } from '../../constants';

export default function RecommendationTab() {
  const navigate = useNavigate();
  const [recommendations, setRecommendations] = useState<AIRecommendation[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<MusicalWork[]>([]);
  const [aiAnalysis, setAiAnalysis] = useState<string | null>(null);
  const [isRefreshingAnalysis, setIsRefreshingAnalysis] = useState(false);
  const [isAnalysisExpanded, setIsAnalysisExpanded] = useState(true);
  const [savedRecomds, setSavedRecomds] = useState<string[]>(() => {
    const saved = localStorage.getItem('user_saved_recommendations');
    return saved ? JSON.parse(saved) : [];
  });

  const handleSaveRecommendation = (e: React.MouseEvent, rec: AIRecommendation) => {
    e.stopPropagation();
    const id = `${rec.workTitle}-${rec.actor}`;
    let newSaved;
    if (savedRecomds.includes(id)) {
      newSaved = savedRecomds.filter(s => s !== id);
    } else {
      newSaved = [...savedRecomds, id];
    }
    setSavedRecomds(newSaved);
    localStorage.setItem('user_saved_recommendations', JSON.stringify(newSaved));
  };

  const getWorkIcon = (work: string, role: string) => {
    const lowerWork = work.toLowerCase();
    const lowerRole = role.toLowerCase();
    
    if (lowerWork.includes('웃는 남자') || lowerRole.includes('그윈플렌')) {
      return <Laugh size={24} className="text-theatre-gold" />;
    }
    if (lowerWork.includes('레베카')) {
      return <Shirt size={24} className="text-theatre-gold" />;
    }
    if (lowerWork.includes('오페라의 유령') || lowerRole.includes('팬텀')) {
      return <Theater size={24} className="text-theatre-gold" />;
    }
    if (lowerWork.includes('지킬앤하이드') || lowerRole.includes('하이드')) {
      return <Syringe size={24} className="text-theatre-gold" />;
    }
    return <Box size={24} className="text-theatre-gold" />;
  };

  const handleMusicalClick = (workTitle: string) => {
    const work = WORKS.find(w => w.title === workTitle);
    if (work) {
      navigate(`/musical/${work.id}`);
    }
  };

  const getHistoryString = () => {
    const saved = localStorage.getItem('user_history_records');
    if (!saved) return '없음';
    try {
      const records = JSON.parse(saved);
      return records.map((r: any) => `${r.workTitle}(${r.casting})`).join(', ');
    } catch {
      return '없음';
    }
  };

  const refreshAiAnalysis = async () => {
    const savedAnswers = localStorage.getItem('user_taste_answers');
    if (!savedAnswers) return;

    setIsRefreshingAnalysis(true);
    try {
      const answers = JSON.parse(savedAnswers);
      const newAnalysis = await getTasteAnalysis(answers);
      setAiAnalysis(newAnalysis);
      localStorage.setItem('user_taste_analysis', newAnalysis);
    } catch (err) {
      console.error(err);
    } finally {
      setIsRefreshingAnalysis(false);
    }
  };

  useEffect(() => {
    const load = async () => {
      // Load saved analysis if exists
      const savedAnalysis = localStorage.getItem('user_taste_analysis');
      if (savedAnalysis) {
        setAiAnalysis(savedAnalysis);
      }

      const userType = localStorage.getItem('user_type') || 'expert';
      const history = getHistoryString();
      const data = await getAIRecommendations(userType, history);
      setRecommendations(data);
      setIsLoading(false);
    };
    load();
  }, []);

  useEffect(() => {
    if (searchQuery.trim() === '') {
      setSearchResults([]);
      return;
    }
    const filtered = WORKS.filter(work => 
      work.title.toLowerCase().includes(searchQuery.toLowerCase())
    );
    setSearchResults(filtered);
  }, [searchQuery]);

  return (
    <div className="space-y-10 pb-10">
      {/* Guidance Tip Block */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-theatre-onyx/40 border border-slate-800 rounded-3xl p-6 flex items-center gap-4 shadow-inner"
      >
        <div className="w-12 h-12 bg-theatre-gold/10 rounded-2xl flex items-center justify-center flex-shrink-0 animate-pulse">
          <Sparkles className="text-theatre-gold" size={24} />
        </div>
        <p className="text-sm font-medium text-slate-300 leading-relaxed italic">
          "취향 데이터는 <span className="text-theatre-gold font-bold">'나의 기록'</span>에 관극 후기를 업데이트 하며 쌓아갈 수 있어요!"
        </p>
      </motion.div>

      {/* AI Taste Summary Comment */}
      {aiAnalysis && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="group bg-theatre-gold/5 border border-theatre-gold/20 rounded-[2rem] p-6 relative overflow-hidden transition-all shadow-lg shadow-theatre-gold/5"
        >
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-theatre-gold/10 blur-3xl rounded-full" />
          <div className="relative z-10 flex flex-col gap-4">
            <div 
              className="flex justify-between items-center cursor-pointer"
              onClick={() => setIsAnalysisExpanded(!isAnalysisExpanded)}
            >
              <div className="flex items-center gap-2 text-theatre-gold">
                <Sparkles size={18} className={isRefreshingAnalysis ? 'animate-pulse' : ''} />
                <span className="text-xs font-bold uppercase tracking-[0.2em]">AI 취향 코멘트</span>
              </div>
              <div className="flex items-center gap-3">
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    refreshAiAnalysis();
                  }}
                  className="text-theatre-gold/40 hover:text-theatre-gold transition-colors"
                >
                  <RefreshCw size={16} className={isRefreshingAnalysis ? 'animate-spin' : ''} />
                </button>
                <div className="text-theatre-gold/40">
                  {isAnalysisExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </div>
              </div>
            </div>

            <AnimatePresence>
              {isAnalysisExpanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                  className="overflow-hidden"
                >
                  <div className="pt-2 space-y-4">
                    <motion.p
                      key={aiAnalysis}
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-xl font-serif font-medium text-white italic leading-relaxed"
                    >
                      "{aiAnalysis}"
                    </motion.p>
                    <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">새로고침 아이콘을 눌러 다른 분석 듣기</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      )}

      {/* Search Bar */}
      <div className="relative group">
        <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none">
          <Search className="text-slate-400 group-focus-within:text-theatre-gold transition-colors" size={20} />
        </div>
        <input 
          type="text"
          placeholder="뮤지컬 이름을 검색해보세요"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-slate-50 border border-slate-100 p-5 pl-14 rounded-3xl font-medium text-slate-800 focus:ring-2 focus:ring-theatre-gold outline-none transition-all shadow-sm"
        />
        {searchQuery && (
          <button 
            onClick={() => setSearchQuery('')}
            className="absolute inset-y-0 right-5 flex items-center text-slate-400 hover:text-slate-600"
          >
            <X size={18} />
          </button>
        )}
      </div>

      {/* Real-time Ranking Section */}
      {!searchQuery && (
        <div className="space-y-6">
          <div className="flex items-center justify-between px-1">
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
              <TrendingUp size={16} className="text-theatre-red" />
              실시간 예매 랭킹
            </h3>
            <span className="text-[10px] text-slate-400">2026.04.27 16:00 기준</span>
          </div>
          <div className="grid grid-cols-1 gap-3">
            {WORKS.slice(0, 5).map((work, idx) => (
              <motion.div
                key={work.id}
                whileHover={{ x: 5 }}
                onClick={() => navigate(`/musical/${work.id}`)}
                className="bg-white border border-slate-50 p-4 rounded-2xl flex items-center gap-4 hover:shadow-md hover:border-theatre-gold/20 transition-all cursor-pointer group shadow-sm"
              >
                <div className="text-2xl font-black text-slate-200 group-hover:text-theatre-gold transition-colors italic w-8 text-center flex-shrink-0">
                  {idx + 1}
                </div>
                <img src={work.imageUrl} alt={work.title} className="w-12 h-12 rounded-lg object-cover flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <h4 className="font-bold text-slate-800 text-sm truncate">{work.title}</h4>
                  <p className="text-[11px] text-slate-400 truncate">{work.location}</p>
                </div>
                <div className="flex flex-row items-center gap-3 flex-shrink-0">
                  <div className="hidden sm:block text-[10px] text-slate-400 font-medium whitespace-nowrap">
                    {work.period?.split(' ~ ')[0]}
                  </div>
                  <div 
                    onClick={(e) => {
                      e.stopPropagation();
                      if (work.bookingLink) window.open(work.bookingLink, "_blank");
                    }}
                    className="whitespace-nowrap text-[11px] bg-theatre-gold text-theatre-onyx font-bold px-5 py-2 rounded-full hover:brightness-110 active:scale-95 transition-all shadow-sm"
                  >
                    예매하기
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Search Results */}
      {searchQuery && (
        <div className="space-y-4">
          <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest ml-1">검색 결과</h3>
          {searchResults.length > 0 ? (
            <div className="grid grid-cols-1 gap-4">
              {searchResults.map(work => (
                <motion.div 
                  key={work.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  onClick={() => navigate(`/musical/${work.id}`)}
                  className="bg-white border border-slate-100 p-4 rounded-2xl flex items-center gap-4 shadow-sm hover:border-theatre-gold/30 hover:shadow-md transition-all cursor-pointer"
                >
                  <img src={work.imageUrl} alt={work.title} className="w-16 h-16 rounded-xl object-cover" />
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-bold text-slate-800 text-lg">{work.title}</h4>
                        <p className="text-xs text-slate-500 mb-2">{work.description}</p>
                      </div>
                      <div 
                        onClick={(e) => {
                          e.stopPropagation();
                          if (work.bookingLink) window.open(work.bookingLink, "_blank");
                        }}
                        className="whitespace-nowrap text-[11px] bg-theatre-gold text-theatre-onyx font-bold px-4 py-2 rounded-full hover:brightness-110 active:scale-95 transition-all shadow-md flex-shrink-0"
                      >
                        예매하기
                      </div>
                    </div>
                    
                    {(work.period || work.location) && (
                      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-[11px] text-slate-500 border-t border-slate-50 pt-3">
                        {work.period && (
                          <div className="flex items-center gap-1">
                            <span className="font-bold text-slate-400">공연기간</span>
                            <span>{work.period}</span>
                          </div>
                        )}
                        {work.location && (
                          <div className="flex items-center gap-1">
                            <span className="font-bold text-slate-400">공연장소</span>
                            <span>{work.location}</span>
                          </div>
                        )}
                      </div>
                    )}

                    {work.casting && (
                      <div className="mt-2 flex items-center gap-2">
                        <span className="text-[11px] font-bold text-slate-400">주요캐스팅</span>
                        <div className="flex gap-1">
                          {work.casting.map((actor, idx) => (
                            <span key={idx} className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded-md">
                              {actor}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <p className="text-center py-10 text-slate-400 italic">검색 결과가 없습니다.</p>
          )}
        </div>
      )}

      {/* AI Recommendations */}
      <div className="space-y-6">
        <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest ml-1">AI 맞춤 추천</h3>
        <div className="grid grid-cols-1 gap-6">
          {isLoading ? (
            <div className="py-12 flex flex-col items-center justify-center gap-4 text-slate-400">
              <Loader2 className="animate-spin text-theatre-gold" size={32} />
              <p className="text-sm font-serif italic">당신을 위한 무대를 준비하고 있어요...</p>
            </div>
          ) : (
            recommendations.map((rec, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                onClick={() => handleMusicalClick(rec.workTitle)}
                className="group relative bg-white border border-slate-100 rounded-3xl p-6 shadow-sm hover:shadow-xl hover:border-theatre-gold/30 transition-all overflow-hidden cursor-pointer"
              >
                <div className="absolute right-0 top-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                   <Theater size={100} />
                </div>
                
                <div className="relative z-10 flex flex-col gap-4">
                   <div className="flex justify-between items-start">
                      <div className="space-y-1">
                    <span className="text-[10px] font-bold text-theatre-gold bg-theatre-gold/10 px-2 py-0.5 rounded-full uppercase tracking-widest">
                      Your Perfect Match
                    </span>
                    <h3 className="text-xl font-bold text-slate-800">{rec.workTitle}</h3>
                  </div>
                  <button 
                    onClick={(e) => handleSaveRecommendation(e, rec)}
                    className={`p-3 rounded-full transition-all border cursor-pointer ${
                      savedRecomds.includes(`${rec.workTitle}-${rec.actor}`)
                      ? 'bg-theatre-gold text-theatre-onyx border-theatre-gold' 
                      : 'bg-white text-slate-300 border-slate-100 hover:border-theatre-gold hover:text-theatre-gold'
                    }`}
                  >
                    {savedRecomds.includes(`${rec.workTitle}-${rec.actor}`) ? <Check size={18} /> : <Bookmark size={18} />}
                  </button>
               </div>
  
                   <div className="flex items-center gap-4 bg-slate-50 p-4 rounded-2xl">
                      <div className="w-12 h-12 bg-theatre-gold/10 rounded-full flex items-center justify-center">
                        {getWorkIcon(rec.workTitle, rec.role)}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-slate-500">{rec.role}</p>
                        <p className="text-lg font-bold text-slate-800">{rec.actor}</p>
                      </div>
                   </div>
  
                   <div className="mt-2">
                     <p className="text-sm text-slate-600 leading-relaxed bg-white border border-slate-50 p-4 rounded-2xl italic">
                       "{rec.reason}"
                     </p>
                   </div>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
