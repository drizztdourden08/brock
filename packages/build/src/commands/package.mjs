/* @layer tooling-scripts @kind logic */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { installerInputs } from '../installer/installer-inputs.mjs';
import { renderInstallerPreview } from '../installer/render-installer-preview.mjs';
import { writeSetupSplash } from '../installer/write-setup-splash.mjs';
import { loadBrockConfig } from '../load-config.mjs';
import { namePackOutputs } from '../packaging/name-pack-outputs.mjs';
import { preparePackageIcons } from '../packaging/package-icons.mjs';
import {
  BUILDER_CONFIG_FILE, BUILDER_TARGETS, COMMENT_LINE, NOTES_DIR, PACKED_NOTES, RELEASE_DIR, UNPACKED_DIRS, VELOPACK_OUT,
} from '../packaging/packaging.constants.mjs';
import { portableZipOf, velopackIconOf } from '../packaging/app-packaging.mjs';
import { builderEnv } from '../packaging/builder-env.mjs';
import { artifactPrefixOf, releaseNames } from '../packaging/release-names.mjs';
import { runVpk } from '../packaging/run-vpk.mjs';
import { shipInstaller } from '../packaging/ship-installer.mjs';
import { vpkPackArgs } from '../packaging/vpk-args.mjs';
import { writePortableZip } from '../packaging/write-portable-zip.mjs';
import { appShape } from '../platforms/server/app-shape.mjs';
import { resolveBin, runInherit } from '../run.mjs';
import { findWorkspaceRoot } from '../workspace.mjs';
import { runBuild } from './build.mjs';
import { runServer } from './server.mjs';

/**
 * @param {string} rootDir
 * @param {string} version
 * @returns {string | null} the note without its comment lines, from the app root
 */
const releaseNotesFor = (rootDir, version) => {
  const roots = [rootDir, findWorkspaceRoot(rootDir)].filter(Boolean);
  const found = roots.map((dir) => join(dir, NOTES_DIR, `v${version}.md`)).find((file) => existsSync(file));
  if (!found) return null;
  const body = readFileSync(found, 'utf8').replace(/\r\n/g, '\n').split('\n').filter((line) => !COMMENT_LINE.test(line)).join('\n').trim();
  mkdirSync(join(rootDir, RELEASE_DIR), { recursive: true });
  writeFileSync(join(rootDir, PACKED_NOTES), `${body}\n`, 'utf8');
  return PACKED_NOTES;
};

/**
 * @param {string} rootDir
 * @param {string} platform
 */
const runBuilder = (rootDir, platform) => runInherit(
  process.execPath,
  [resolveBin(rootDir, 'electron-builder'), ...BUILDER_TARGETS[platform], '--publish', 'never', '--config', BUILDER_CONFIG_FILE],
  { cwd: rootDir, env: builderEnv(process.env) },
);

/**
 * @param {string} rootDir
 * @param {import('../config.mjs').BrockConfig} config
 * @param {string} platform
 * @returns {Promise<number>} electron-builder's exit code, or 1 when an icon is missing
 */
const runBuilderWithIcons = (rootDir, config, platform) => {
  const problem = preparePackageIcons(rootDir, config, platform);
  if (!problem) return runBuilder(rootDir, platform);
  console.error(`brock package: ${problem}`);
  return Promise.resolve(1);
};

/**
 * @param {string} rootDir
 * @param {import('../installer/installer-inputs.mjs').InstallerInputs | null} inputs
 */
const windowsExtras = (rootDir, inputs) =>
  (inputs ? { splash: writeSetupSplash(rootDir, inputs), accent: inputs.colours.accent, installer: inputs.config.installer } : {});

/**
 * @param {{ rootDir: string, platform: string, product: object, version: string, packaging?: object }} app
 * @param {{ full: boolean, channel: string | null }} opts
 * @returns {Promise<number>}
 */
const packVelopack = async ({ rootDir, platform, product, version, packaging }, { full, channel }) => {
  const inputs = platform === 'win32' ? await installerInputs(rootDir, product) : null;
  const icon = velopackIconOf(packaging?.velopackIcons, platform);
  const extras = { ...windowsExtras(rootDir, inputs), notes: releaseNotesFor(rootDir, version), channel, full, icon };
  const packDir = join(RELEASE_DIR, UNPACKED_DIRS[platform]);
  const code = await runVpk(rootDir, vpkPackArgs({ product, version, platform, packDir, outputDir: VELOPACK_OUT, extras }));
  if (code !== 0) return code;
  const naming = { id: product.id, prefix: artifactPrefixOf(product), platform, channel, full };
  const named = namePackOutputs(join(rootDir, VELOPACK_OUT), naming);
  console.log(`brock package: packed ${version}${channel ? ` (${channel})` : ''} into ${VELOPACK_OUT}: the update package${named.length ? `, ${named.join(', ')}` : ''}`);
  if (inputs) await shipInstaller(rootDir, inputs, { outDir: VELOPACK_OUT, version });
  if (platform !== 'win32' || !portableZipOf(packaging?.portableZip)) return 0;
  return writePortableZip(rootDir, { packDir, outputDir: VELOPACK_OUT, name: releaseNames(naming.prefix).portable });
};

/**
 * @param {{ rootDir: string, full?: boolean, channel?: string, renderInstaller?: boolean, passthrough?: string[]}} ctx
 * @returns {Promise<number>} exit code
 */
const packageDesktop = async ({ rootDir, full = false, channel, renderInstaller, passthrough = [] }) => {
  const platform = process.platform;
  if (!BUILDER_TARGETS[platform]) throw new Error(`brock package does not know how to package on ${platform}`);
  const config = await loadBrockConfig(rootDir);
  const { product } = config;
  if (renderInstaller) return renderInstallerPreview(rootDir, product);
  const version = JSON.parse(readFileSync(join(rootDir, 'package.json'), 'utf8')).version;
  const built = await runBuild({ rootDir, passthrough });
  if (built !== 0) return built;
  const packaged = await runBuilderWithIcons(rootDir, config, platform);
  if (packaged !== 0 || !UNPACKED_DIRS[platform]) return packaged;
  return packVelopack({ rootDir, platform, product, version, packaging: config.packaging }, { full, channel: channel ?? product.updateChannel ?? null });
};

/**
 * @param {{ rootDir: string, full?: boolean, channel?: string, renderInstaller?: boolean, arch?: string, deb?: boolean, passthrough?: string[]}} ctx
 * @returns {Promise<number>} exit code
 */
const runPackage = (ctx) =>
  (appShape(ctx.rootDir).windowless ? runServer({ rootDir: ctx.rootDir, args: ['package'], arch: ctx.arch, deb: ctx.deb }) : packageDesktop(ctx));

export { runPackage };
