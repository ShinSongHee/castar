import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ArrowLeftRight, Calendar } from 'lucide-react';
import RecommendationTab from '../components/tabs/RecommendationTab';
import ComparisonTab from '../components/tabs/ComparisonTab';
import HistoryTab from '../components/tabs/HistoryTab';

type Tab = 'recommend' | 'compare' | 'history';

export default function ScreenMainExpert() {
  const [activeTab, setActiveTab] = useState<Tab>('recommend');

  const tabs: { id: Tab; label: string; icon: any }[] = [
    { id: 'recommend', label: '추천 공연', icon: Sparkles },
    { id: 'compare', label: '캐스팅 비교', icon: ArrowLeftRight },
    { id: 'history', label: '나의 기록', icon: Calendar },
  ];

  return (
    <div id="screen-main-expert" className="min-h-screen flex flex-col relative">
      <header className="p-6 pt-10 sticky top-0 bg-theatre-onyx/80 backdrop-blur-md z-40 border-b border-white/5">
        <h2 className="text-3xl font-serif font-bold text-white tracking-tight">큐레이션 캐스팅</h2>
        <p className="text-xs font-sans text-theatre-gold uppercase tracking-[0.3em] mt-1 opacity-70">당신만을 위한 특별한 추천</p>
      </header>

      <main className="flex-1 p-6 pb-32">
        <AnimatePresence mode="wait">
          {activeTab === 'recommend' && (
            <motion.div key="recommend" initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.98 }}>
              <RecommendationTab />
            </motion.div>
          )}
          {activeTab === 'compare' && (
            <motion.div key="compare" initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.98 }}>
              <ComparisonTab />
            </motion.div>
          )}
          {activeTab === 'history' && (
            <motion.div key="history" initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.98 }}>
              <HistoryTab />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-sm theatre-card gold-border flex justify-around p-2 z-50 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-col items-center gap-1.5 px-4 py-2 rounded-xl transition-all relative cursor-pointer ${isActive ? 'text-white' : 'text-gray-500 hover:text-gray-300'}`}
            >
              {isActive && (
                <motion.div 
                  layoutId="active-tab-bg"
                  className="absolute inset-0 bg-theatre-red/20 rounded-xl border border-theatre-red/30 z-0"
                />
              )}
              <Icon size={20} className="relative z-10" />
              <span className="text-[10px] font-serif uppercase tracking-widest relative z-10">{tab.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
