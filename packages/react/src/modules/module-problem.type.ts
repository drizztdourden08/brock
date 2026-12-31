/* @layer renderer-shell @kind types */
import type { ScreenTree } from '../screens/conventions/screen-tree.type';
import type { ScreenDef } from '../screens/screen.type';
import type { RendererModule } from './renderer-module.type';

interface ModuleProblem {
  moduleId: string;
  text: string;
}

interface CheckedModules {
  kept: readonly RendererModule[];
  problems: readonly ModuleProblem[];
}

interface ModuleSurroundings {
  screenTree?: ScreenTree;
  screens: readonly ScreenDef[];
}

type OnModuleProblem = (moduleId: string, text: string) => void;

export type { CheckedModules, ModuleProblem, ModuleSurroundings, OnModuleProblem };
