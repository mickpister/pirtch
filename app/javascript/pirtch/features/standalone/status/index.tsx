import { useEffect } from 'react';

import { Provider } from 'react-redux';

import { hydrateStore } from '@/pirtch/actions/store';
import { Icon } from '@/pirtch/components/icon';
import { IconLogo } from '@/pirtch/components/logo';
import { FocusTargetProvider } from '@/pirtch/components/navigation_focus_target';
import { Router } from '@/pirtch/components/router';
import { Status } from '@/pirtch/components/status';
import { useRenderSignal } from '@/pirtch/hooks/useRenderSignal';
import { useExpandedStatus } from '@/pirtch/hooks/useStatus';
import { initialState } from '@/pirtch/initial_state';
import { IntlProvider } from '@/pirtch/locales';
import { store } from '@/pirtch/store';

import classes from './styles.module.scss';

const Embed: React.FC<{ id: string }> = ({ id }) => {
  const status = useExpandedStatus(id, true);
  const dispatchRenderSignal = useRenderSignal();

  // This allows us to calculate the correct page height for embeds
  if (status) {
    dispatchRenderSignal();
  }

  return (
    <div className={classes.root}>
      <Status id={status?.id} variant='page' />

      {status?.url && (
        <a
          className={classes.overlay}
          href={status.url}
          target='_blank'
          rel='noopener'
          aria-label=''
        />
      )}

      <Icon icon={IconLogo} className={classes.logo} />
    </div>
  );
};

export const EmbedRoot: React.FC<{ id: string }> = ({ id }) => {
  useEffect(() => {
    if (initialState) {
      store.dispatch(hydrateStore(initialState));
    }
  }, []);

  return (
    <IntlProvider>
      <Provider store={store}>
        <Router>
          <FocusTargetProvider>
            <Embed id={id} />
          </FocusTargetProvider>
        </Router>
      </Provider>
    </IntlProvider>
  );
};
