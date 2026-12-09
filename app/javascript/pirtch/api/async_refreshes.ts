import { apiRequestGet } from 'pirtch/api';
import type { ApiAsyncRefreshJSON } from 'pirtch/api_types/async_refreshes';

export const apiGetAsyncRefresh = (id: string) =>
  apiRequestGet<ApiAsyncRefreshJSON>(`v1_alpha/async_refreshes/${id}`);
