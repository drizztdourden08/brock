/* @layer electron-main @kind logic */
import { app, BrowserWindow } from 'electron';
import { loadRendererPage } from '../window/load-renderer';
import { keepOffScreen } from '../window/keep-off-screen';
import { backgroundMode } from '../background/background-mode';
import { bootState } from './boot-state';
import { installSplashActions } from './install-splash-actions';
import { replaySplash } from './replay-splash';
import { splashBounds } from './splash-bounds';
import type { SplashSetup } from './splash-setup.type';

const openSplash = ({ plan, size, title, version, backgroundColor, icon, pagePath, preloadPath, sandbox }: SplashSetup): BrowserWindow => {
  const splash = new BrowserWindow({
    ...splashBounds(plan, size),
    title,
    icon,
    frame: false,
    roundedCorners: false,
    hasShadow: false,
    thickFrame: false,
    resizable: false,
    movable: false,
    minimizable: false,
    maximizable: false,
    fullscreenable: false,
    focusable: !plan.headless,
    skipTaskbar: plan.headless,
    show: false,
    backgroundColor,
    webPreferences: { preload: preloadPath, sandbox, contextIsolation: true, nodeIntegration: false, backgroundThrottling: false, offscreen: plan.headless },
  });
  bootState.splash = splash;
  bootState.headless = plan.headless;
  installSplashActions();
  if (plan.headless) keepOffScreen(splash);

  splash.webContents.on('did-finish-load', replaySplash);
  splash.once('ready-to-show', () => {
    if (plan.headless) splash.showInactive();
    else splash.show();
  });
  splash.once('closed', () => {
    if (bootState.splash === splash) bootState.splash = null;
    bootState.timeline.splashClosedAt ??= Date.now();
    if (!bootState.revealed && !bootState.revealing && !backgroundMode.active) app.quit();
  });
  loadRendererPage(splash, pagePath, { v: version });
  return splash;
};

export { openSplash };
