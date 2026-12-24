/* @layer renderer-shell @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { useEffect, useRef, useState } from 'react';
import { Box, ProgressBar, Text } from '@drizztdourden08/tessera/primitives';
import { clock } from './clock';
import type { FilePlayerProps } from './FilePlayer.type';
import './FilePlayer.css';

const FilePlayer = (props: FilePlayerProps) => {
  const { audition } = props;
  const t = useT();
  const [position, setPosition] = useState(0);
  const frame = useRef(0);

  useEffect(() => {
    const tick = (): void => {
      setPosition(audition.positionSeconds());
      frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame.current);
  }, [audition]);

  const { durationSeconds, loopSeconds } = audition;

  return (
    <Box className="msu-file-player">
      <ProgressBar
        value={position}
        max={Math.max(0.001, durationSeconds)}
        secondaryValue={loopSeconds ?? undefined}
        live
      />
      <Text className="msu-file-player__clock">
        {loopSeconds === null
          ? `${clock(position)} / ${clock(durationSeconds)}`
          : t('msu:audition.repeats', { position: clock(position), duration: clock(durationSeconds), loop: clock(loopSeconds) })}
      </Text>
    </Box>
  );
};

export { FilePlayer };
