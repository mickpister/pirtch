import { PureComponent } from 'react';

import { Helmet } from '@unhead/react/helmet';
import { Route } from 'react-router-dom';

import { Provider as ReduxProvider } from 'react-redux';

import { hydrateStore } from 'pirtch/actions/store';
import { connectUserStream } from 'pirtch/actions/streaming';
import { BodyScrollLock } from '@/pirtch/hooks/useBodyScrollLock';
import ErrorBoundary from 'pirtch/components/error_boundary';
import { FocusTargetProvider } from '@/pirtch/components/navigation_focus_target';
import { Router } from 'pirtch/components/router';
import UI from 'pirtch/features/ui';
import { IdentityContext, createIdentityContext } from 'pirtch/identity_context';
import { initialState, title as siteTitle } from 'pirtch/initial_state';
import { IntlProvider } from 'pirtch/locales';
import { store } from 'pirtch/store';
import { isProduction } from 'pirtch/utils/environment';

import { ScrollContext } from './scroll_container/scroll_context';

const title = isProduction() ? siteTitle : `${siteTitle} (Dev)`;

const hydrateAction = hydrateStore(initialState);

store.dispatch(hydrateAction);

export default class Pirtch extends PureComponent {
  identity = createIdentityContext(initialState);

  componentDidMount() {
    if (this.identity.signedIn) {
      this.disconnect = store.dispatch(connectUserStream());
    }
  }

  componentWillUnmount () {
    if (this.disconnect) {
      this.disconnect();
      this.disconnect = null;
    }
  }

  render () {
    return (
      <IdentityContext.Provider value={this.identity}>
        <IntlProvider>
          <ReduxProvider store={store}>
            <ErrorBoundary>
              <Router>
                <ScrollContext>
                  <FocusTargetProvider>
                    <Route path='/' component={UI} />
                  </FocusTargetProvider>
                </ScrollContext>
                <BodyScrollLock />
              </Router>

              <Helmet defaultTitle={title} titleTemplate={`%s - ${title}`} />
            </ErrorBoundary>
          </ReduxProvider>
        </IntlProvider>
      </IdentityContext.Provider>
    );
  }

}
