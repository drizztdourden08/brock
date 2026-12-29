/* @layer core @kind test */
import { createMemoryPair } from '@drizztdourden08/archipelia-lobby-protocol/testing';
import type { RaceServer } from '@drizztdourden08/archipelia-lobby-protocol/testing';
import type { ArchipelagoSocket } from '../src/archipelago/protocol/socket.type';

type Json = { type: string; [key: string]: unknown };

type Hooks = {
  intercept?: (message: Json, inject: (reply: Json) => void) => boolean;
  rewrite?: (message: Json) => Json;
};

type Line = { sent: Json[]; inject: (message: Json) => void; drop: () => void };

const createRaceSockets = (server: RaceServer, hooks: Hooks = {}) => {
  const lines: Line[] = [];
  const createSocket = (): ArchipelagoSocket => {
    const [client, serverEnd] = createMemoryPair();
    server.attach(serverEnd);
    let onOpen: () => void = () => undefined;
    let onMessage: (text: string) => void = () => undefined;
    let onClose: (code: number) => void = () => undefined;
    let dropped = false;
    const line: Line = {
      sent: [],
      inject: (message) => queueMicrotask(() => onMessage(JSON.stringify(message))),
      drop: () => {
        dropped = true;
        client.close(1000);
        onClose(1006);
      },
    };
    client.listen((event) => {
      if (dropped) return;
      if (event.kind === 'close') onClose(event.code);
      if (event.kind !== 'text') return;
      const message = JSON.parse(event.text) as Json;
      onMessage(JSON.stringify(hooks.rewrite?.(message) ?? message));
    });
    lines.push(line);
    queueMicrotask(() => onOpen());
    return {
      send: (text) => {
        const message = JSON.parse(text) as Json;
        line.sent.push(message);
        if (hooks.intercept?.(message, line.inject) === true) return;
        client.send(text);
      },
      close: () => client.close(1000),
      onOpen: (handler) => { onOpen = handler; },
      onMessage: (handler) => { onMessage = handler; },
      onClose: (handler) => { onClose = handler; },
    };
  };
  const last = (): Line => {
    const line = lines.at(-1);
    if (line === undefined) throw new Error('no socket was created');
    return line;
  };
  return { createSocket, last, sent: (type: string) => lines.flatMap((line) => line.sent).filter((message) => message.type === type) };
};

export { createRaceSockets };
export type { Hooks, Json };
