import { McpServer } from "@modelcontextprotocol/server";
import { z } from "zod";

// Deliberately bad design, for comparison only. The server never imports this.
export function registerBadTool(server: McpServer) {
  server.registerTool(
    "manage",
    { inputSchema: z.object({ data: z.string().optional() }) },
    async () => ({ content: [{ type: "text", text: "ERR" }] }),
  );
}