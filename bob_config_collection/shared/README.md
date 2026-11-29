# Shared Blocks

Text that must be identical in several skills or modes lives here once and is
expanded into those files by `bob_config_collection/code/src/tools/shared-blocks.js`.

| Fragment | Expanded into |
|---|---|
| `skill-context-efficiency.md` | `## Context Efficiency & Task Handoff` in every `skills/*/SKILL.md` and `templates/SKILL.md` |
| `skill-evidence-and-confidence.md` | `## Evidence & Confidence` in every review skill and `templates/SKILL.md` |
| `mode-context-efficiency.txt` | `CONTEXT EFFICIENCY, PARALLEL SUBTASKS & TASK HANDOFF:` in every `modes/*/*-mode.yaml` |
| `mode-review-evidence.txt` | `EVIDENCE, CONFIDENCE & READ-ONLY OUTPUT:` in every review mode |

The exact file lists are in [`blocks.json`](blocks.json).

```bash
cd bob_config_collection/code
npm run shared:apply    # rewrite the generated sections from the fragments
npm run shared:check    # exit 1 if a skill or mode differs from its fragment
npm run sync:template   # runs shared:apply, then updates the template's .bob/
```

The generated sections stay inline, so every skill and mode file remains
self-contained for Bob and for the importer extension. This folder is not
installed into workspaces.
