/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MusicalWork, Actor } from './types';

export const RANKINGS = [
  { rank: 1, title: '레미제라블', trend: 'up' },
  { rank: 2, title: '위키드', trend: 'static' },
  { rank: 3, title: '팬텀', trend: 'down' },
  { rank: 4, title: '지킬앤하이드', trend: 'up' },
  { rank: 5, title: '데스노트', trend: 'static' },
];

export const WORKS: MusicalWork[] = [
  {
    id: 1,
    title: "레미제라블",
    description: "프랑스 혁명 시기를 배경으로 한 대서사 뮤지컬. 인간의 구원과 사랑, 희망을 다룬 작품.",
    imageUrl: 'https://i.namu.news/file/namunews/71/71e9d6e05da4fdc2fffc66f848552f47bbd8c83819a96932bb7c6da8bf5c67e3.jpg',
    period: "2026.04.01 ~ 2026.07.15",
    location: "블루스퀘어 신한카드홀",
    casting: ["민우혁", "카이", "최재림"],
    bookingLink: "https://tickets.interpark.com/goods/23012526"
  },
  {
    id: 2,
    title: "위키드",
    description: "오즈의 마법사를 새롭게 재해석한 작품으로, 두 마녀의 우정과 갈등을 그린다.",
    imageUrl: 'https://tse4.mm.bing.net/th/id/OIP.rEIDeTj6YVoQmeBeQpr-AwHaKn?rs=1&pid=ImgDetMain&o=7&rm=3',
    period: "2026.03.20 ~ 2026.06.30",
    location: "샤롯데씨어터",
    casting: ["정선아", "박혜나", "옥주현"],
    bookingLink: "https://tickets.interpark.com/goods/25005777"
  },
  {
    id: 3,
    title: "팬텀",
    description: "오페라 극장의 유령과 한 소프라노의 사랑과 집착을 그린 로맨틱 스릴러.",
    imageUrl: 'https://image.newdaily.co.kr/site/data/img/2025/03/21/2025032100205_0.jpg',
    period: "2026.05.01 ~ 2026.08.10",
    location: "세종문화회관 대극장",
    casting: ["박효신", "전동석", "카이"],
    bookingLink: "https://tickets.interpark.com/goods/P0004249"
  },
  {
    id: 4,
    title: "지킬앤하이드",
    description: "선과 악을 오가는 인간의 이중성을 다룬 클래식 뮤지컬.",
    imageUrl: 'https://th.bing.com/th/id/OIP.bUAIqhRh0CUPYQai9i7zuAHaKo?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3',
    period: "2026.04.10 ~ 2026.07.25",
    location: "충무아트센터 대극장",
    casting: ["홍광호", "전동석", "김성철"],
    bookingLink: "https://tickets.interpark.com/goods/24013928"
  },
  {
    id: 5,
    title: "데스노트",
    description: "노트를 통해 죽음을 조종할 수 있는 능력을 가진 두 천재의 두뇌 싸움.",
    imageUrl: 'https://img2.sbs.co.kr/img/sbs_cms/WE/2022/07/04/65i1656921771344.jpg',
    period: "2026.05.15 ~ 2026.08.30",
    location: "예술의전당 오페라극장", // Fixed from URL
    casting: ["김준수", "고은성", "김성철"],
    bookingLink: "https://tickets.interpark.com/goods/25012652" // Fixed from location
  },
  {
    id: 6,
    title: '프랑켄슈타인',
    description: '신이 되려 했던 인간과 인간을 동경했던 괴물',
    imageUrl: 'https://images.unsplash.com/photo-1509248961158-e54f6934749c?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: 7,
    title: '하데스타운',
    description: '신화 속 오르페우스와 에우리디케의 이야기를 현대적으로 재해석한 작품',
    imageUrl: 'https://images.unsplash.com/photo-1496293455970-f8581aae0e3c?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: 8,
    title: '물랑루즈!',
    description: '화려한 팝 음악의 향연, 보헤미안들의 사랑 이야기',
    imageUrl: 'https://images.unsplash.com/photo-1514306191717-452ec28c7814?auto=format&fit=crop&q=80&w=400',
  },
];

