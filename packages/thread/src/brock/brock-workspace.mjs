/* @layer tooling-scripts @kind logic */
import { loadWorkspace as loadCoreWorkspace } from '../workspace/load-workspace.mjs';
import { BROCK_LAYER } from './brock-layer.mjs';

/**
 * @param {string} rootDir the main checkout
 * @returns {Promise<import('../workspace/workspace.type.mjs').Workspace>} the workspace, with a Brock app as the implicit target
 */
const loadWorkspace = (rootDir) => loadCoreWorkspace(rootDir, BROCK_LAYER);

export { loadWorkspace };
