/* @layer core @kind logic */
import type { LinkDownload } from './download.type';

const rejectDownload = (downloads: Map<number, LinkDownload>, re: number | undefined, text: string): boolean => {
  const download = re === undefined ? undefined : downloads.get(re);
  if (re === undefined || download === undefined) return false;
  downloads.delete(re);
  download.reject(new Error(text));
  return true;
};

export { rejectDownload };
