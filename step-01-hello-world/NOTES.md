https://learn-mcp-step-01.kashafshaikh.workers.dev/mcp

# Step 01: Hello World

## Run, test, deploy
- Run locally: `npx wrangler dev`
- Typecheck: `npm run typecheck`
- Test: `npm test`
- Deploy: `npm run deploy`

## Problems and fixes
- AI-written package.json had wrong versions. Fixed by installing with npm.
- wrangler types crashed (access violation). Fixed by installing the Visual C++ Redistributable.
- Tests got 403 "Missing Host header". Fixed by adding the Host header.
- Tests timed out at 5 seconds. Fixed with testTimeout: 60000.
- wrangler login timed out. Fixed by trying the login again.

## Done by hand
- OpenCode kept looking in the wrong folder, so I pasted src/index.ts myself, from code an AI chat wrote.

## Reflection
- I learned how to deploy an MCP server on Cloudflare and connect it to Claude and ChatGPT.
- The hard part was my tests failing with 403 "Missing Host header". Adding the Host line to the request fixed it.
- Next, I will learn on my own how to build my own tool and add login (auth) to my server.