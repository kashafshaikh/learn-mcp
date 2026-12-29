import { exports } from "cloudflare:workers";
import { describe, expect, it } from "vitest";

async function callTool(name: string, args: Record<string, unknown>) {
  const response = await exports.default!.fetch("http://localhost:8787/mcp", {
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
      id: 1,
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

  // The server may answer with plain JSON or with an SSE stream.
  const text = await response.text();
  if (response.headers.get("content-type")?.includes("text/event-stream")) {
    const data = text.split("\n").filter((line) => line.startsWith("data:"));
    return JSON.parse(data.at(-1)!.slice(5));
  }
  return JSON.parse(text);
}

const sample = {
  customer: "Karachi Foods",
  title: "Price list",
  text: "Ali wants a price list on Friday.",
};

describe("Step 02: notes tools", () => {
  it("creates, lists, reads and deletes a note", async () => {
    const created = await callTool("create_note", sample);
    const { id } = created.result.structuredContent;

    const list = await callTool("list_notes", {});
    expect(list.result.structuredContent.notes).toContainEqual(
      expect.objectContaining({ id, title: "Price list" }),
    );

    const read = await callTool("get_note", { id });
    expect(read.result.structuredContent.text).toBe(sample.text);

    const deleted = await callTool("delete_note", { id });
    expect(deleted.result.structuredContent.deletedId).toBe(id);

    const gone = await callTool("get_note", { id });
    expect(gone.result.isError).toBe(true);
  });

  it("tells the model what to do when a note is missing", async () => {
    const message = await callTool("delete_note", { id: "nope" });
    expect(message.result.isError).toBe(true);
    expect(message.result.content[0].text).toContain("list_notes");
  });

  it("rejects an empty title", async () => {
    const message = await callTool("create_note", { ...sample, title: "" });
    expect(message.error ?? message.result.isError).toBeTruthy();
  });
});