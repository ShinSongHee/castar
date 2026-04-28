import { motion } from 'motion/react';
import { UserType } from '../types';
import { Ticket, Users, Trophy } from 'lucide-react';

interface Props {
  onSelect: (type: UserType) => void;
}

export default function ScreenUserType({ onSelect }: Props) {
  const options: { id: UserType; label: string; icon: any; desc: string }[] = [
    { id: 'beginner', label: '호기심 넘치는 입문자', icon: Ticket, desc: '뮤지컬의 세계로 첫 발을 내딛는 당신' },
    { id: 'casual', label: '열정적인 관객', icon: Users, desc: '인기작과 대형 공연을 즐기는 팬' },
    { id: 'expert', label: '뮤지컬 매니아', icon: Trophy, desc: '캐스팅과 회전문 관람의 마스터' },
  ];

  return (
    <div id="screen-user-type" className="p-8 space-y-12 min-h-[70vh]">
      <div className="space-y-3 text-center">
        <h2 className="text-3xl font-serif font-bold text-white tracking-tight">뮤지컬을 <br/>얼마나 사랑하시나요?</h2>
        <div className="h-[2px] w-12 bg-theatre-gold mx-auto opacity-50" />
        <p className="text-gray-400 font-sans font-light">당신의 경험에 맞춰 최적의 무대를 큐레이션합니다.</p>
      </div>

      <div className="space-y-4 max-w-sm mx-auto">
        {options.map((opt, idx) => {
          const Icon = opt.icon;
          return (
            <motion.button
              key={opt.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.15 }}
              onClick={() => onSelect(opt.id)}
              className="w-full theatre-card gold-border p-6 text-left group transition-all hover:bg-theatre-red/10 cursor-pointer"
            >
              <div className="flex items-center gap-5">
                <div className="w-12 h-12 rounded-full bg-theatre-gold/10 flex items-center justify-center text-theatre-gold group-hover:bg-theatre-gold group-hover:text-theatre-onyx transition-colors">
                  <Icon size={24} />
                </div>
                <div>
                  <p className="text-lg font-serif font-bold text-white uppercase tracking-wider">{opt.label}</p>
                  <p className="text-sm text-gray-400 font-sans font-light">{opt.desc}</p>
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
