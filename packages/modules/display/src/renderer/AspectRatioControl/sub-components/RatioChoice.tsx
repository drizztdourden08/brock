/* @layer renderer-shell @kind component */
import { SettingsRow } from '@drizztdourden08/tessera/composites';
import type { SettingsDescription } from '@drizztdourden08/tessera/composites';
import type { RatioChoiceProps } from '../AspectRatioControl.type';

const RatioChoice = (props: RatioChoiceProps) => {
  const { id, title, description, value, options, disabled, onChange } = props;
  const about: SettingsDescription = description === undefined ? { noDescription: true } : { description };
  return (
    <SettingsRow
      id={id}
      title={title}
      {...about}
      className="aspect-ratio-control__choice"
      disabled={disabled}
      input={{ kind: 'segmented', value, options, onChange }}
    />
  );
};

export { RatioChoice };
