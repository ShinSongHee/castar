import { useState } from 'react';
import { motion } from 'motion/react';
import { Star } from 'lucide-react';

interface Props {
  onNext: () => void;
}

const IMAGES = [
  "https://img.sbs.co.kr/newsnet/etv/upload/2022/12/30/30000814793_1280.jpg",
  "https://i.pinimg.com/736x/7d/72/c5/7d72c5a9985ea6d0bb3b7543efc02158.jpg",
  "https://entertainimg.kbsmedia.co.kr/cms/uploads/PERSON_20220120144858_f508afc2d88deb516f05e38135f9377c.jpg",
  "https://i1.sndcdn.com/artworks-ii2Xojfh1dJUcGBJ-kFRByw-t1080x1080.jpg",
  "https://image.xportsnews.com/contents/images/upload/article/2025/0328/1743130674435492.jpg"
];

const SpotlightIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M20 20 L40 80 L60 80 L80 20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M50 15 L50 30 M25 25 L35 35 M75 25 L65 35" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <ellipse cx="50" cy="80" rx="20" ry="10" stroke="currentColor" strokeWidth="2" />
    <path d="M25 15 L32 25 M50 10 L50 22 M75 15 L68 25" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
    <path d="M35 30 L50 80 L65 30" stroke="currentColor" strokeWidth="2"/>
    <path d="M20 30 L50 80 L80 30" stroke="currentColor" strokeWidth="2" opacity="0.5"/>
  </svg>
);

export default function ScreenStart({ onNext }: Props) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [selectedImage, setSelectedImage] = useState('');

  const handleCardClick = () => {
    if (!isFlipped) {
      const randomIdx = Math.floor(Math.random() * IMAGES.length);
      setSelectedImage(IMAGES[randomIdx]);
      setIsFlipped(true);
      
      // Delay to allow flip animation before going to next screen
      setTimeout(() => {
        onNext();
      }, 2000);
    }
  };

  return (
    <div id="screen-start" className="flex flex-col items-center justify-center min-h-[70vh] p-8 text-center relative">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="flex items-center justify-center gap-2 text-theatre-gold mb-4">
          <Star size={20} fill="currentColor" />
          <Star size={32} fill="currentColor" />
          <Star size={20} fill="currentColor" />
        </div>
        <h1 className="text-6xl font-serif font-bold text-white tracking-widest uppercase mb-2">
          Castar
        </h1>
        <h2 className="text-lg font-serif italic text-theatre-gold tracking-[0.2em] opacity-90">
          Casting & Star
        </h2>
      </motion.div>

      <div className="mb-12 perspective-1000">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
          onClick={handleCardClick}
          className={`w-56 h-80 relative preserve-3d transition-transform duration-700 cursor-pointer ${isFlipped ? 'rotate-y-180' : ''}`}
        >
          {/* Front Side */}
          <div className="card-face backface-hidden flex flex-col items-center justify-center theatre-card gold-border p-2 bg-white/5 backdrop-blur-sm border-2 overflow-hidden">
            <div className="w-full h-full bg-gradient-to-br from-theatre-gold/10 to-theatre-onyx flex flex-col items-center justify-center border border-theatre-gold/20 rounded-xl">
               <SpotlightIcon className="w-32 h-32 text-theatre-gold mb-4 drop-shadow-[0_0_15px_rgba(251,191,36,0.5)]" />
               <div className="h-[1px] w-12 bg-theatre-gold mb-4 opacity-50" />
               <p className="font-serif text-theatre-gold text-xs tracking-widest uppercase">Tap to Begin</p>
               <p className="text-white font-serif font-bold mt-4 uppercase tracking-[0.2em] text-sm">시작하기</p>
            </div>
          </div>

          {/* Back Side */}
          <div className="card-face backface-hidden rotate-y-180 bg-theatre-onyx overflow-hidden border-2 border-theatre-gold shadow-[0_0_30px_rgba(251,191,36,0.3)]">
            {selectedImage && (
              <motion.img 
                src={selectedImage} 
                alt="actor" 
                className="w-full h-full object-cover"
                initial={{ scale: 1 }}
                animate={{ scale: isFlipped ? 1.05 : 1 }}
                transition={{ duration: 1.5, delay: 0.2 }}
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-theatre-onyx via-transparent to-transparent opacity-60 pointer-events-none" />
            <div className="absolute bottom-4 left-0 w-full text-center pointer-events-none">
               <p className="text-theatre-gold font-serif text-[10px] uppercase tracking-[0.3em] drop-shadow-md">Today's Pick</p>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="space-y-6 w-full max-w-xs"
      >
        <p className="text-lg font-sans text-gray-400 font-light tracking-wide leading-relaxed">
          오늘 당신의 무대를 <br />
          화려하게 빛낼 <span className="text-white font-medium">최고의 캐스팅</span>을 <br />
          만나보세요.
        </p>
      </motion.div>
    </div>
  );
}
