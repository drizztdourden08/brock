/* @layer renderer-shell @kind logic */
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { controlSources } from '../app/control-sources';

const reviewText = (value: Text): string => controlSources.get().text(value);

export { reviewText };
