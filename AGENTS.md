# AI Agents Configuration — Review & SDD Expert Bob

## Workspace Constraint

This template is the IBM Bob workspace root.
Repositories to review must be cloned under `repos/` before referencing them in any prompt.
Never open a sub-repository as the workspace root.

## Mode Routing

| Intent | Mode |
|---|---|
| Multi-domain or orchestrated architecture review | `arch-review` |
| Security, threat modeling, OWASP, STRIDE | `security-review` |
| Performance, capacity, scaling, caching | `scalability-review` |
| Design patterns, anti-patterns, SOLID, API design | `patterns-review` |
| Technical debt, code complexity, refactoring | `maintainability-review` |
| ADRs, diagrams, API docs, license, content provenance | `documentation-review` |
| Mermaid diagram readability (review, authoring, refactoring) | `documentation-review` with `.bob/skills/sdd-mermaid-diagram-readability/SKILL.md` |
| 12-factor / cloud-native readiness | `twelve-factor-review` |
| Business goals, quality attributes, stakeholder alignment | `business-alignment-review` |
| Requirements, specifications, prompt engineering, traceability | `sdd` |
| Task outside all existing mode scopes | `config-gap-detector` |
| Convert todos, findings, or specs into GitHub issues | `github-issue-generator` |

Multi-area requests → prefer `arch-review`; it orchestrates across all review skills.
Unclear scope or SDLC phase → apply the Grill Me pattern from `.bob/skills/sdd-sdlc-discovery-gap-analysis/SKILL.md` first.

## Hard Rules

1. **Read the skill file before producing findings.** Skills live in `.bob/skills/`; each mode's `customInstructions` names the required file. Every finding cites `path:line` evidence and a confidence label (`Verified`, `Inferred`, `Assumed`); never invent metrics or estimates. Review modes write only `task-handoff.md` and reports under `reviews/`.
2. **Traceability runs through GitHub issues, Markdown, and code only.** Do not imply support for external ALM or proprietary trackers.
3. **Unknown domain → escalate.** Switch to `config-gap-detector`, state the gap, and wait for user approval before proposing a new mode or skill.
4. **Small context, parallel subtasks, task handoff.** If `task-handoff.md` exists (workspace root or `repos/<name>/`), read it first and resume from it. Load only needed skills and file ranges, delegate independent work as `new_task` subtasks that return compact summaries, and write `task-handoff.md` when work outgrows one context. Every mode's `customInstructions` and every skill's "Context Efficiency & Task Handoff" section carry the details.
