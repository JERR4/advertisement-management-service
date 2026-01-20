import type { ID } from './common';

export interface Seller {
  id: ID;
  name: string;
  rating: string;
  totalAds: number;
  registeredAt: string;
}

export interface ModeratorStats {
  totalReviewed: number;
  todayReviewed: number;
  thisWeekReviewed: number;
  thisMonthReviewed: number;
  averageReviewTime: number;
  approvalRate: number;
}

export interface Moderator {
  id: ID;
  name: string;
  email: string;
  role: string;
  statistics: ModeratorStats;
  permissions: string[];
}
