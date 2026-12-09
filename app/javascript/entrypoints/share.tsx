import { createRoot } from 'react-dom/client';

import { Provider } from 'react-redux';

import { fetchServer } from '@/pirtch/actions/server';
import { hydrateStore } from '@/pirtch/actions/store';
import { Router } from '@/pirtch/components/router';
import { initializeEmoji } from '@/pirtch/features/emoji';
import { Compose } from '@/pirtch/features/standalone/compose';
import { initialState } from '@/pirtch/initial_state';
import { IntlProvider } from '@/pirtch/locales';
import { loadPolyfills } from '@/pirtch/polyfills';
import ready from '@/pirtch/ready';
import { requestComposerFocus } from '@/pirtch/reducers/slices/composer';
import { store } from '@/pirtch/store';

async function loaded() {
  const mountNode = document.getElementById('pirtch-compose');

  if (!mountNode) {
    return;
  }

  if (initialState) {
    store.dispatch(hydrateStore(initialState));
  }

  await store.dispatch(fetchServer());
  await initializeEmoji();

  // Put the caret at the end on load.
  const caretPosition = initialState?.compose.text.length;
  if (caretPosition) {
    store.dispatch(
      requestComposerFocus({ start: caretPosition, end: caretPosition }),
    );
  }

  const root = createRoot(mountNode);

  root.render(
    <IntlProvider>
      <Provider store={store}>
        <Router>
          <Compose />
        </Router>
      </Provider>
    </IntlProvider>,
  );
}

function main() {
  ready(loaded).catch((error: unknown) => {
    console.error(error);
  });
}

loadPolyfills()
  .then(main)
  .catch((error: unknown) => {
    console.error(error);
  });
