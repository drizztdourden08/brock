/* @layer core @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { parseServerPackets } from '../handshake/parse-server-packets';
import type { ArchipelagoSocket } from '../protocol/socket.type';
import { createBrowserSocket } from '../socket/browser-socket';
import { PROBE_TIMEOUT_MS } from './probe.constants';
import { noAnswerReason } from './no-answer-reason';
import type { AttemptResult } from './probe-attempt.type';
import { createProbeReader } from './probe-reader';
import type { ProbeConfig, ProbeResult } from './probe.type';

const closeQuietly = (socket: ArchipelagoSocket): void => {
  try {
    socket.close();
  } catch {
    return undefined;
  }
};

const probeOnce = (url: string, config: ProbeConfig): Promise<AttemptResult> =>
  new Promise((resolve) => {
    const { createSocket = createBrowserSocket } = config;
    let settled = false;
    let opened = false;
    let timer: ReturnType<typeof setTimeout> | null = null;
    let socket: ArchipelagoSocket;
    const reader = createProbeReader(url, config, (packet) => socket.send(JSON.stringify([packet])));

    const finish = (result: ProbeResult): void => {
      if (settled) return;
      settled = true;
      if (timer != null) clearTimeout(timer);
      closeQuietly(socket);
      resolve({ result, opened });
    };

    try {
      socket = createSocket(url);
    } catch (error) {
      const detail = error instanceof Error ? error.message : String(error);
      resolve({ result: { ok: false, reason: msg('randomizer:probe.invalid-url', { detail }) }, opened });
      return;
    }
    timer = setTimeout(() => finish({ ok: false, reason: noAnswerReason('timed-out', reader.askedSlot) }), PROBE_TIMEOUT_MS);

    socket.onOpen(() => {
      opened = true;
    });
    socket.onMessage((text) => {
      for (const packet of parseServerPackets(text)) {
        opened = true;
        const result = reader.read(packet);
        if (result !== null) finish(result);
      }
    });
    socket.onClose(() => finish({ ok: false, reason: noAnswerReason('closed', reader.askedSlot) }));
  });

export { probeOnce };
