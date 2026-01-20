import type { ID } from './common';
import type { Advertisement } from '@api/types/ads.ts';

export type ModerationAction = 'approved' | 'rejected' | 'requestChanges';

export interface ModerationHistory {
  id: ID;
  moderatorId: ID;
  moderatorName: string;
  action: ModerationAction;
  reason: string | null;
  comment: string | null;
  timestamp: string;
}

export type ModerationReason =
  | 'Запрещенный товар'
  | 'Неверная категория'
  | 'Некорректное описание'
  | 'Проблемы с фото'
  | 'Подозрение на мошенничество'
  | 'Другое';

export interface RejectPayload {
  reason: ModerationReason;
  comment?: string;
}

export type ModerationResponse = {
  message: string;
  ad: Advertisement;
};

export interface RequestChangesPayload {
  reason: ModerationReason;
  comment?: string;
}
