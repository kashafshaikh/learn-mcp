# Step 00: Readiness Check Notes

## Tool versions
- node v24.24.0 (replaced v25.2.1, because the bootcamp needs Node 24 LTS)
- npm 11.21.3
- git 2.48.1.windows.1
- wrangler 4.172.1

## Results
| Check | Passed? | What I read |
| --- | --- | --- |
| 1. Git and GitHub | Yes (commit, tag step-00-done and push done, both visible on my fork) | |
| 2. The terminal | Yes | |
| 3. Reading TypeScript | Yes (needed help understanding `!res.ok` on a 404) | |
| 4. HTTP, JSON and APIs | Yes | |
| 5. SQL basics | Yes | |
| 6. Keeping secrets safe | Yes, after reading the book sections | 14.7, 17.8, F0, F1, F6 |
| 7. Working with Claude in a project | Yes, free route (see below) | |

## Free route (zero cost)
- Agent: OpenCode 1.19.6 with the free model Nemotron 3.5 Lightning Free (checked December 2026)
- A Claude project with a local folder needs a paid plan, so I used OpenCode in Plan mode instead
- The agent said "all seven checks should pass". That was its guess, not proof, so I did every check myself
- At first OpenCode created a file without asking me. I set `edit` and `bash` to `ask` in my global OpenCode config. After that it asked before creating a file, and git log shows no commit made by the AI

## Reflection
1. What I learned: Environment variables only stay in the terminal window where I set them, secrets never go in git, and an AI saying "it works" is not proof.
2. What was hard and how I got past it: Node 25 was the wrong version, so I installed Node 24, and OpenCode created a file without asking until I set its permissions to ask.
3. What I will learn next on my own: I will start Step 01 and build my first MCP server on Cloudflare Workers, and practice keeping keys in .dev.vars.