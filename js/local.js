import { canonical, emptyData, merge, withDefaults } from './model.js';

export const LS_DATA = 'dailies:data';
export const LS_CONFIG = 'dailies:config';
export const LS_LAST_SYNC = 'dailies:lastSync';

export const readJson = (key) => {
  try {
    return JSON.parse(localStorage.getItem(key) || 'null');
  } catch {
    return null;
  }
};

export const loadData = () => withDefaults(readJson(LS_DATA) || emptyData());

// The tracker and the atlas can be open in separate tabs and share this copy, so every save merges
// with what is stored instead of replacing it.
export function saveData(next) {
  const data = canonical(withDefaults(merge(next, readJson(LS_DATA) || emptyData())));
  localStorage.setItem(LS_DATA, JSON.stringify(data));
  return data;
}
