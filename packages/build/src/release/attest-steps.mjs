/* @layer tooling-scripts @kind logic */
import { resolvePlatforms } from '../platforms/resolve-platforms.mjs';
import { BUNDLE_SCRIPT, LIST_SCRIPT, NODE_SHELL, SLOT_BUNDLE_SCRIPT } from './attest-scripts.mjs';
import {
  APP_ATTEST_LABEL, ATTEST_ACTION, ATTEST_DESKTOP_PLATFORMS, ATTEST_FILE_SLOTS, ATTEST_LIST_ID, ATTEST_PERMISSIONS, ATTEST_STAGES,
  ATTEST_STEP_ID,
} from './workflow-steps.constants.mjs';

/**
 * @typedef {import('@drizztdourden08/brock-core/module').WorkflowAttest} WorkflowAttest
 * @typedef {import('@drizztdourden08/brock-core/module').WorkflowStep} WorkflowStep
 * @typedef {import('@drizztdourden08/brock-core/module').WorkflowSteps} WorkflowSteps
 */

const ATTEST_KEYS = Object.freeze(['paths', 'stage', 'perFile']);

const fail = (message) => {
  throw new Error(`${APP_ATTEST_LABEL}: ${message}`);
};

const assertPaths = (paths) => {
  if (!Array.isArray(paths) || !paths.length || paths.some((path) => typeof path !== 'string' || !path.trim() || path.includes('\n'))) {
    fail('paths is a list of file paths or globs, each a non-empty single-line string.');
  }
};

const assertAttest = (attest) => {
  if (typeof attest !== 'object' || attest === null || Array.isArray(attest)) fail('takes { paths: string[], stage, perFile?: boolean }.');
  const unknown = Object.keys(attest).filter((key) => !ATTEST_KEYS.includes(key));
  if (unknown.length) fail(`unknown key ${unknown.join(', ')}; it takes ${ATTEST_KEYS.join(', ')}.`);
  if (!ATTEST_STAGES.includes(attest.stage)) fail(`stage takes ${ATTEST_STAGES.join(' or ')}; got ${JSON.stringify(attest.stage)}.`);
  if (attest.perFile !== undefined && typeof attest.perFile !== 'boolean') fail(`perFile takes true or false; got ${JSON.stringify(attest.perFile)}.`);
  assertPaths(attest.paths);
};

const allFilesSteps = (attest, where) => [
  {
    ...where,
    name: 'Attest the release files',
    id: ATTEST_STEP_ID,
    uses: ATTEST_ACTION,
    with: { 'subject-path': attest.paths.join('\n') },
    permissions: { ...ATTEST_PERMISSIONS },
  },
  {
    ...where,
    name: 'Write the attestation bundles',
    shell: NODE_SHELL,
    env: { BUNDLE_PATH: `\${{ steps.${ATTEST_STEP_ID}.outputs.bundle-path }}`, ATTEST_PATHS: attest.paths.join('\n') },
    run: BUNDLE_SCRIPT,
  },
];

const slotIds = Array.from({ length: ATTEST_FILE_SLOTS }, (_, at) => at + 1);

const perFileSteps = (attest, where) => [
  {
    ...where, name: 'List the release files to attest', id: ATTEST_LIST_ID, shell: NODE_SHELL, env: { ATTEST_PATHS: attest.paths.join('\n') }, run: LIST_SCRIPT,
  },
  ...slotIds.map((slot) => ({
    ...where,
    name: `Attest release file ${slot}`,
    id: `${ATTEST_STEP_ID}-${slot}`,
    if: `steps.${ATTEST_LIST_ID}.outputs.file-${slot} != ''`,
    uses: ATTEST_ACTION,
    with: { 'subject-path': `\${{ steps.${ATTEST_LIST_ID}.outputs.file-${slot} }}` },
    permissions: { ...ATTEST_PERMISSIONS },
  })),
  {
    ...where,
    name: 'Write the attestation bundles',
    shell: NODE_SHELL,
    env: Object.fromEntries(slotIds.map((slot) => [`BUNDLE_${slot}`, `\${{ steps.${ATTEST_STEP_ID}-${slot}.outputs.bundle-path }}`])),
    run: SLOT_BUNDLE_SCRIPT,
  },
];

const desktopJobs = (targets) => resolvePlatforms(targets).platforms
  .filter((platform) => ATTEST_DESKTOP_PLATFORMS.includes(platform.id))
  .map((platform) => `build-${platform.id}`);

const afterAttestSteps = (afterAttest, jobs) => {
  if (!Array.isArray(afterAttest)) fail('afterAttest is a list of steps.');
  return afterAttest.map((step) => (typeof step === 'object' && step !== null && !Array.isArray(step) && !step.jobs ? { ...step, jobs } : step));
};

/**
 * @param {WorkflowAttest | undefined} attest
 * @param {string[]} targets
 * @param {WorkflowStep[]} [afterAttest] run after the attest steps
 * @returns {WorkflowSteps | null} the attest, bundle and afterAttest steps
 */
const attestSteps = (attest, targets, afterAttest) => {
  if (attest === undefined || attest === null) {
    if (afterAttest !== undefined) fail('afterAttest needs workflows.attest.');
    return null;
  }
  assertAttest(attest);
  const jobs = desktopJobs(targets);
  if (!jobs.length) fail('attests in the desktop packaging jobs, and the targets build no desktop platform.');
  const where = { jobs };
  const attested = attest.perFile ? perFileSteps(attest, where) : allFilesSteps(attest, where);
  const after = afterAttest === undefined ? [] : afterAttestSteps(afterAttest, jobs);
  return { release: { [attest.stage]: [...attested, ...after] } };
};

export { attestSteps };
