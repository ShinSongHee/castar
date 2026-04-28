/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar as CalendarIcon, Plus, Star, X, Trash2 } from 'lucide-react';
import { HistoryRecord, AIComparison } from '../../types';
import { Bookmark, MessageCircle } from 'lucide-react';

export default function HistoryTab() {
  const [records, setRecords] = useState<HistoryRecord[]>(() => {
    const saved = localStorage.getItem('user_history_records');
    if (saved) return JSON.parse(saved);
    return [
      { id: '1', date: '2024-03-20', workTitle: '레미제라블', casting: '홍광호, 카이, 김지우', satisfaction: 95, comment: '홍광호 배우님의 브링 힘 홈은 정말 전설이었습니다...' },
      { id: '2', date: '2024-04-15', workTitle: '위키드', casting: '옥주현, 정선아', satisfaction: 100, comment: '드디어 본 페어! 전율이 돋는 1막 피날레였어요.' },
    ];
  });

  const [savedComparisons, setSavedComparisons] = useState<AIComparison[]>(() => {
    const saved = localStorage.getItem('user_saved_comparisons');
    return saved ? JSON.parse(saved) : [];
  });

  const [savedRecomds, setSavedRecomds] = useState<string[]>(() => {
    const saved = localStorage.getItem('user_saved_recommendations');
    return saved ? JSON.parse(saved) : [];
  });

  const [showAdd, setShowAdd] = useState(false);
  const [newRecord, setNewRecord] = useState({ workTitle: '', casting: '', satisfaction: 50, comment: '' });

  const clearAllHistory = () => {
    if (window.confirm('모든 기록과 취향 분석 데이터를 초기화하고 처음으로 돌아가시겠습니까?')) {
      localStorage.clear();
      window.location.href = '/';
    }
  };

  // Save to localStorage whenever records change
  useEffect(() => {
    localStorage.setItem('user_history_records', JSON.stringify(records));
  }, [records]);

  // Simple Calendar Logic
  const today = new Date();
  const currentMonth = today.toLocaleString('ko-KR', { month: 'long', year: 'numeric' });
  const daysInMonth = new Array(30).fill(0).map((_, i) => i + 1); // Mock 30 days for demo

  const addRecord = () => {
    if (!newRecord.workTitle) return;
    const record: HistoryRecord = {
      id: Date.now().toString(),
      date: new Date().toISOString().split('T')[0],
      ...newRecord
    };
    setRecords([record, ...records]);
    setShowAdd(false);
    setNewRecord({ workTitle: '', casting: '', satisfaction: 50, comment: '' });
  };

  return (
    <div className="space-y-8 pb-20">
      <div className="space-y-4">
        <h3 className="text-xl font-bold text-theatre-gold flex items-center gap-2">
          <CalendarIcon size={20} className="text-theatre-gold" />
          관람 캘린더
        </h3>
        
        <div className="bg-slate-50 p-6 rounded-[2.5rem] border border-slate-100 divide-y divide-slate-200/50">
          <div className="pb-4 flex justify-between items-center">
            <span className="font-bold text-theatre-gold">{currentMonth}</span>
            <div className="flex gap-2">
              <div className="w-8 h-8 rounded-full bg-white border border-slate-100 flex items-center justify-center text-slate-400 cursor-pointer">‹</div>
              <div className="w-8 h-8 rounded-full bg-white border border-slate-100 flex items-center justify-center text-slate-400 cursor-pointer">›</div>
            </div>
          </div>
          <div className="pt-4">
            <div className="grid grid-cols-7 gap-1 mb-2">
               {['일', '월', '화', '수', '목', '금', '토'].map(d => (
                 <span key={d} className="text-[10px] font-bold text-slate-400 text-center uppercase">{d}</span>
               ))}
            </div>
            <div className="grid grid-cols-7 gap-2">
               {daysInMonth.map(day => {
                 const hasRecord = records.some(r => parseInt(r.date.split('-')[2]) === day);
                 return (
                   <div 
                    key={day} 
                    className={`aspect-square flex flex-col items-center justify-center rounded-xl text-sm font-bold transition-all cursor-pointer relative
                      ${day === today.getDate() ? 'border-2 border-theatre-gold text-theatre-gold shadow-lg shadow-theatre-gold/10' : 'bg-white text-slate-600 hover:bg-theatre-gold/10'}
                    `}
                   >
                     {day}
                     {hasRecord && (
                       <div className={`absolute bottom-1 w-1 h-1 rounded-full ${day === today.getDate() ? 'bg-theatre-onyx' : 'bg-theatre-gold'}`} />
                     )}
                   </div>
                 );
               })}
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <h3 className="text-xl font-bold text-theatre-gold">관람 기록</h3>
          {(records.length > 0 || savedRecomds.length > 0 || savedComparisons.length > 0 || localStorage.getItem('user_taste_analysis')) && (
            <button 
              onClick={clearAllHistory}
              className="p-2 text-slate-400 hover:text-red-500 transition-colors"
              title="전체 초기화"
            >
              <Trash2 size={16} />
            </button>
          )}
        </div>
        <button 
          onClick={() => setShowAdd(true)}
          className="p-3 bg-theatre-gold text-theatre-onyx rounded-full shadow-lg shadow-theatre-gold/30 hover:scale-110 active:scale-95 transition-all"
        >
          <Plus size={20} />
        </button>
      </div>

      <div className="space-y-4">
        {records.map((record) => (
          <motion.div 
            key={record.id}
            layout
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white border border-slate-100 p-5 rounded-3xl shadow-sm space-y-3"
          >
            <div className="flex justify-between items-start">
              <div>
                <p className="text-xs font-bold text-slate-400 mb-1">{record.date}</p>
                <h4 className="text-lg font-bold text-slate-800">{record.workTitle}</h4>
              </div>
              <div className="flex items-center gap-1 bg-theatre-gold/10 px-2 py-1 rounded-lg">
                <Star size={14} className="fill-theatre-gold text-theatre-gold" />
                <span className="text-xs font-bold text-theatre-gold">{record.satisfaction}</span>
              </div>
            </div>
            <p className="text-sm text-slate-500 font-medium">{record.casting}</p>
            <p className="text-sm text-slate-600 italic bg-gray-50 p-3 rounded-xl border border-gray-100">
              "{record.comment}"
            </p>
          </motion.div>
        ))}
      </div>

      {(savedRecomds.length > 0 || savedComparisons.length > 0) && (
        <div className="space-y-6 pt-10 border-t border-slate-100">
          <h3 className="text-xl font-bold text-theatre-gold flex items-center gap-2">
            <Bookmark size={20} className="text-theatre-gold" />
            나의 보관함
          </h3>

          <div className="space-y-4">
            {savedRecomds.map((recId, idx) => {
              const [title, actor] = recId.split('-');
              return (
                <motion.div 
                  key={`rec-${idx}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex justify-between items-center"
                >
                  <div>
                    <h4 className="text-sm font-bold text-slate-800">{title}</h4>
                    <p className="text-xs text-slate-500">{actor} 배우님 추천</p>
                  </div>
                  <Bookmark size={14} className="text-theatre-gold fill-theatre-gold" />
                </motion.div>
              );
            })}

            {savedComparisons.map((comp, idx) => (
              <motion.div 
                key={`comp-${idx}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-2"
              >
                <div className="flex items-center gap-2">
                   <span className="text-xs font-bold text-slate-700">{comp.actorA}</span>
                   <span className="text-[10px] text-slate-400 italic">VS</span>
                   <span className="text-xs font-bold text-slate-700">{comp.actorB}</span>
                </div>
                <p className="text-[11px] text-slate-500 line-clamp-1 italic">"{comp.recommendation}"</p>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      <AnimatePresence>
        {showAdd && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100] flex items-end justify-center p-0 lg:p-10">
            <motion.div 
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              className="bg-white w-full max-w-xl rounded-t-[3rem] lg:rounded-[3rem] p-8 space-y-6 shadow-2xl relative"
            >
              <button 
                onClick={() => setShowAdd(false)}
                className="absolute right-8 top-8 text-slate-400 hover:text-slate-600"
              >
                <X size={24} />
              </button>

              <h2 className="text-2xl font-bold text-slate-800 pt-4">관람 기록 남기기</h2>
              
              <div className="space-y-5">
                <div className="space-y-1">
                   <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">작품명</label>
                   <input 
                    type="text" 
                    placeholder="예: 레미제라블"
                    value={newRecord.workTitle}
                    onChange={e => setNewRecord({...newRecord, workTitle: e.target.value})}
                    className="w-full bg-slate-50 border-none p-4 rounded-2xl focus:ring-2 focus:ring-theatre-gold outline-none font-medium text-slate-800"
                   />
                </div>
                <div className="space-y-1">
                   <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">캐스팅</label>
                   <input 
                    type="text" 
                    placeholder="예: 배우 성함들..."
                    value={newRecord.casting}
                    onChange={e => setNewRecord({...newRecord, casting: e.target.value})}
                    className="w-full bg-slate-50 border-none p-4 rounded-2xl focus:ring-2 focus:ring-theatre-gold outline-none font-medium text-slate-800"
                   />
                </div>
                <div className="space-y-1">
                   <div className="flex justify-between items-center px-1">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">만족도</label>
                    <span className="text-sm font-bold text-theatre-gold">{newRecord.satisfaction}점</span>
                   </div>
                   <input 
                    type="range" 
                    min="0" max="100" 
                    value={newRecord.satisfaction}
                    onChange={e => setNewRecord({...newRecord, satisfaction: parseInt(e.target.value)})}
                    className="w-full accent-theatre-gold h-2 bg-slate-100 rounded-full appearance-none cursor-pointer"
                   />
                </div>
                <div className="space-y-1">
                   <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">한줄 평</label>
                   <textarea 
                    placeholder="당신의 감상을 들려주세요"
                    value={newRecord.comment}
                    onChange={e => setNewRecord({...newRecord, comment: e.target.value})}
                    rows={3}
                    className="w-full bg-slate-50 border-none p-4 rounded-2xl focus:ring-2 focus:ring-theatre-gold outline-none font-medium resize-none text-sm text-slate-800"
                   />
                </div>

                <button 
                  onClick={addRecord}
                  className="w-full py-5 bg-theatre-gold text-theatre-onyx rounded-[2rem] font-bold text-lg shadow-xl shadow-theatre-gold/20 mt-4 active:scale-95 transition-all"
                >
                  기록 저장하기
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
