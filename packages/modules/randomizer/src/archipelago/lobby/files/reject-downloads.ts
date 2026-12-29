/* @layer core @kind logic */
import type { LinkDownload } from './download.type';

const rejectDownloads = (downloads: Map<number, LinkDownload>, text: string): void => {
  for (const download of downloads.values()) download.reject(new Error(text));
  downloads.clear();
};

export { rejectDownloads };
