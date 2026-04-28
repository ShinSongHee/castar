/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Theater, Music, Ticket, Clapperboard, ScrollText } from 'lucide-react';

const messages = [
  "취향 알아보는 중...",
  "눈물 흘릴 캐스팅 찾는 중...",
  "뮤덕들 리뷰 찾아보는 중...",
  "당신 취향을 꿰뚫는 중..."
];

const icons = [
  { Icon: Theater, size: 40 },
  { Icon: Music, size: 32 },
  { Icon: Ticket, size: 36 },
  { Icon: Clapperboard, size: 28 },
  { Icon: ScrollText, size: 34 },
];

export default function LoadingScreen() {
  const [msgIndex, setMsgIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setMsgIndex((prev) => (prev + 1) % messages.length);
    }, 1500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="fixed inset-0 z-[100] bg-theatre-onyx flex flex-col items-center justify-center font-sans overflow-hidden">
      {/* Floating Pictograms */}
      <div className="absolute inset-0 pointer-events-none">
        {icons.map(({ Icon, size }, i) => (
          <motion.div
            key={i}
            initial={{ 
              x: `${10 + Math.random() * 80}vw`, 
              y: `${10 + Math.random() * 80}vh`,
              opacity: 0 
            }}
            animate={{ 
              x: [
                `${10 + Math.random() * 80}vw`, 
                `${10 + Math.random() * 80}vw`, 
                `${10 + Math.random() * 80}vw`
              ],
              y: [
                `${10 + Math.random() * 80}vh`, 
                `${10 + Math.random() * 80}vh`, 
                `${10 + Math.random() * 80}vh`
              ],
              rotate: [0, 180, 360],
              opacity: [0, 0.2, 0.2, 0]
            }}
            transition={{
              duration: 10 + Math.random() * 5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.5
            }}
            className="absolute text-theatre-gold/30"
          >
            <Icon size={size} />
          </motion.div>
        ))}
      </div>

      {/* Center Content */}
      <div className="relative z-10 flex flex-col items-center">
        <motion.div
          animate={{ 
            y: [-10, 10],
            rotate: [-5, 5]
          }}
          transition={{ 
            duration: 3, 
            repeat: Infinity, 
            repeatType: "reverse", 
            ease: "easeInOut" 
          }}
          className="mb-12"
        >
          <div className="w-24 h-24 rounded-full border-2 border-theatre-gold/50 flex items-center justify-center shadow-[0_0_50px_rgba(255,215,0,0.15)] bg-theatre-gold/5 backdrop-blur-sm">
            <Theater size={48} className="text-theatre-gold" />
          </div>
        </motion.div>

        {/* Loading Message */}
        <div className="h-12 relative flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={msgIndex}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="text-theatre-gold text-xl font-bold tracking-tight text-center"
              style={{ fontFamily: 'NanumSquareRound, sans-serif' }}
            >
              {messages[msgIndex]}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Decorative Line */}
        <motion.div 
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: 120, opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="mt-6 h-[1px] bg-gradient-to-r from-transparent via-theatre-gold/50 to-transparent"
        />
      </div>

      {/* Progress Scanning Effect */}
      <motion.div
        animate={{ translateY: ["-100vh", "100vh"] }}
        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
        className="absolute inset-x-0 h-px bg-theatre-gold/10 blur-sm pointer-events-none"
      />
    </div>
  );
}
