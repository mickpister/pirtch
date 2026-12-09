import { createAction } from '@reduxjs/toolkit';

import type { ApiAccountJSON } from 'pirtch/api_types/accounts';

export const importAccounts = createAction<{ accounts: ApiAccountJSON[] }>(
  'accounts/importAccounts',
);
