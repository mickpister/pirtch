import { apiCreate, apiUpdate, apiGetLists } from 'pirtch/api/lists';
import type { List } from 'pirtch/models/list';
import { createDataLoadingThunk } from 'pirtch/store/typed_functions';

export const createList = createDataLoadingThunk(
  'list/create',
  (list: Partial<List>) => apiCreate(list),
);

export const updateList = createDataLoadingThunk(
  'list/update',
  (list: Partial<List>) => apiUpdate(list),
);

export const fetchLists = createDataLoadingThunk('lists/fetch', () =>
  apiGetLists(),
);
