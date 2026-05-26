import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

// ─── Create the server ────────────────────────────────────────────────────────

const server = new McpServer({
  name: "mcp-starter",
  version: "1.0.0",
});

// ─── Tool 1: Echo ─────────────────────────────────────────────────────────────
// The simplest possible tool — great for verifying your server is working.

server.registerTool(
  "echo",
  {
    title: "Echo",
    description: "Repeats a message back to you. Use this to verify the server is running.",
    inputSchema: { message: z.string().describe("The message to echo back") },
  },
  async ({ message }) => ({
    content: [{ type: "text", text: `Echo: ${message}` }],
  })
);

// ─── Tool 2: Word count ───────────────────────────────────────────────────────
// A slightly more useful tool. Shows how to return structured info as text.

server.registerTool(
  "word_count",
  {
    title: "Word count",
    description: "Counts the words, characters, and lines in a piece of text.",
    inputSchema: { text: z.string().describe("The text to analyse") },
  },
  async ({ text }) => {
    const words = text.trim().split(/\s+/).filter(Boolean).length;
    const chars = text.length;
    const lines = text.split("\n").length;

    return {
      content: [
        {
          type: "text",
          text: `Words: ${words}\nCharacters: ${chars}\nLines: ${lines}`,
        },
      ],
    };
  }
);

// ─── Tool 3: Unit converter ───────────────────────────────────────────────────
// Shows how to use Zod enums to constrain inputs — good pattern to know.

const Unit = z.enum(["km", "miles", "meters", "feet"]);
type Unit = z.infer<typeof Unit>;

const toMeters: Record<Unit, number> = {
  km: 1000,
  miles: 1609.344,
  meters: 1,
  feet: 0.3048,
};

server.registerTool(
  "convert_distance",
  {
    title: "Convert distance",
    description: "Converts a distance value between units (km, miles, meters, feet).",
    inputSchema: {
      value: z.number().describe("The numeric value to convert"),
      from: Unit.describe("The unit to convert from"),
      to: Unit.describe("The unit to convert to"),
    },
  },
  async ({ value, from, to }) => {
    const inMeters = value * toMeters[from];
    const result = inMeters / toMeters[to];

    return {
      content: [
        {
          type: "text",
          text: `${value} ${from} = ${result.toFixed(4)} ${to}`,
        },
      ],
    };
  }
);

// ─── Start the server ─────────────────────────────────────────────────────────

const transport = new StdioServerTransport();
await server.connect(transport);
