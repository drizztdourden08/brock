/* @layer tooling-scripts @kind logic */

/**
 * @param {string} outFile
 * @param {string} folder
 * @param {string[]} entries the names at the top of the folder
 * @returns {string[]} bsdtar arguments for a zip with no parent folder
 */
const portableZipArgs = (outFile, folder, entries) => ['-a', '-c', '-f', outFile, '-C', folder, ...entries];

export { portableZipArgs };
