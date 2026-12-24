/* @layer renderer-shell @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Status } from '@drizztdourden08/tessera/primitives';
import { useMsuStudioGame } from '../game/useMsuStudioGame';
import { roleInfo } from './behavior/role-info';
import type { SoundBadgesProps } from './SoundBadges.type';

const SoundBadges = (props: SoundBadgesProps) => {
  const { row, chipAudible } = props;
  const t = useT();
  const { layerCount, role, unreachable } = row;
  const game = useMsuStudioGame<never, never>();
  const replaced = layerCount > 0;
  const info = role === null ? null : roleInfo(game, role);

  return (
    <>
      {info !== null && (
        <Status tone="neutral" title={info.hint}>{info.label}</Status>
      )}
      {unreachable && (
        <Status tone="warning" title={t('msu:ui.unreachableTitle')}>
          {t('msu:sounds.neverRaised')}
        </Status>
      )}

      <Status tone={replaced ? 'success' : 'neutral'}>{replaced ? t('msu:sounds.replaced') : t('msu:sounds.native')}</Status>
      {layerCount > 1 && <Status tone="neutral">{t('msu:sounds.layers', { count: layerCount })}</Status>}
      {chipAudible === false && !replaced && <Status tone="neutral">{t('msu:debugger.silent')}</Status>}
    </>
  );
};

export { SoundBadges };
