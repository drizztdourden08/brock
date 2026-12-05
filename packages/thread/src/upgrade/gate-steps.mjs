/* @layer tooling-scripts @kind logic */
import { brockInstallOf } from './brock-install.mjs';
import { NO_PURGE_PROMPT } from '@drizztdourden08/standards/thread/kit';
import { coversEveryPackage } from './covers-every-package.mjs';
import { registryLockfileStep } from './registry-lockfile.mjs';
import { runIn } from './run-in.mjs';
import { GATE_SCRIPTS, MIGRATIONS_FILE } from './upgrade.constants.mjs';

const inApp = (name, { label }) => (label === '.' ? name : `${name} in ${label}`);

const COVERED = 'the root script of that name runs it in every package (pnpm -r)';

const scriptStep = (place, script, rootDir) => {
  const step = {
    name: inApp(`pnpm ${script}`, place),
    skipped: 'no such script there',
    run: () => {
      if (place.label !== '.' && coversEveryPackage(brockInstallOf.packageOf(rootDir)?.scripts?.[script], script)) {
        step.skipped = COVERED;
        return null;
      }
      return brockInstallOf.packageOf(place.dir)?.scripts?.[script] ? runIn.pnpm(place.dir, ['run', script]) : null;
    },
  };
  return step;
};

const migrateArgs = (plan, app) => [
  'migrate',
  '--from', app.from ?? '0.0.0',
  ...(plan.mode === 'registry' ? ['--to', plan.target] : []),
  ...(app.tesseraFrom ? ['--tessera-from', app.tesseraFrom] : []),
  '--report', MIGRATIONS_FILE,
];

const appSteps = (plan, app) => [
  { name: inApp('brock sync', app), run: () => runIn.brock(app.dir, ['sync']) },
  { name: inApp('brock migrate', app), run: () => runIn.brock(app.dir, migrateArgs(plan, app)) },
];

const installAfterMigrate = (path) => ({ name: 'pnpm install after the migrations', run: () => runIn.pnpm(path, ['install', '--no-frozen-lockfile', NO_PURGE_PROMPT]) });

const checkStep = (app) => ({ name: inApp('brock check', app), run: () => runIn.brock(app.dir, ['check']) });

const scriptPlaces = (path, apps) =>[{ dir: path, label: '.' }, ...apps.filter((app) => app.dir !== path)];

const reviewSteps = ({ path, name, review, apps }) => [
  ...apps.map((app) => ({ name: inApp('brock icons', app), skipped: '--no-review', run: () => (review ? runIn.brock(app.dir, ['icons']) : null) })),
  {
    name: `launch ${name} none --review`,
    skipped: '--no-review',
    run: () => (review ? runIn.brock(path, ['launch', name, 'none', '--review'], apps.map((app) => app.dir)) : null),
  },
];

/**
 * @param {{ path: string, name: string, plan: import('./upgrade.type.mjs').UpgradePlan, review: boolean, apps: import('./upgrade.type.mjs').UpgradeApp[] }} worktree
 * @returns {{ name: string, run: () => number | null, skipped?: string }[]}
 */
const gateSteps = (worktree) => [
  ...worktree.apps.flatMap((app) => appSteps(worktree.plan, app)),
  installAfterMigrate(worktree.path),
  ...worktree.apps.map(checkStep),
  ...scriptPlaces(worktree.path, worktree.apps).flatMap((place) => GATE_SCRIPTS.map((script) => scriptStep(place, script, worktree.path))),
  ...worktree.apps.map((app) => ({ name: inApp('brock gate', app), run: () => runIn.brock(app.dir, ['gate']) })),
  ...reviewSteps(worktree),
  registryLockfileStep(worktree),
];

export { gateSteps };
