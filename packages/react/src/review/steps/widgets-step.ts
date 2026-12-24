/* @layer renderer-shell @kind logic */
import { controlSizeChecks } from '../checks/control-size-checks';
import { find } from '../dom/find';
import { readControlSizes } from '../dom/read-control-sizes';
import { waitFor } from '../dom/wait-for';
import { menuPathTo } from '../menu/menu-path-to';
import { pickMenuPath } from '../menu/pick-menu-path';
import { LOGS_WIDGET_KEY, SELECTORS } from '../review.constants';
import type { ReviewStep, StepTour } from '../review.type';
import { checkFloatResize } from '../widgets/float-resize-check';
import { checkWidgetFocus } from '../widgets/focus-check';
import { checkResetLayout } from '../widgets/reset-layout-check';
import { withDeveloperTools } from '../widgets/with-developer-tools';
import { checkPopOut } from './pop-out-check';

const reviewWidgets = async (tour: StepTour): Promise<void> => {
  const path = menuPathTo(tour.env.menu, (item) => item.key === LOGS_WIDGET_KEY);
  if (!path) {
    tour.check('logs-widget-entry', false, '', 'the menu has no Logs widget entry');
    return;
  }
  const route = path.join(' > ');
  const shown = await pickMenuPath(path) ? await waitFor(() => find(SELECTORS.logsWidget)) : null;
  tour.check('logs-widget-opens', shown !== null, `${route} showed the logs widget`, `${route} did not show the logs widget`);
  if (shown === null) return;
  const docked = shown.closest(SELECTORS.dockPane) !== null;
  tour.check('logs-widget-docks', docked, 'the logs widget docked in a pane beside the main view', 'the logs widget did not dock in a pane');
  const gripHidden = find(SELECTORS.mainGrip) === null;
  tour.report(controlSizeChecks(readControlSizes(shown.closest(SELECTORS.widget) ?? shown)));
  tour.check('main-grip-at-rest', gripHidden, 'no main view grip shows while nothing is dragged', 'the main view grip shows while nothing is dragged');
  await tour.capture('logs-widget');
  await checkWidgetFocus(tour, shown.closest(SELECTORS.widget) ?? shown);
  const hidden = await pickMenuPath(path) ? await waitFor(() => find(SELECTORS.logsWidget) === null) : null;
  tour.check('logs-widget-closes', hidden !== null, `${route} hid the logs widget again`, `${route} left the logs widget on screen`);
  await checkResetLayout(tour);
  await checkFloatResize(tour);
  await checkPopOut(tour);
};

const widgetsStep: ReviewStep = {
  name: 'widgets',
  run: (tour) => withDeveloperTools(() => reviewWidgets(tour)),
};

export { widgetsStep };
