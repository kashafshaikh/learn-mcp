# Bad vs good tool design: delete_note

The bad version is in `src/bad-tool.ts`. The good version is `delete_note` in `src/index.ts`.

| | Bad (`manage`) | Good (`delete_note`) |
| --- | --- | --- |
| Name | Does not say what it does | Says the action and the object |
| Description | None | Says when to use it and how to find the id |
| Input | Optional free text | Required `id` with length limits |
| Annotations | None set | `destructiveHint: true` |
| Errors | `ERR` | Says what went wrong and to call `list_notes` |

## Why the good one should be called correctly more often

The model never reads the code. It chooses a tool from its name, description and schema. With `manage`, it has to guess what the tool does and what to put in `data`. With `delete_note`, the name matches what a user asks for, and the schema tells the model exactly what to send.