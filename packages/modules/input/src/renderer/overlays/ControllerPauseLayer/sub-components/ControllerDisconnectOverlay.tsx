/* @layer renderer-shell @kind component */
import type { ReactNode } from 'react';
import { msg } from '@drizztdourden08/brock-core/i18n';
import { Trans, useText } from '@drizztdourden08/brock-react';
import { Box, Icon, Text } from '@drizztdourden08/tessera/primitives';
import type { ControllerDisconnectOverlayProps } from './ControllerDisconnectOverlay.type';
import './ControllerDisconnectOverlay.css';

const ControllerDisconnectOverlay = (props: ControllerDisconnectOverlayProps) => {
  const { controllerName, canSwitchProfile, onResume, resumeGlyph, prevGlyph, nextGlyph } = props;
  const text = useText();
  const tags = { strong: (chunks: readonly ReactNode[]) => <Text as="strong">{chunks}</Text> };
  const showSwitch = canSwitchProfile && prevGlyph != null && nextGlyph != null;

  return (
    <Box className="controller-disconnect-overlay" onDoubleClick={onResume}>
      <Box className="controller-disconnect-overlay__card">
        <Box className="controller-disconnect-overlay__icon">
          <Icon name="gamepad-2" />
        </Box>
        <Text as="h2" className="controller-disconnect-overlay__title">{text(msg('input:pause.title'))}</Text>
        <Text as="p" className="controller-disconnect-overlay__message">
          <Trans k="input:pause.notConnected" values={{ name: controllerName }} tags={tags} />
        </Text>
        <Box className="controller-disconnect-overlay__actions">
          <Text as="p">{text(msg('input:pause.reconnect'))}</Text>
          <Box className="controller-disconnect-overlay__option">
            <Text>{text(msg('input:pause.doubleClick'))}</Text>
          </Box>
          {resumeGlyph != null && (
            <Box className="controller-disconnect-overlay__option">
              {resumeGlyph}
              <Text>{text(msg('input:pause.resume'))}</Text>
            </Box>
          )}
          {showSwitch && (
            <Box className="controller-disconnect-overlay__option">
              {prevGlyph}{nextGlyph}
              <Text>{text(msg('input:pause.switchProfile'))}</Text>
            </Box>
          )}
        </Box>
      </Box>
    </Box>
  );
};

export { ControllerDisconnectOverlay };
