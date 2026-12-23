/* @layer electron-main @kind logic */
import { app } from 'electron';
import { REVIEW_QUIT_GRACE_MS } from './review.constants';

/**
 * @param code the process exit code
 * @returns nothing; the code is set at will-quit, as quit is too late
 */
const quitWith = (code: number): void => {
  app.once('will-quit', (event) => {
    event.preventDefault();
    app.exit(code);
  });
  setTimeout(() => app.exit(code), REVIEW_QUIT_GRACE_MS);
  app.quit();
};

export { quitWith };
