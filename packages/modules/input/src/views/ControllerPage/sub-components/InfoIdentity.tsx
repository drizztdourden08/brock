/* @layer renderer-components @kind component */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { useText } from '@drizztdourden08/brock-react';
import { Box, Image, Text } from '@drizztdourden08/tessera/primitives';
import type { BoxProps } from '../ControllerPage.type';

const InfoIdentity = ({ page }: BoxProps) => {
  const { name, brandIcon, entry } = page;
  const text = useText();
  const family = entry.family ?? text(msg('input:controller.identityFamilyUnknown'));
  const type = entry.sdlType ?? text(msg('input:controller.identityTypeUnknown'));
  return (
    <Box className="controller-page__identity">
      {brandIcon && <Image src={brandIcon} alt="" draggable={false} className="controller-page__brand" />}
      <Box className="controller-page__title">
        <Text className="controller-page__name">{name}</Text>
        <Text className="controller-page__sub">{text(msg('input:controller.identity', { family, type }))}</Text>
      </Box>
    </Box>
  );
};

export { InfoIdentity };
