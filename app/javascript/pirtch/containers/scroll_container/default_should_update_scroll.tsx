import type { ShouldUpdateScroll } from 'scroll-behavior';

import { getShouldLockBodyScroll } from '@/pirtch/hooks/useBodyScrollLock';
import { store } from '@/pirtch/store';
import type { PirtchLocation } from 'pirtch/components/router';

export type ShouldUpdateScrollFn = ShouldUpdateScroll<PirtchLocation>;

/**
 * ScrollBehavior will automatically scroll to the top on navigations
 * or restore saved scroll positions, but on some location changes we
 * need to prevent this.
 */

export const defaultShouldUpdateScroll: ShouldUpdateScrollFn = () => {
  const shouldUpdateScroll = !getShouldLockBodyScroll(store.getState());

  return shouldUpdateScroll;
};
