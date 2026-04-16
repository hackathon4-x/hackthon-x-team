const STORAGE_KEY = 'creatoriq_api_key';
const EVENT = 'creatoriq:apikey';

export function getApiKey() {
  try {
    return localStorage.getItem(STORAGE_KEY) || '';
  } catch {
    return '';
  }
}

export function setApiKey(value) {
  const v = (value || '').trim();
  try {
    if (v) localStorage.setItem(STORAGE_KEY, v);
    else localStorage.removeItem(STORAGE_KEY);
  } catch {}
  window.dispatchEvent(new CustomEvent(EVENT, { detail: v }));
}

export function subscribeApiKey(handler) {
  const listener = (e) => handler(e.detail || '');
  window.addEventListener(EVENT, listener);
  return () => window.removeEventListener(EVENT, listener);
}

export const BASE_URL = 'https://apiv3.creatordb.app';
