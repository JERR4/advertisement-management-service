import { http } from './http';
import type { Advertisement, AdsListResponse, AdsQuery } from './types/ads';
import type { ModerationResponse, RejectPayload, RequestChangesPayload } from './types/moderation';

export const adsApi = {
  getAds: (params: AdsQuery, signal?: AbortSignal) =>
    http.get<AdsListResponse>('/ads', { params, signal }).then((r) => r.data),

  getById: (id: number, signal?: AbortSignal) =>
    http.get<Advertisement>(`/ads/${id}`, { signal }).then((r) => r.data),

  approve: (id: number, signal?: AbortSignal): Promise<ModerationResponse> =>
    http.post(`/ads/${id}/approve`, undefined, { signal }).then((r) => r.data),

  reject: (id: number, payload: RejectPayload, signal?: AbortSignal): Promise<ModerationResponse> =>
    http.post(`/ads/${id}/reject`, payload, { signal }).then((r) => r.data),

  requestChanges: (
    id: number,
    payload: RequestChangesPayload,
    signal?: AbortSignal,
  ): Promise<ModerationResponse> =>
    http.post(`/ads/${id}/request-changes`, payload, { signal }).then((r) => r.data),
};
