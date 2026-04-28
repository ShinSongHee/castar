/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { UserType } from './types';
import CustomCursor from './components/CustomCursor';
import LoadingScreen from './components/LoadingScreen';
import ScreenStart from './screens/ScreenStart';
import ScreenUserType from './screens/ScreenUserType';
import ScreenTasteTest from './screens/ScreenTasteTest';
import ScreenMainExpert from './screens/ScreenMainExpert';
import MusicalDetail from './screens/MusicalDetail';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft } from 'lucide-react';

type ScreenState = 'start' | 'typeSelection' | 'tasteTest' | 'expertMain';

function Home() {
  const [screen, setScreen] = useState<ScreenState>(() => (localStorage.getItem('app_screen') as ScreenState) || 'start');
  const [userType, setUserType] = useState<UserType>(() => (localStorage.getItem('user_type') as UserType) || null);
  const [history, setHistory] = useState<ScreenState[]>(() => {
    const saved = localStorage.getItem('app_history');
    return saved ? JSON.parse(saved) : ['start'];
  });

  const navigateTo = (nextScreen: ScreenState) => {
    const newHistory = [...history, nextScreen];
    setHistory(newHistory);
    setScreen(nextScreen);
    localStorage.setItem('app_screen', nextScreen);
    localStorage.setItem('app_history', JSON.stringify(newHistory));
  };

  const handleBack = () => {
    if (history.length > 1) {
      const newHistory = [...history];
      newHistory.pop();
      const prevScreen = newHistory[newHistory.length - 1];
      setHistory(newHistory);
      setScreen(prevScreen);
      localStorage.setItem('app_screen', prevScreen);
      localStorage.setItem('app_history', JSON.stringify(newHistory));
    } else {
      setScreen('start');
      setHistory(['start']);
      localStorage.removeItem('app_screen');
      localStorage.removeItem('app_history');
    }
  };

  const handleUserTypeSelect = (type: UserType) => {
    setUserType(type);
    localStorage.setItem('user_type', type || '');
    if (type === 'expert') {
      navigateTo('expertMain');
    } else {
      navigateTo('tasteTest');
    }
  };

  return (
    <div className="mx-auto w-full max-w-3xl min-h-screen relative flex flex-col z-10">
      {/* Navigation Header */}
      <div className="p-6 flex items-center justify-between pointer-events-auto">
        {screen !== 'start' && (
          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            onClick={handleBack}
            className="flex items-center gap-2 text-theatre-gold hover:text-white transition-colors group cursor-pointer"
          >
            <ChevronLeft size={24} className="group-hover:-translate-x-1 transition-transform" />
            <span className="font-serif font-medium uppercase tracking-widest text-sm">이전</span>
          </motion.button>
        )}
        <div className="flex-1" />
      </div>

      <div className="flex-1 flex flex-col justify-center px-4 pb-12">
        <AnimatePresence mode="wait">
          {screen === 'start' && (
            <motion.div key="start" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
              <ScreenStart onNext={() => navigateTo('typeSelection')} />
            </motion.div>
          )}
          {screen === 'typeSelection' && (
            <motion.div key="type" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
              <ScreenUserType onSelect={handleUserTypeSelect} />
            </motion.div>
          )}
          {screen === 'tasteTest' && (
            <motion.div key="taste" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
              <ScreenTasteTest userType={userType} onFinish={() => navigateTo('expertMain')} />
            </motion.div>
          )}
          {screen === 'expertMain' && (
            <motion.div key="main" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
              <ScreenMainExpert />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(false);
  }, []);

  return (
    <BrowserRouter>
      <div id="app-container" className="flex min-h-screen bg-theatre-onyx font-sans text-gray-100 selection:bg-theatre-gold/30">
        <AnimatePresence>
          {isLoading && (
            <motion.div
              key="loader"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
              className="fixed inset-0 z-[100]"
            >
              <LoadingScreen />
            </motion.div>
          )}
        </AnimatePresence>
        <CustomCursor />
        
        {/* Background Gradients */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
          <div className="absolute inset-0 bg-gradient-to-t from-theatre-onyx via-transparent to-theatre-onyx/50" />
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-theatre-red/5 blur-[120px] rounded-full" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-theatre-gold/5 blur-[120px] rounded-full" />
        </div>
        
        {/* Main Content Area */}
        <div className="flex-1 overflow-y-auto max-w-full">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/musical/:id" element={<MusicalDetail />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}
