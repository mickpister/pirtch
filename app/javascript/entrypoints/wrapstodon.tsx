import { createRoot } from 'react-dom/client';

import { Provider as ReduxProvider } from 'react-redux';

import { importFetchedStatuses } from '@/pirtch/actions/importer';
import { hydrateStore } from '@/pirtch/actions/store';
import type { ApiAnnualReportResponse } from '@/pirtch/api/annual_report';
import { FocusTargetProvider } from '@/pirtch/components/navigation_focus_target';
import { Router } from '@/pirtch/components/router';
import { WrapstodonSharedPage } from '@/pirtch/features/annual_report/shared_page';
import { IntlProvider, loadLocale } from '@/pirtch/locales';
import { loadPolyfills } from '@/pirtch/polyfills';
import ready from '@/pirtch/ready';
import { setReport } from '@/pirtch/reducers/slices/annual_report';
import { store } from '@/pirtch/store';

function loaded() {
  const mountNode = document.getElementById('wrapstodon');
  if (!mountNode) {
    throw new Error('Mount node not found');
  }
  const propsNode = document.getElementById('wrapstodon-data');
  if (!propsNode) {
    throw new Error('Initial state prop not found');
  }

  const initialState = JSON.parse(
    propsNode.textContent,
  ) as ApiAnnualReportResponse & { me?: string; domain: string };

  const report = initialState.annual_reports[0];
  if (!report) {
    throw new Error('Initial state report not found');
  }

  // Set up store
  store.dispatch(
    hydrateStore({
      meta: {
        locale: document.documentElement.lang,
        me: initialState.me,
        domain: initialState.domain,
      },
      accounts: initialState.accounts,
    }),
  );
  store.dispatch(importFetchedStatuses(initialState.statuses));

  store.dispatch(setReport(report));

  const root = createRoot(mountNode);
  root.render(
    <IntlProvider>
      <ReduxProvider store={store}>
        <Router>
          <FocusTargetProvider>
            <WrapstodonSharedPage />
          </FocusTargetProvider>
        </Router>
      </ReduxProvider>
    </IntlProvider>,
  );
}

loadPolyfills()
  .then(loadLocale)
  .then(() => ready(loaded))
  .catch((err: unknown) => {
    console.error(err);
  });
