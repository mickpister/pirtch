import { apiRequestPut } from 'pirtch/api';
import type { ApiMediaAttachmentJSON } from 'pirtch/api_types/media_attachments';

export const apiUpdateMedia = (
  id: string,
  params?: { description?: string; focus?: string },
) => apiRequestPut<ApiMediaAttachmentJSON>(`v1/media/${id}`, params);
