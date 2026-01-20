import { http } from './http';
import type { Moderator } from './types/moderator';

export const moderatorApi = {
  getMe: () => http.get<Moderator>('/moderators/me').then((r) => r.data),
};
