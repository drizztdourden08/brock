/* @layer core @kind types */
type I18nFallback = 'system' | 'base';

type I18nModuleOptions = {
  readonly base?: string;
  readonly draft?: readonly string[];
  readonly dynamicKeys?: readonly string[];
  readonly fallback?: I18nFallback;
};

type I18nState = {
  readonly locale: string;
  readonly preference: string | null;
  readonly selection: string;
  readonly system: string;
  readonly offered: readonly string[];
};

type I18nStateListener = (state: I18nState) => void;

interface I18nApi {
  get: () => Promise<I18nState>;
  set: (preference: string | null) => Promise<I18nState>;
  onChanged: (listener: I18nStateListener) => () => void;
}

export type { I18nApi, I18nFallback, I18nModuleOptions, I18nState, I18nStateListener };
