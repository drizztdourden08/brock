/* @layer renderer-shell @kind barrel */
import '../augment';
import type { RendererModule } from '@drizztdourden08/brock-react';
import { answerBootTask } from './answer-boot-task';
import { mcpLayer } from './mcp-layer';

const mcpRenderer: RendererModule = {
  id: 'mcp',
  messages: [mcpLayer],
  bootTasks: [answerBootTask],
};

export default mcpRenderer;
export { mcpRenderer };
export { mcpTools } from './mcp-tools';
export { useMcpTools } from './useMcpTools';
export type { McpToolDef, McpToolResult, McpToolInfo, McpArgs, McpCallContext } from '../mcp.type';
