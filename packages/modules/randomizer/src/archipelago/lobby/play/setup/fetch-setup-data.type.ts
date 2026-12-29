/* @layer core @kind types */
type FetchedSetupData = { data: Uint8Array | null; problem: null } | { data: null; problem: string };

export type { FetchedSetupData };