export const ACTORS: Actor[] = [
  { id: 'a1', name: '홍광호', description: '폭발적인 성량과 섬세한 연기력', imageUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=400' },
  { id: 'a2', name: '조승우', description: '명불허전의 연기 장인', imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400' },
  { id: 'a3', name: '옥주현', description: '대극장을 압도하는 넘버 소화력', imageUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400' },
  { id: 'a4', name: '박효신', description: '영혼을 울리는 감성 보이스', imageUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400' },
  { id: 'a5', name: '김준수', description: '독보적인 음색과 카리스마', imageUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=400' },
];

export const TASTE_QUESTIONS = [
  {
    id: 'vocal',
    question: '어떤 스타일의 발성을 더 선호하시나요?',
    options: [
      '천장을 뚫는 듯한 시원한 고음과 성량 (벨팅)',
      '어두운 감성이 묻어나는 묵직한 중저음',
      '성악 베이스의 풍성하고 클래식한 발성',
      '가요처럼 편안하고 감미로운 팝 발성',
      '날카롭고 개성 넘치는 락 보컬 스타일',
      '기타 (섬세한 공기 반 소리 반 스타일 등)'
    ],
  },
  {
    id: 'acting',
    question: '무대 위 배우의 연기 스타일은?',
    options: [
      '에너지를 폭발시키며 절규하는 뜨거운 연기',
      '속으로 삭여내는 절제된 내면 연기',
      '현실감 넘치는 생활 연기와 자연스러운 톤',
      '동작 하나하나가 예술적인 신체 표현 중심',
      '캐릭터의 광기를 보여주는 강렬한 연기',
      '그 외 (지적인 카리스마나 귀여운 매력 등)'
    ],
  },
  {
    id: 'character',
    question: '어떤 캐릭터에게 더 마음이 가나요?',
    options: [
      '정의롭고 뜨거운 심장을 가진 영웅형 주인공',
      '상처를 간직하고 방황하는 고독한 아웃사이더',
      '미워할 수 없는 매력을 가진 입체적인 빌런',
      '극의 분위기를 환기시키는 유쾌한 조연',
      '운명에 맞서 싸우는 강인한 여성 서사 캐릭터',
      '기타 (신비롭거나 관조적인 존재 등)'
    ],
  },
  {
    id: 'visual',
    question: '공연에서 가장 중요하게 생각하는 요소는?',
    options: [
      '화려한 무대 기계와 압도적인 장치 (대극장 위엄)',
      '소품 하나하나에 의미가 담긴 상징적인 연출',
      '조명과 영상이 만들어내는 몽환적인 분위기',
      '앙상블의 칼군무와 화려한 퍼포먼스',
      '배우들의 호흡을 가까이 느낄 수 있는 밀도감',
      '그 외 (의상 디자인이나 특수 분장 등)'
    ],
  },
  {
    id: 'climax',
    question: '커튼콜에서 느끼고 싶은 기분은?',
    options: [
      '모든 갈등이 해소된 뒤의 짜릿한 승리감',
      '가슴 한구석이 아릿해지는 긴 여운과 슬픔',
      '축제처럼 신나게 즐기고 가는 해방감',
      '인간의 본성에 대해 깊이 고민하게 되는 통찰',
      '아름다운 동화 한 편을 본 듯한 포근함',
      '기타 (철학적인 사색이나 복합적인 감정 등)'
    ],
  },
  {
    id: 'preference_vocal_type',
    question: '좋아하는 목소리 톤은?',
    options: [
      '맑고 투명해서 마음이 정화되는 미성',
      '거칠고 허스키해서 야성적인 매력의 톤',
      '안정감이 느껴지는 부드러운 바리톤',
      '비음이 섞여 묘한 중독성을 주는 보이스',
      '연극적인 발성이 강한 읊조리는 듯한 톤',
      '그 외 (독특한 비브라토나 창법 선호 등)'
    ],
  },
  {
    id: 'acting_detail',
    question: '가장 소름 돋는 디테일은?',
    options: [
      '방금 전까지 울던 눈에서 순식간에 눈물이 마를 때',
      '손가락 끝까지 캐릭터의 습관이 배어있을 때',
      '대사 없이 등 하나로 모든 감정을 말할 때',
      '정적 속에서 들리는 배우의 거친 숨소리',
      '관객과 눈이 마주치는 듯한 강력한 시선 처리',
      '기타 (애드리브나 로딩 속의 사소한 변화 등)'
    ],
  },
  {
    id: 'story_depth',
    question: '이야기의 전개 방식은?',
    options: [
      '기승전결이 뚜렷한 권선징악 스토리',
      '반전에 반전을 거듭하는 심리 스릴러',
      '역사적 사실을 기반으로 한 픽션 사극',
      '꿈과 희망을 노래하는 판타지 동화',
      '현대 사회의 문제점을 꼬집는 풍자극',
      '그 외 (이루어질 수 없는 애절한 로맨스 등)'
    ],
  },
  {
    id: 'dance',
    question: '안무와 퍼포먼스의 비중은?',
    options: [
      '아크로바틱할 정도의 화려한 댄스가 필수',
      '캐릭터의 정서를 반영한 서정적인 현대무용',
      '군대처럼 딱딱 맞는 앙상블의 탭댄스',
      '배우들이 악기를 직접 연주하는 액터-뮤지션 스타일',
      '춤보다는 움직임 위주의 정적인 고립감',
      '기타 (재즈나 힙합 등 특정 장르 안무)'
    ],
  },
  {
    id: 'instrument',
    question: '선호하는 오케스트라 사운드는?',
    options: [
      '수십 명의 연주자가 만드는 웅장한 풀 오케스트라',
      '강렬한 기타 리프가 강조된 락 밴드 사운드',
      '피아노와 소수 현악기만 있는 애절한 선율',
      '재즈틱하고 스윙감이 넘치는 브라스 사운드',
      '신시사이저가 가미된 현대적이고 트렌디한 사운드',
      '기타 (어쿠스틱하거나 민속적인 악기 구성)'
    ],
  },
];
