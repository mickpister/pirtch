import { apiGetFeaturedTags } from 'pirtch/api/accounts';
import { createDataLoadingThunk } from 'pirtch/store/typed_functions';

export const fetchFeaturedTags = createDataLoadingThunk(
  'accounts/featured_tags',
  ({ accountId }: { accountId: string }) => apiGetFeaturedTags(accountId),
);
