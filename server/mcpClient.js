import { fileURLToPath } from "node:url";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";

// Let the SDK handle initialization, message framing and request IDs.
// Start a child only if the agent actually asks for a tool.
export async function callMcpTool(name, args) {
  const client = new Client({ name: "document-chat", version: "1.0.0" });
  const transport = new StdioClientTransport({
    command: process.execPath,
    args: [fileURLToPath(new URL("./mcp-server.js", import.meta.url))],
    env: { SERPAPI_KEY: process.env.SERPAPI_KEY ?? "" },
  });
  try {
    await client.connect(transport);
    const result = await client.callTool({ name, arguments: args });
    if (result.isError) return "Web search unavailable.";
    const text = result.content.find((item) => item.type === "text");
    return text?.text ?? "No search results.";
  } finally {
    await client.close();
  }
}
