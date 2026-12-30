https://learn-mcp-step-02.kashafshaikh.workers.dev/mcp

# Step 02: Designing Good Tools

A small notes server so Stockroom's sales reps can save notes about their customers, find them again and delete the ones they don't need. Notes are stored in Workers KV.

## Run, test, deploy
- Run locally: `npm run dev`
- Typecheck: `npm run typecheck`
- Test: `npm test`
- Deploy: `npm run deploy`

## Tool selection test
- Claude: 5 prompts, the right tool was used.
- ChatGPT: 1 prompt (save and list), the note was saved and listed.

## Problems and fixes
- Typecheck said NOTES did not exist. tsconfig.json was reading the old types file. Removing it fixed it.
- git push was rejected because GitHub had newer commits. git pull, then push, fixed it.

## Done by hand
- I set up the project, ran the commands, deployed the server and tested it in Claude and ChatGPT myself. The code was written by an AI chat and I pasted it in.

## Reflection
- I learned how AI chooses the right tool by reading its name and description. I also learned that notes are stored in Workers KV.
- The most difficult part was fixing the typecheck error because NOTES was not found. I fixed it by removing the old types file from `tsconfig.json`.
- Next, I will independently learn how to add authentication to my server so that only authorized users can view or delete their notes.