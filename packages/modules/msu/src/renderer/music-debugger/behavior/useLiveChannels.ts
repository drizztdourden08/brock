/* @layer renderer-shell @kind hook */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import { useT } from '@drizztdourden08/brock-react';
import { useEffect, useMemo, useState } from 'react';
import { isMsuSessionActive, msuChannelReport } from '../../../msu-session';
import type { MsuDebugChannels } from '../../game/msu-debug-channels.type';
import { createPreviewReportStore } from '../../preview-report';
import { DEFAULT_SLOTS } from './live-channels.constants';
import type { LiveChannel } from '../MusicDebuggerWidget.type';

const programDetail = (id: number, overlappingSets: number, t: I18n['t']): string =>
  (overlappingSets > 1
    ? t('msu:debugger.programOverlapping', { id: id.toString(16), count: overlappingSets })
    : t('msu:debugger.program', { id: id.toString(16) }));

const liveChannelsOf = (debug: MsuDebugChannels): LiveChannel[] => debug.channels.map((name) => ({
  name,
  title: debug.titles[name] ?? name,
  slots: debug.layerSlots[name] ?? DEFAULT_SLOTS,
  store: createPreviewReportStore(),
}));

const publishChannel = (channel: LiveChannel, t: I18n['t']): void => {
  const report = msuChannelReport(channel.name);
  channel.store.publish(report === null ? null : {
    key: channel.name,
    elapsedSeconds: report.elapsedSeconds,
    layers: report.layers,
    detail: programDetail(report.id, report.setCount, t),
  });
};

const useLiveChannels = (debug: MsuDebugChannels) => {
  const t = useT();
  const channels = useMemo(() => liveChannelsOf(debug), [debug]);
  const [sessionActive, setSessionActive] = useState(isMsuSessionActive);

  useEffect(() => {
    let frame = 0;
    const poll = (): void => {
      setSessionActive(isMsuSessionActive());
      channels.forEach((channel) => publishChannel(channel, t));
      frame = requestAnimationFrame(poll);
    };
    frame = requestAnimationFrame(poll);
    return () => cancelAnimationFrame(frame);
  }, [channels, t]);

  return { channels, sessionActive };
};

export { useLiveChannels };
