# mcp-starter

A minimal MCP server scaffold in TypeScript. Three working tools to get you started.

## Setup

```bash
npm install
npm run build
```

## Test with MCP Inspector

```bash
npm run inspect
```

This opens a browser UI where you can call your tools directly — no Claude needed yet.


## Tools included

| Tool | What it does |
|---|---|
| `echo` | Repeats a message back — sanity check tool |
| `word_count` | Counts words, chars, and lines in text |
| `convert_distance` | Converts between km, miles, meters, feet |

## Adding a new tool

Copy this pattern into `src/index.ts`:

```typescript
server.registerTool(
  "tool_name",
  "Description Claude uses to decide when to call this tool.",
  { param: z.string().describe("What this param is for") },
  async ({ param }) => ({
    content: [{ type: "text", text: `Your result here` }],
  })
);
```
