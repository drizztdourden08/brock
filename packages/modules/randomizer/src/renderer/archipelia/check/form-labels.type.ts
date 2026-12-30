/* @layer renderer-shell @kind types */
import type { Text } from '@drizztdourden08/brock-core/i18n';

type FormLabels = { game: string; shortName: string; unreachableText?(server: string): Text | null };

export type { FormLabels };
