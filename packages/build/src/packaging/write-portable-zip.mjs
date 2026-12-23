/* @layer tooling-scripts @kind logic */
import { readdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { runInherit } from '../run.mjs';
import { SYSTEM_TAR } from './packaging.constants.mjs';
import { portableZipArgs } from './portable-zip-args.mjs';

/**
 * @param {string} rootDir
 * @param {{ packDir: string, outputDir: string, name: string }} zip folders from the app folder
 * @returns {Promise<number>} the exit code of the Windows tar, which writes zip files
 */
const writePortableZip = async (rootDir, { packDir, outputDir, name }) => {
  const outFile = join(rootDir, outputDir, name);
  const folder = join(rootDir, packDir);
  rmSync(outFile, { force: true });
  const tar = join(process.env.SystemRoot ?? 'C:\\Windows', ...SYSTEM_TAR);
  const code = await runInherit(tar, portableZipArgs(outFile, folder, readdirSync(folder)), { cwd: rootDir });
  if (code === 0) console.log(`brock package: wrote ${name} into ${outputDir}`);
  return code;
};

export { writePortableZip };
