/* @layer electron-main @kind logic */
import { BridgeError } from '@drizztdourden08/brock-electron/main';
import { MCP_ERROR } from '../mcp.constants';

const callFailure = (name: string, error: unknown): BridgeError => {
  if (error instanceof BridgeError) return error;
  if (error instanceof DOMException && error.name === 'TimeoutError') {
    return new BridgeError(`${name} timed out.`, { code: MCP_ERROR.timeout });
  }
  const reason = error instanceof Error ? error.message : String(error);
  return new BridgeError(`${name} failed: ${reason}`, { code: MCP_ERROR.failed });
};

export { callFailure };
