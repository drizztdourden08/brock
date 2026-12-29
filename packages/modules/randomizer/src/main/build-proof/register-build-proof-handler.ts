/* @layer electron-main @kind logic */
import { dirname } from 'node:path';
import { app } from 'electron';
import type { MainContext } from '@drizztdourden08/brock-electron/main';
import { answerBuildProof } from './answer-build-proof';
import type { BuildInstall, BuildProofOptions } from './build-proof.type';
import { originalBuildFiles } from './original-build-files';

const folderHoldingResources = (): string => dirname(process.resourcesPath);

const installOfApp = (): BuildInstall => ({
  packaged: app.isPackaged,
  root: app.isPackaged ? folderHoldingResources() : app.getAppPath(),
  userData: app.getPath('userData'),
  executable: app.getPath('exe'),
});

const registerBuildProofHandler = ({ handle }: Pick<MainContext, 'handle'>, options: BuildProofOptions = {}): void => {
  handle('randomizer:build-proof:answer', (_event, request) => (
    answerBuildProof(request, { ...options, ...installOfApp(), files: originalBuildFiles })
  ));
};

export { registerBuildProofHandler };
