/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ChevronLeft, Calendar, MapPin, Users, ExternalLink, Ticket } from 'lucide-react';
import { WORKS } from '../constants';

export default function MusicalDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const selected = WORKS.find(m => String(m.id) === id);

  if (!selected) {
    return (
      <div className="min-h-screen bg-theatre-onyx flex flex-col items-center justify-center text-white p-6">
        <h1 className="text-2xl font-bold mb-4">공연 정보를 찾을 수 없습니다.</h1>
        <button 
          onClick={() => navigate('/')}
          className="bg-theatre-gold text-theatre-onyx px-6 py-2 rounded-full font-bold"
        >
          홈으로 돌아가기
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-theatre-onyx text-gray-100 font-sans pb-20">
      {/* Header Image */}
      <div className="relative h-80 w-full">
        <img 
          src={selected.imageUrl} 
          alt={selected.title} 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-theatre-onyx via-theatre-onyx/40 to-transparent" />
        
        <button 
          onClick={() => navigate(-1)}
          className="absolute top-6 left-6 w-12 h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all border border-white/20"
        >
          <ChevronLeft size={24} />
        </button>
      </div>

      <div className="max-w-screen-md mx-auto px-6 -mt-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl p-8 shadow-2xl shadow-black/50"
        >
          <div className="flex justify-between items-start mb-6">
            <div>
              <h1 className="text-3xl font-black text-slate-900 mb-2">{selected.title}</h1>
              <p className="text-slate-500 font-medium leading-relaxed">{selected.description}</p>
            </div>
            {selected.bookingLink && (
              <button 
                onClick={() => window.open(selected.bookingLink, "_blank")}
                className="bg-theatre-gold text-theatre-onyx px-6 py-3 rounded-2xl font-bold flex items-center gap-2 hover:bg-theatre-gold-hover transition-all shadow-lg shadow-theatre-gold/20"
              >
                <Ticket size={20} />
                예매하기
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 py-8 border-y border-slate-100">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center text-theatre-gold">
                  <Calendar size={20} />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">공연 기간</p>
                  <p className="text-slate-700 font-bold">{selected.period || '정보 없음'}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center text-theatre-gold">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">공연 장소</p>
                  <p className="text-slate-700 font-bold">{selected.location || '정보 없음'}</p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center text-theatre-gold">
                  <Users size={20} />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">주요 캐스팅</p>
                  <div className="flex flex-wrap gap-2">
                    {selected.casting?.map((actor, idx) => (
                      <span key={idx} className="bg-slate-100 text-slate-700 text-xs font-bold px-3 py-1.5 rounded-lg">
                        {actor}
                      </span>
                    )) || '정보 없음'}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8">
            <h3 className="text-sm font-bold text-slate-900 mb-4 flex items-center gap-2">
              <ExternalLink size={16} />
              공연 상세 정보
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              본 공연은 실시간 데이터를 바탕으로 추천되었습니다. 공연 시간 및 상세 캐스팅은 예매처를 통해 다시 한번 확인해 주시기 바랍니다. 
              관람 시 티켓 소지 여부 및 지연 입장 규정을 반드시 확인하세요.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
