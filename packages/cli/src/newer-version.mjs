/* @layer tooling-scripts @kind logic */
const partsOf = (version) => String(version).split(/[-+]/)[0].split('.').map(Number);

/**
 * @param {string} left
 * @param {string} right
 * @returns {boolean} true when left is a higher release than right
 */
const isNewer = (left, right) => {
  const [a, b] = [partsOf(left), partsOf(right)];
  const at = a.findIndex((part, index) => part !== (b[index] ?? 0));
  return at !== -1 && a[at] > (b[at] ?? 0);
};

export { isNewer };
