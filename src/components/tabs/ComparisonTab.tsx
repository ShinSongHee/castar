/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Loader2, Search, X, ChevronDown, Users, Bookmark, Check } from 'lucide-react';
import { getCastingComparison } from '../../services/geminiService';
import { AIComparison } from '../../types';

export default function ComparisonTab() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRole, setSelectedRole] = useState('');
  const [actorA, setActorA] = useState('');
  const [actorB, setActorB] = useState('');
  const [comparison, setComparison] = useState<AIComparison | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [savedComparisons, setSavedComparisons] = useState<AIComparison[]>(() => {
    const saved = localStorage.getItem('user_saved_comparisons');
    return saved ? JSON.parse(saved) : [];
  });

  const handleSaveComparison = () => {
    if (!comparison) return;
    const isAlreadySaved = savedComparisons.some(c => 
      c.actorA === comparison.actorA && c.actorB === comparison.actorB && c.styleDifference === comparison.styleDifference
    );
    
    let newSaved;
    if (isAlreadySaved) {
      newSaved = savedComparisons.filter(c => 
        !(c.actorA === comparison.actorA && c.actorB === comparison.actorB && c.styleDifference === comparison.styleDifference)
      );
    } else {
      newSaved = [comparison, ...savedComparisons];
    }
    
    setSavedComparisons(newSaved);
    localStorage.setItem('user_saved_comparisons', JSON.stringify(newSaved));
  };

  const ROLE_DATA: Record<string, string[]> = {
    '장발장 (레미제라블)': ['홍광호', '양준모', '민우혁', '최재림'],
    '자베르 (레미제라블)': ['김우형', '카이', '박은태'],
    '엘파바 (위키드)': ['옥주현', '박혜나', '손승연'],
    '글린다 (위키드)': ['정선아', '김소현', '나하나'],
    '에릭 (팬텀)': ['박효신', '전동석', '규현', '카이'],
    '지킬/하이드 (지킬앤하이드)': ['조승우', '홍광호', '박은태', '전동석'],
    '야가미 라이토 (데스노트)': ['고은성', '홍광호', '김준수'],
    '엘 (데스노트)': ['김준수', '윤소호', '김성철'],
    '댄버스 부인 (레베카)': ['신영숙', '옥주현', '김선영', '장은아'],
    '나(I) (레베카)': ['임혜영', '이지혜', '민경아'],
    '빅터 프랑켄슈타인 (프랑켄슈타인)': ['전동석', '민우혁', '규현'],
    '앙리 뒤프레/괴물 (프랑켄슈타인)': ['박은태', '카이', '최재림'],
    '그윈플렌 (웃는 남자)': ['박강현', '박효신', '수호'],
    '데아 (웃는 남자)': ['이수빈', '강혜인'],
    '오르페우스 (하데스타운)': ['조형균', '박강현', '시우민'],
    '헤르메스 (하데스타운)': ['최재림', '강홍석']
  };

  const roles = Object.keys(ROLE_DATA);

  const filteredRoles = searchQuery 
    ? roles.filter(r => r.toLowerCase().includes(searchQuery.toLowerCase()))
    : roles;

  const currentActors = ROLE_DATA[selectedRole] || [];

  useEffect(() => {
    // Role selection resets comparison and sets default actors
    if (selectedRole) {
      setComparison(null);
      setActorA(ROLE_DATA[selectedRole]?.[0] || '');
      setActorB(ROLE_DATA[selectedRole]?.[1] || '');
    }
  }, [selectedRole]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleCompare = async () => {
    const finalRole = searchQuery || selectedRole;
    if (!finalRole) return;
    setIsLoading(true);
    try {
      const result = await getCastingComparison(finalRole, [actorA, actorB]);
      setComparison(result);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="space-y-6">
        {/* Role Search & Selection */}
        <div className="space-y-2" ref={dropdownRef}>
          <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">역할 검색 및 선택</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none">
              <Search className="text-slate-400" size={18} />
            </div>
            <input 
              type="text"
              placeholder="역할 또는 작품 검색..."
              value={searchQuery}
              onFocus={() => setShowDropdown(true)}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setShowDropdown(true);
              }}
              className="w-full bg-slate-50 border border-slate-100 p-5 pl-14 rounded-3xl font-bold text-slate-800 focus:ring-2 focus:ring-theatre-gold outline-none transition-all"
            />
            
            <AnimatePresence>
              {showDropdown && (
                <motion.div 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute z-50 left-0 right-0 mt-2 bg-white border border-slate-100 rounded-3xl shadow-xl max-h-60 overflow-y-auto overflow-x-hidden"
                >
                  {filteredRoles.length > 0 ? (
                    filteredRoles.map(r => (
                      <button
                        key={r}
                        onClick={() => {
                          setSelectedRole(r);
                          setSearchQuery(r);
                          setShowDropdown(false);
                          setComparison(null);
                        }}
                        className={`w-full text-left px-6 py-4 hover:bg-theatre-gold/10 transition-colors font-medium text-slate-700 border-b border-slate-50 last:border-0 ${selectedRole === r ? 'text-theatre-gold bg-theatre-gold/5' : ''}`}
                      >
                        {r}
                      </button>
                    ))
                  ) : (
                    <div className="px-6 py-8 text-center text-slate-400">
                      <p className="text-sm italic">"{searchQuery}"에 맞는 역할이 목록에 없습니다.</p>
                      <button 
                         onClick={() => {
                           setSelectedRole(searchQuery);
                           setShowDropdown(false);
                           setComparison(null);
                         }}
                         className="mt-2 text-theatre-gold text-xs font-bold underline"
                      >
                        이대로 검색하기
                      </button>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Actor Selections */}
        {(selectedRole || searchQuery) && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">배우 1</label>
              <div className="relative">
                {currentActors.length > 0 ? (
                  <select 
                    value={actorA}
                    onChange={(e) => setActorA(e.target.value)}
                    className="w-full appearance-none bg-slate-50 border border-slate-100 p-4 rounded-2xl font-bold text-slate-800 focus:ring-2 focus:ring-theatre-gold outline-none text-sm pr-10"
                  >
                    {currentActors.map(actor => (
                      <option key={actor} value={actor}>{actor}</option>
                    ))}
                  </select>
                ) : (
                  <input 
                    type="text"
                    placeholder="배우 이름 입력..."
                    value={actorA}
                    onChange={(e) => setActorA(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-100 p-4 rounded-2xl font-bold text-slate-800 focus:ring-2 focus:ring-theatre-gold outline-none text-sm"
                  />
                )}
                {currentActors.length > 0 && <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={16} />}
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">배우 2</label>
              <div className="relative">
                {currentActors.length > 0 ? (
                  <select 
                    value={actorB}
                    onChange={(e) => setActorB(e.target.value)}
                    className="w-full appearance-none bg-slate-50 border border-slate-100 p-4 rounded-2xl font-bold text-slate-800 focus:ring-2 focus:ring-theatre-gold outline-none text-sm pr-10"
                  >
                    {currentActors.map(actor => (
                      <option key={actor} value={actor}>{actor}</option>
                    ))}
                  </select>
                ) : (
                  <input 
                    type="text"
                    placeholder="배우 이름 입력..."
                    value={actorB}
                    onChange={(e) => setActorB(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-100 p-4 rounded-2xl font-bold text-slate-800 focus:ring-2 focus:ring-theatre-gold outline-none text-sm"
                  />
                )}
                {currentActors.length > 0 && <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={16} />}
              </div>
            </div>
          </div>
        )}

        <button 
          onClick={handleCompare}
          disabled={isLoading || (!searchQuery && !selectedRole) || !actorA || !actorB}
          className="w-full py-5 bg-theatre-gold text-theatre-onyx rounded-[2rem] font-bold hover:bg-theatre-gold-hover transition-all shadow-lg shadow-theatre-gold/20 flex items-center justify-center gap-3 active:scale-95"
        >
          {isLoading ? <Loader2 className="animate-spin" /> : <Users size={20} />}
          AI 캐스팅 스타일 비교하기
        </button>
      </div>

      {comparison && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-gradient-to-br from-slate-900 to-theatre-onyx p-8 rounded-[2rem] text-white shadow-2xl space-y-8"
        >
          <div className="flex items-center justify-between">
            <div className="text-center flex-1">
              <div className="w-16 h-16 bg-white/10 rounded-full mx-auto mb-2 flex items-center justify-center text-2xl">👤</div>
              <p className="font-bold">{comparison.actorA}</p>
            </div>
            <div className="px-4 flex flex-col items-center gap-2">
              <div className="text-theatre-gold font-black italic">VS</div>
              <button 
                onClick={handleSaveComparison}
                className={`p-2 rounded-full transition-all border cursor-pointer ${
                  savedComparisons.some(c => c.actorA === comparison.actorA && c.actorB === comparison.actorB)
                  ? 'bg-theatre-gold text-theatre-onyx border-theatre-gold' 
                  : 'bg-white/10 text-white border-white/20 hover:border-theatre-gold hover:text-theatre-gold'
                }`}
              >
                {savedComparisons.some(c => c.actorA === comparison.actorA && c.actorB === comparison.actorB) ? <Check size={16} /> : <Bookmark size={16} />}
              </button>
            </div>
            <div className="text-center flex-1">
              <div className="w-16 h-16 bg-white/10 rounded-full mx-auto mb-2 flex items-center justify-center text-2xl">👤</div>
              <p className="font-bold">{comparison.actorB}</p>
            </div>
          </div>

          <div className="space-y-6">
            <div className="space-y-2">
              <h4 className="text-theatre-gold text-xs font-bold uppercase tracking-widest">스타일 차이</h4>
              <p className="text-slate-300 leading-relaxed bg-white/5 p-4 rounded-xl border border-white/10">
                {comparison.styleDifference}
              </p>
            </div>
            <div className="space-y-2">
              <h4 className="text-theatre-gold text-xs font-bold uppercase tracking-widest">AI 추천 가이드</h4>
              <p className="text-slate-200 font-medium italic">
                "{comparison.recommendation}"
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
