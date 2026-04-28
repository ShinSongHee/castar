/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface MusicalWork {
  id: string | number;
  title: string;
  description: string;
  imageUrl: string;
  period?: string;
  location?: string;
  casting?: string[];
  bookingLink?: string;
}

export interface Actor {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
}

export interface Casting {
  workId: string;
  role: string;
  actorId: string;
  actorName: string;
  workTitle: string;
  reason?: string;
}

export type UserType = 'beginner' | 'casual' | 'expert' | null;

export interface TasteTestAnswer {
  questionId: string;
  answer: string;
}

export interface HistoryRecord {
  id: string;
  date: string; // ISO string
  workTitle: string;
  casting: string;
  satisfaction: number; // 0-100
  comment: string;
}

export interface AIRecommendation {
  workTitle: string;
  role: string;
  actor: string;
  reason: string;
}

export interface AIComparison {
  actorA: string;
  actorB: string;
  styleDifference: string;
  recommendation: string;
}
