import { exports } from "cloudflare:workers";
import { describe, expect, it } from "vitest";

const MCP_URL = "http://localhost:8787/mcp";

function callTool(name: string, args: Record<string, unknown>, id: number) {
  return exports.default.fetch(MCP_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Host: "localhost:8787",
      Accept: "application/json, text/event-stream",
      "MCP-Protocol-Version": "2026-07-28",
      "Mcp-Method": "tools/call",
      "Mcp-Name": name,
    },
    body: JSON.stringify({
      jsonrpc: "2.0",
      id,
      method: "tools/call",
      params: {
        name,
        arguments: args,
        _meta: {
          "io.modelcontextprotocol/protocolVersion": "2026-07-28",
          "io.modelcontextprotocol/clientInfo": { name: "vitest", version: "1.0.0" },
          "io.modelcontextprotocol/clientCapabilities": {},
        },
      },
    }),
  });
}

// The server may answer with plain JSON or with an SSE stream. Handle both.
async function readJsonRpc(response: Response) {
  const text = await response.text();
  const type = response.headers.get("content-type") ?? "";
  if (type.includes("text/event-stream")) {
    const messages = text
      .split("\n")
      .filter((line) => line.startsWith("data:"))
      .map((line) => JSON.parse(line.slice(5).trim()));
    return messages.at(-1);
  }
  return JSON.parse(text);
}

describe("Step 01: greet and get_time", () => {
  it("greet says hello to the given name", async () => {
    const response = await callTool("greet", { name: "Alice" }, 1);
    expect(response.status).toBe(200);
    const message = await readJsonRpc(response);
    expect(message.id).toBe(1);
    expect(message.result.content[0].text).toBe("Hello, Alice!");
  });

  it("get_time defaults to UTC", async () => {
    const response = await callTool("get_time", {}, 2);
    const message = await readJsonRpc(response);
    expect(message.result.content[0].text).toContain("Current time in UTC");
  });

  it("get_time returns a tool error for a bad timezone", async () => {
    const response = await callTool("get_time", { timezone: "Karachi123" }, 3);
    const message = await readJsonRpc(response);
    expect(message.result.isError).toBe(true);
  });

  it("20 concurrent greet calls each get their own name back", async () => {
    const names = Array.from({ length: 20 }, (_, i) => `User${i + 1}`);
    const responses = await Promise.all(
      names.map((name, i) => callTool("greet", { name }, i + 1)),
    );
    const messages = await Promise.all(responses.map(readJsonRpc));

    messages.forEach((message, i) => {
      expect(message.id).toBe(i + 1);
      expect(message.result.content[0].text).toBe(`Hello, ${names[i]}!`);
    });
  });
});