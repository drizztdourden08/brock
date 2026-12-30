/* @layer electron-main @kind logic */
import { app } from 'electron';

const restUnseenPainting = (): void => {
  app.on('web-contents-created', (_event, contents) => {
    if (contents.isOffscreen()) contents.stopPainting();
  });
};

export { restUnseenPainting };
