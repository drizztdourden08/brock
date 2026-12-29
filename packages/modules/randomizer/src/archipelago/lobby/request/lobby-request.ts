/* @layer core @kind logic */
import { PROTOCOL_NAME, PROTOCOL_VERSION } from '@drizztdourden08/archipelia-lobby-protocol';
import type { DecodeOutcome, PlayClientMessage, PlayServerMessage, ProtocolMessage } from '@drizztdourden08/archipelia-lobby-protocol';
import { createBrowserSocket } from '../../socket/browser-socket';
import { closedEarly, connectionFailed, failureOfError, timedOut } from '../failure';
import { openWireLink } from '../link/open-wire-link';
import { INFO_TIMEOUT_MS } from '../lobby.constants';
import type { LobbyRequestSpec } from './lobby-request.type';

const lobbyRequest = <R, In extends ProtocolMessage | PlayServerMessage = ProtocolMessage>(spec: LobbyRequestSpec<R, In>): Promise<R> =>
  new Promise((resolve) => {
    const { server, deps, build, pick, failed, version = PROTOCOL_VERSION } = spec;
    let done = false;
    const settle = (result: R): void => {
      if (done) return;
      done = true;
      clearTimeout(timer);
      link.close();
      resolve(result);
    };
    const resultOf = (outcome: DecodeOutcome): R | null => {
      if (!outcome.ok || !outcome.known) return null;
      const { message } = outcome;
      return message.type === 'error' ? failed(failureOfError(message)) : pick(message as In);
    };
    const link = openWireLink<ProtocolMessage | PlayClientMessage>(server, deps.createSocket ?? createBrowserSocket, {
      onOpen: () => {
        link.send(build(link.nextSeq(), { name: PROTOCOL_NAME, versions: deps.protocolVersions ?? [version] }));
      },
      onMessage: (outcome) => {
        const result = resultOf(outcome);
        if (result !== null) settle(result);
      },
      onClose: (opened) => settle(failed(opened ? closedEarly() : connectionFailed(server))),
    }, version);
    const timer = setTimeout(() => settle(failed(timedOut())), deps.timeoutMs ?? INFO_TIMEOUT_MS);
  });

export { lobbyRequest };
