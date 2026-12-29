/* @layer electron-main @kind types */
type BuildFiles = {
  realPath: (path: string) => Promise<string>;
  isFile: (path: string) => Promise<boolean>;
  readAt: (path: string, offset: number, length: number) => Promise<Uint8Array>;
};

type BuildProofOptions = {
  allows?: (file: string, isProgramFile: boolean) => boolean;
  maxTotalBytes?: number;
};

type BuildInstall = {
  packaged: boolean;
  root: string;
  userData: string;
  executable: string;
};

type BuildProofDeps = BuildProofOptions & BuildInstall & {
  files: BuildFiles;
};

export type { BuildFiles, BuildInstall, BuildProofDeps, BuildProofOptions };
