/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GoogleGenAI, Type } from "@google/genai";
import { TasteTestAnswer, AIRecommendation, AIComparison } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

const cleanJson = (str: string) => {
  try {
    return str.replace(/```json/g, '').replace(/```/g, '').trim();
  } catch {
    return str;
  }
};

export const getTasteAnalysis = async (answers: TasteTestAnswer[]): Promise<string> => {
  if (!process.env.GEMINI_API_KEY) return "AI 추천 기능이 비활성화되어 있습니다 (API Key 필요).";

  const prompt = `뮤지컬 심층 취향 테스트 결과입니다: ${JSON.stringify(answers)}. 
  당신은 뮤지컬을 매우 사랑하는 전문가 친구입니다. 
  사용자가 선택한 발성, 연기 스타일, 선호하는 상황 등을 분석하여, 
  사용자의 뮤지컬 성향을 "뮤덕 친구가 옆에서 조잘조잘 말해주는 느낌"으로 따뜻하고 열정적으로 설명해주세요.
  전문 용어(흉성, 벨팅, 디테일 연기 등)를 섞어서 쓰되 친절하게 한 문장으로 작성해주세요.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
    });
    return response.text || "당신의 소중한 취향을 읽어냈어요!";
  } catch (error: any) {
    console.error("Gemini Error:", error);
    const errStr = JSON.stringify(error);
    if (errStr.includes("RESOURCE_EXHAUSTED") || errStr.includes("429")) {
      return "현재 AI 분석 요청이 많아 기본 분석으로 대체합니다: 당신은 디테일한 연기와 풍성한 성량을 선호하는 최고의 관객이시군요!";
    }
    return "당신의 취향을 분석하고 있어요. 조금만 기다려주세요!";
  }
};

export const getAIRecommendations = async (userType: string, history?: string): Promise<AIRecommendation[]> => {
  const fallbacks: AIRecommendation[] = [
    { workTitle: "웃는 남자", role: "그윈플렌", actor: "박강현", reason: "그윈플렌의 찢어진 입 뒤에 숨겨진 순수함과 분노를 가장 잘 표현하는 배우예요." },
    { workTitle: "레베카", role: "댄버스 부인", actor: "신영숙", reason: "무대를 압도하는 성량과 카리스마 넘치는 연기로 레베카의 분위기를 완벽하게 완성해요." },
    { workTitle: "오페라의 유령", role: "팬텀", actor: "조승우", reason: "신비롭고 애절한 팬텀의 영혼을 깊이 있는 연기로 담아내는 최고의 명배우입니다." },
    { workTitle: "지킬앤하이드", role: "지킬/하이드", actor: "홍광호", reason: "극명하게 갈리는 두 자아를 폭발적인 가창력과 연기력으로 보여주는 전율의 무대입니다." }
  ];

  if (!process.env.GEMINI_API_KEY) {
    return fallbacks;
  }

  const prompt = `사용자 유형: ${userType}, 기존 관람 기록: ${history || '없음'}.
  이 정보를 바탕으로 사용자에게 어울리는 뮤지컬 캐스팅(작품, 역할, 배우) 2개를 추천해주세요.
  반드시 유효한 JSON 배열 형식으로만 응답해주세요.
  이유는 뮤지컬 팬이 친구에게 추천하듯 "이 배우의 이 연기가 정말 대박이다"라는 느낌을 살려 아주 자연스러운 한국어 구어체로 작성해주세요.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              workTitle: { type: Type.STRING },
              role: { type: Type.STRING },
              actor: { type: Type.STRING },
              reason: { type: Type.STRING },
            },
            required: ["workTitle", "role", "actor", "reason"],
          },
        },
      },
    });
    
    return JSON.parse(cleanJson(response.text || "[]"));
  } catch (error: any) {
    console.error("Gemini Error:", error);
    return fallbacks.sort(() => 0.5 - Math.random()).slice(0, 2);
  }
};

export const getCastingComparison = async (role: string, actors: string[]): Promise<AIComparison> => {
  const defaultComparison: AIComparison = {
    actorA: actors[0] || "배우 A",
    actorB: actors[1] || "배우 B",
    styleDifference: `두 배우님 모두 각자의 개성이 뚜렷합니다. ${actors[0]} 배우님은 깊은 감성을, ${actors[1]} 배우님은 강렬한 에너지를 보여주기로 유명하죠.`,
    recommendation: "어떤 선택을 하셔도 후회 없는 명품 무대가 될 거예요!"
  };

  if (!process.env.GEMINI_API_KEY) {
    return defaultComparison;
  }

  const prompt = `${role} 역할의 두 배우(${actors.join(', ')})를 비교해주세요.
  두 배우의 스타일 차이와 어떤 취향의 관객에게 각각 더 잘 맞을지 뮤지컬 팬의 시각에서 친근하게 설명해주세요.
  반드시 유효한 JSON 객체 형식으로만 응답해주세요.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            actorA: { type: Type.STRING },
            actorB: { type: Type.STRING },
            styleDifference: { type: Type.STRING },
            recommendation: { type: Type.STRING },
          },
          required: ["actorA", "actorB", "styleDifference", "recommendation"],
        },
      },
    });

    return JSON.parse(cleanJson(response.text || "{}"));
  } catch (error: any) {
    console.error("Gemini Error:", error);
    return defaultComparison;
  }
};
