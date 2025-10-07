import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { SSEClientTransport } from '@modelcontextprotocol/sdk/client/sse.js';

let mcpClient: Client | null = null;
let isConnecting = false;

export interface MCPTool {
  name: string;
  description?: string;
  inputSchema: Record<string, unknown>;
}

export interface MCPToolResult {
  content: Array<{
    type: string;
    text?: string;
    data?: string;
    mimeType?: string;
  }>;
  isError?: boolean;
}

export async function getMCPClient(): Promise<Client> {
  if (mcpClient) {
    return mcpClient;
  }

  if (isConnecting) {
    // Wait for connection to complete
    await new Promise((resolve) => setTimeout(resolve, 100));
    return getMCPClient();
  }

  isConnecting = true;

  try {
    mcpClient = new Client(
      {
        name: 'stability-client',
        version: '1.0.0',
      },
      {
        capabilities: {},
      }
    );

    // Connect to local MCP server
    const transport = new SSEClientTransport(
      new URL('http://localhost:3020/sse')
    );

    await mcpClient.connect(transport);
    isConnecting = false;

    return mcpClient;
  } catch (error) {
    isConnecting = false;
    mcpClient = null;
    throw new Error(`Failed to connect to MCP server: ${error}`);
  }
}

export async function listStabilityTools(): Promise<MCPTool[]> {
  try {
    const client = await getMCPClient();
    const result = await client.listTools();
    return result.tools as MCPTool[];
  } catch (error) {
    console.error('Error listing MCP tools:', error);
    throw error;
  }
}

export async function callStabilityTool(
  toolName: string,
  args: Record<string, unknown>
): Promise<MCPToolResult> {
  try {
    const client = await getMCPClient();
    const result = await client.callTool({
      name: toolName,
      arguments: args,
    });
    return result as MCPToolResult;
  } catch (error) {
    console.error(`Error calling MCP tool ${toolName}:`, error);
    throw error;
  }
}

export async function disconnectMCPClient(): Promise<void> {
  if (mcpClient) {
    await mcpClient.close();
    mcpClient = null;
  }
}

// Helper function to extract image URI from MCP result
export function extractImageUri(result: MCPToolResult): string | null {
  if (result.isError) {
    throw new Error('MCP tool returned an error');
  }

  for (const content of result.content) {
    if (content.type === 'text' && content.text) {
      // Check if it's a file URI
      if (content.text.startsWith('file://') || content.text.startsWith('http')) {
        return content.text;
      }
    }
    if (content.type === 'resource' && content.text) {
      return content.text;
    }
  }

  return null;
}
