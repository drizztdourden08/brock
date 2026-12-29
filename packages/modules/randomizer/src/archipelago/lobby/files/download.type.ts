/* @layer core @kind types */
import type { FileGet } from '@drizztdourden08/archipelia-lobby-protocol';

type LinkDownload = {
  fileId: string;
  parts: { offset: number; bytes: Uint8Array }[];
  resolve: (bytes: Uint8Array) => void;
  reject: (error: Error) => void;
};

type DownloadCtx = {
  link: { nextSeq: () => number; send: (message: FileGet) => void } | null;
  downloads: Map<number, LinkDownload>;
};

export type { DownloadCtx, LinkDownload };
