/* @layer renderer-shell @kind logic */
import { archipeliaOf } from '../game/archipelia-of';
import { assetUrlOf } from '../game/asset-url-of';
import { bundlePathOf } from './world-package.constants';

const worldBundleFor = async (apVersion: string): Promise<Record<string, unknown> | null> => {
  try {
    const response = await fetch(assetUrlOf(bundlePathOf(archipeliaOf().archipelia.module, apVersion)));
    if (!response.ok) return null;
    const bundle: unknown = await response.json();
    return typeof bundle === 'object' && bundle !== null && !Array.isArray(bundle) ? (bundle as Record<string, unknown>) : null;
  } catch {
    return null;
  }
};

export { worldBundleFor };
