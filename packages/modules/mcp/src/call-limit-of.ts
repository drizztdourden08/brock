/* @layer core @kind logic */
import { MCP_TIMEOUT_MS } from './mcp.constants';

const callLimitOf = (declared: number | undefined, fallback: number): number => {
  if (declared === undefined || Number.isNaN(declared)) return fallback;
  return Math.min(Math.max(declared, MCP_TIMEOUT_MS.minCall), MCP_TIMEOUT_MS.maxCall);
};

export { callLimitOf };
