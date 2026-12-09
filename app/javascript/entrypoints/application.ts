import { loadLocale } from 'pirtch/locales';
import main from 'pirtch/main';
import { loadPolyfills } from 'pirtch/polyfills';

loadPolyfills()
  .then(loadLocale)
  .then(main)
  .catch((e: unknown) => {
    console.error(e);
  });
