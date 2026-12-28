/* @layer electron-main @kind logic */
const isCiHost = (env: NodeJS.ProcessEnv = process.env): boolean => !['', 'false', '0'].includes(env.CI ?? '');

export { isCiHost };
