import { GitHubStore, syncData } from '../js/github.js';
import { LS_CONFIG, LS_LAST_SYNC, loadData, readJson, saveData } from '../js/local.js';
import { sameData } from '../js/model.js';

// Uses the connection saved by the tracker's Settings page, which shares this site's storage.
export function createSync({ onStatus, onData }) {
  let running = null;
  let again = false;

  async function attempt(config) {
    try {
      const result = await syncData(new GitHubStore(config), loadData(), { message: `Atlas sync ${new Date().toISOString()}` });
      // A lesson may have been finished while the request was in flight.
      const saved = saveData(result.data);
      if (!sameData(saved, result.data)) again = true;
      localStorage.setItem(LS_LAST_SYNC, new Date().toISOString());
      onData(saved);
      onStatus('ok');
    } catch (err) {
      onStatus(navigator.onLine === false ? 'offline' : 'error', err.message || String(err));
    }
  }

  return async function sync() {
    const config = readJson(LS_CONFIG);
    if (!config) return onStatus('off');
    if (running) {
      again = true;
      return running;
    }
    onStatus('syncing');
    running = (async () => {
      do {
        again = false;
        await attempt(config);
      } while (again);
    })();
    try {
      await running;
    } finally {
      running = null;
    }
  };
}
