/* @layer core @kind logic */
import { PROBE_TIMEOUT_MS } from './stream.constants';

const probeDuration = (url: string): Promise<number | null> => new Promise((resolve) => {
  const element = new Audio();
  const settle = (seconds: number | null): void => {
    clearTimeout(timer);
    element.onloadedmetadata = null;
    element.onerror = null;
    element.removeAttribute('src');
    element.load();
    resolve(seconds);
  };
  const timer = setTimeout(() => { settle(null); }, PROBE_TIMEOUT_MS);
  element.onloadedmetadata = () => { settle(Number.isFinite(element.duration) ? element.duration : null); };
  element.onerror = () => { settle(null); };
  element.preload = 'metadata';
  element.src = url;
});

export { probeDuration };
