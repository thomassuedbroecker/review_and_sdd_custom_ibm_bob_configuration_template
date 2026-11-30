# Review & SDD Expert Bob Configuration

> **⚠️ Community project — not affiliated with or supported by IBM.**
> This is a personal reference implementation and experimental template created
> by Thomas Suedbroecker. It is **not** an official IBM product, not endorsed by
> IBM, and not supported by IBM. IBM Bob is a trademark of IBM Corporation.
> Use this template at your own risk.

Experimental template / personal reference implementation for IBM Bob SDLC workflow configuration.

## Overview

IBM Bob offers powerful out-of-the-box modes tailored to support the entire software development lifecycle. These modes demonstrate how easily you can specialize and optimize IBM Bob for your specific engineering workflows. In this configuration, the setup is optimized from my perspective for architecture review and spec-driven development (SDD).

The **Review & SDD Expert Bob Configuration** transforms IBM Bob into a specialized assistant for architecture reviews and requirements management. By providing custom-tailored modes and reusable skills, this template enables teams to conduct thorough technical evaluations and implement robust, spec-driven development practices. **The modes included in this repository template** are specifically tuned to bridge the gap between initial system architecture design and precise, specification-compliant code generation.

Additionally, the optional **GitHub issue generator** can convert to-do lists into
GitHub issues when you explicitly request it. The repository includes Python scripts
for batch operations and a legacy GitHub MCP configuration for interactive use.
The legacy MCP package is deprecated and should be replaced before production use.
This repository is intended to be used as a template. Create your own GitHub repository from this template, then clone your repository and open its root folder in IBM Bob. This gives you an independent workspace that you can customize and version-control for your own use.

The custom SDD workflow:

![Custom SDD workflow in IBM Bob](./images/custom_sdd_workflow_in_bob.jpg)

Usage example on YouTube:

[![Use IBM Bob with custom Specification Driven Development (SDD) Modes and GitHub Integration](https://img.youtube.com/vi/33zFrqwhKOI/0.jpg)](https://www.youtube.com/watch?v=33zFrqwhKOI)

### 🎬 Video

Watch the video on YouTube for an additional SDD walkthrough:

[![Watch the video on YouTube](https://img.youtube.com/vi/3-VWSwpkjFM/hqdefault.jpg)](https://youtu.be/3-VWSwpkjFM)

📚 **[View Full Documentation](./.bob/documentation/README-ARCHITECTURE-REVIEW.md)**

🧩 **[Generate the VS Code extension (.vsix)](./bob_config_collection/code/README.md#generate-the-extension-vsix)**: build the **Bob Config Importer (Community)** extension to install modes and skills into other Bob workspaces

⬇️ **[Download a prebuilt .vsix](./bob_config_collection/code/README.md#download-a-prebuilt-version)** from the [GitHub Releases](https://github.com/thomassuedbroecker/review_and_sdd_custom_ibm_bob_configuration_template/releases). Use at your own risk: it is provided "AS IS" under the Apache License 2.0, and imported hooks and scripts run code on your machine. See [Disclaimer and license](./bob_config_collection/code/README.md#disclaimer-and-license).

![Bob Config Importer (Community) extension in IBM Bob](./images/custom_extension_in_bob.png)

## Two Ways to Use This Repository

This repository serves two separate purposes. Keep them apart when you
customize it.

| | 1. Out-of-the-box Bob workspace | 2. Reusable configuration repository |
|---|---|---|
| **What** | The ready-to-use configuration in [`.bob/`](./.bob/) (`custom_modes.yaml`, `skills/`, scripts, documentation) | The source collection in [`bob_config_collection/`](./bob_config_collection/) (`modes/<group>/*-mode.yaml`, `skills/<skill>/SKILL.md`) plus the VS Code extension in [`bob_config_collection/code/`](./bob_config_collection/code/) |
| **Who uses it** | You, when you open this repository's root folder in IBM Bob | Any other Bob workspace that installs selected modes or skills with the **Bob Config Importer (Community)** extension |
| **How you get it** | Create a repository from this template and open it in IBM Bob, with no install step | Install the extension and run **Bob Config: Import Modes… / Import Skills… / Import Other Configurations…**. Selections come from the public GitHub repository by default |
| **Where you change it** | Do not edit the overlapping modes and skills directly. They are generated from the collection | Edit here. The collection is the **leading configuration** |

**Rule:** `bob_config_collection/` leads. Every mode in `.bob/custom_modes.yaml`
that also exists in the collection, and every skill that exists in both
`.bob/skills/` and the collection, is replaced by the collection version when
you run the sync:

```bash
cd bob_config_collection/code
npm run sync:template   # update .bob/ from the collection
npm run sync:check      # exit 1 if .bob/ differs from the collection
```

Modes that exist only in `.bob/` (your own additions) are left untouched. Modes
that exist only in the collection (currently `license-impact-analysis`) are not
added to the out-of-the-box workspace. Install them with the extension, or with
`node src/tools/sync-workspace.js --target ../.. --all`.

The sync also covers support files that already exist in `.bob/`: guides,
diagrams, images, scripts, `KNOWLEDGE_SOURCES.md`, `RESOURCE_LICENSES.md`, and
the mode READMEs (`README-ARCHITECTURE-REVIEW.md`, `SDD-README.md`, …). Relative
Markdown links and `SKILLS/…` / `Modes/SDD/…` paths are rewritten for the
installed location, so edit only the collection copy under
`bob_config_collection/modes/review_sdd/`. Text blocks that repeat across skills
and modes (context efficiency, evidence & confidence) come from
[`bob_config_collection/shared/`](./bob_config_collection/shared/); the sync
regenerates them first.

## How It Works

```mermaid
flowchart LR
  accTitle: How a review request flows through modes and skills
  accDescr: A prompt selects a mode, the mode reads its skill files, arch-review fans out one subtask per skill, and findings with evidence are returned or saved under reviews.
  P[User prompt] --> M["Mode<br/>.bob/custom_modes.yaml"]
  M -->|reads first| S["Skill<br/>.bob/skills/*/SKILL.md"]
  M -->|arch-review only| T[One subtask per skill]
  T --> S
  S --> F["Findings<br/>path:line evidence + confidence"]
  F --> R["Report<br/>chat or reviews/*.md"]
  F -.->|too large or unfinished| H[task-handoff.md]
```

- A **mode** is a Bob persona: role, tool permissions (`groups`), and
  instructions. A **skill** is the methodology a mode must read before it
  produces findings: process, checklist, and output format.
- In the YAML sources, modes reference skills as `SKILLS/<skill>/SKILL.md`; the
  sync and the extension rewrite this to `.bob/skills/<skill>/SKILL.md`.
- Review modes are read-only by permission, not only by instruction: their
  `edit` group carries a `fileRegex` that allows only `task-handoff.md` and
  Markdown reports under `reviews/`. The `execute` group stays enabled so that
  reviews can run read-only commands such as `git log` or `npm ls`; treat shell
  access accordingly in untrusted repositories.
- Every review skill has an **Evidence & Confidence** section: each finding
  cites `path:line` evidence and is labelled `Verified`, `Inferred`, or
  `Assumed`. Findings without evidence become open questions, and each report
  ends with a scope and coverage note.

## What This Template Configures in Your IDE

Opening this repository in IBM Bob activates the following. Nothing else is
configured.

| Item | File | What it does | Network access |
|---|---|---|---|
| 11 custom modes | [`.bob/custom_modes.yaml`](./.bob/custom_modes.yaml) | Adds the review, SDD, gap-detector, and issue-generator modes | None of their own |
| 13 skills | [`.bob/skills/`](./.bob/skills/) | Methodology files that the modes read | None |
| GitHub MCP server | [`.bob/mcp.json`](./.bob/mcp.json) | Starts `@modelcontextprotocol/server-github@2025.4.8` with `npx`; uses `GITHUB_PERSONAL_ACCESS_TOKEN` from your environment; no tool is pre-approved | npm registry (download) and GitHub API |
| Task-history export hook | [`.bob/settings.json`](./.bob/settings.json), [`.bob/hooks/export-task-history.mjs`](./.bob/hooks/export-task-history.mjs) | On every Bob `Stop` event, reads the current task from local Bob storage (`~/.bob/db/bob.db`) and writes the full conversation to `task-history/<NN>_<title>/`. Used as evidence by the `ai-regulatory-compliance` skill. Runs only in a trusted workspace | None |
| Bob context exclusions | [`.bobignore`](./.bobignore) | Keeps `.env` out of Bob's context | None |

> 🔒 **Privacy:** `task-history/` exports contain complete conversations,
> including any code or secrets that appeared in a session. The folder is listed
> in [`.gitignore`](./.gitignore) so it is not committed by accident. To turn the
> export off, delete `.bob/settings.json` or remove its `Stop` hook entry. The
> hook is copied unchanged from the
> [custom IBM Bob intro workshop](https://github.com/thomassuedbroecker/custom-ibm-bob-intro-workshop-template).

**Build your own reusable repository:** create a repository from this template,
change or add modes and skills in `bob_config_collection/`, push it to a public
GitHub repository, and point the extension's `bobConfigImporter.githubRepository`
setting at `<owner>/<name>`. You can also package your own extension build with
your collection bundled, see
[Generate the extension (.vsix)](./bob_config_collection/code/README.md#generate-the-extension-vsix).
For everything else, see the
[extension documentation](./bob_config_collection/code/docs/README.md).

## What It Does

- **11 Custom Modes** in `.bob/`: orchestrator review mode, 7 focused review modes, spec-driven development mode, configuration gap detector, and GitHub issue generator. The collection adds a 12th mode, license impact analysis, which you can install with the extension
- **13 Reusable Skills**: architecture review domains, Mermaid diagram readability, SDLC discovery and gap analysis, requirements management, requirements traceability analysis, GitHub issue traceability, and AI regulatory compliance provenance
- **Comprehensive Architecture Reviews**: Conduct multi-dimensional reviews using specialized skills covering security, scalability, patterns, maintainability, and more
- **Spec-Driven Development**: Manage requirements, craft prompts, and maintain traceability throughout the development lifecycle
- **Adaptive Configuration**: Use the Grill Me discovery pattern to clarify SDLC intent, detect gaps, and propose new capabilities based on emerging requirements
- **Modular Skills**: Use individual skills independently or combine them for comprehensive reviews
- **CLI Automation**: Run any review mode non-interactively from a terminal or CI pipeline using the scripts in [`automations/`](./automations/)
- **Reusable Collection + VS Code Extension**: Install selected modes, skills, and supporting configurations from [`bob_config_collection/`](./bob_config_collection/) into any Bob workspace

## Traceability Boundary

Traceability matrices in this template are realized only through GitHub issues,
Markdown documents, and code entries such as requirement comments, commit
references, affected files, and tests. External ALM systems, databases,
spreadsheet-only trackers, or proprietary traceability repositories are not
supported sources of truth unless you add a dedicated integration.

## Why Use It?

- ✅ Ensure consistent, repeatable review methodology across projects
- ✅ Reduce time spent on manual architecture reviews and documentation
- ✅ Catch issues early with comprehensive coverage of architecture concerns
- ✅ Customize easily for organization-specific requirements and standards
- ✅ Integrate seamlessly with existing SDLC processes
- ✅ Scale expertise across teams with reusable skills


## Setup & Installation

### Prerequisites

- IBM Bob installed
- Git installed for the recommended GitHub repository workflow
- Node.js ≥ 18 and npm installed only when using the optional GitHub MCP integration
  or the `automations/` scripts (`nvm` recommended for managing Node.js versions)
- `bob` CLI installed as a Node.js global (`npm install -g @ibm/bob`) only when
  running the `automations/` scripts from the command line or a CI pipeline
- Python 3 and the `requests` package installed only when using the optional
  GitHub issue-management scripts
- A GitHub token configured only when generating GitHub issues

### Recommended: Create Your Own GitHub Repository

1. Select **Use this template** on GitHub and create your own repository.
2. Clone your new repository to your local machine.
3. Open the cloned repository root folder in IBM Bob.
4. The preconfigured modes and skills will appear in IBM Bob's mode selector.

### Alternative: Use a Local Copy

1. Download this repository as a ZIP file.
2. Extract the ZIP file. The extracted folder name depends on the repository
   name and selected branch.
3. Open the extracted repository root folder in IBM Bob.

## Add Repositories for Inspection or Usage

The provided IBM Bob modes are currently configured at project scope. To make
another local repository available to these modes, clone or copy it into the
[`repos/`](./repos/) folder:

```bash
git clone <repository-url> repos/<repository-name>
```

```text
<template-repository-name>/
├── .bob/                      # out-of-the-box Bob configuration (generated from the collection)
├── automations/
├── bob_config_collection/     # leading, reusable modes and skills
│   ├── modes/
│   ├── skills/
│   └── code/                  # VS Code extension: src/, docs/, test/
├── repos/
│   ├── your-application/
│   └── another-repository/
└── README.md
```

Keep the template repository as the IBM Bob workspace root. Add the
repositories that you want to inspect, review, or use as nested folders under
`repos/`.

## Automations

The [`automations/`](./automations/) folder contains Bash scripts that invoke
IBM Bob non-interactively from a terminal or CI pipeline — no IDE required.

| Script | Purpose |
|---|---|
| [`run_arch_review.sh`](./automations/run_arch_review.sh) | Run any review mode against a repo in `repos/` and optionally save the output to a Markdown file |

**Quick start**:

```bash
# 1. Clone the repo you want to review
git clone <repository-url> repos/<repository-name>

# 2. Run a full architecture review (output to terminal)
automations/run_arch_review.sh --repo <repository-name>

# 3. Save a focused security review to a dated file
automations/run_arch_review.sh --repo <repository-name> \
  --mode security-review \
  --out reviews/<repository-name>-security-$(date +%Y%m%d).md

# 4. CI mode — auto-approve, JSON output, token budget cap
automations/run_arch_review.sh --repo <repository-name> \
  --yolo --output json --max-coins 500 --out /tmp/review.json
```

Scripts must be run from the **workspace root** (the folder containing `.bob/`).
See [`automations/README.md`](./automations/README.md) for full options, available
modes, path resolution details, and troubleshooting.

## How to Use

### 1. Explore Pre-existing Configuration
Review the available modes and skills to understand capabilities:
- Browse the [13 specialized skills](./.bob/skills/README.md) for different review areas
- Study the [Architecture Review documentation](./.bob/documentation/README-ARCHITECTURE-REVIEW.md)
- Review [Spec-Driven Development guide](./.bob/documentation/SDD-README.md)
- Review the [knowledge source map](./.bob/documentation/KNOWLEDGE_SOURCES.md)
  to understand where mode and skill guidance comes from
- Review the [GitHub issue-management scripts](./.bob/scripts/README.md) when
  generating or synchronizing issues

---

## 🎯 Available Modes

| Mode | Purpose |
| --- | --- |
| 🏛️ Architecture Review | Orchestrates comprehensive and focused reviews |
| 🔒 Security & Threat Modeling | Reviews security architecture and threats |
| 📈 Scalability & Performance | Assesses capacity, bottlenecks, and performance |
| 🎨 Architecture Patterns | Reviews architectural patterns and design choices |
| 🔧 Maintainability & Technical Debt | Identifies maintainability risks and technical debt |
| 📚 Documentation Review | Reviews documentation, license notices, and provenance evidence |
| ☁️ 12-Factor Compliance | Assesses cloud-native readiness |
| 🎯 Business Alignment | Connects architecture decisions to business goals |
| 🧭 Spec-Driven Development | Structures requirements, specifications, and prompts |
| 🔍 Configuration Gap Detector | Proposes missing capabilities when the current setup is insufficient |
| 📋 GitHub Issue Generator | Converts todo lists and findings into GitHub issues |

The configuration also includes **13 reusable skills**: seven architecture
review skills, one Mermaid diagram readability skill, one SDLC discovery and
gap-analysis skill, one
requirements-management skill, one requirements-traceability analysis skill,
one GitHub issue traceability skill, and one AI regulatory compliance
provenance skill. See the
[skills documentation](./.bob/skills/README.md) for detailed descriptions,
usage guidance, customization options, and examples.

Traceability matrices are intentionally limited to GitHub issues, Markdown
documents, and code entries. See the [SDLC traceability guide](./.bob/documentation/guides/SDLC_TRACEABILITY_GUIDE.md)
for the supported traceability carriers and matrix format.

## Configuration Visuals

![architecture-review](./.bob/images/architecture-review.png)

![configuration-gap-detector](./.bob/images/configuration-gap-detector.png)

![skills-review](./.bob/images/skills-review.png)

![spec-driven-development-overview](./.bob/images/spec-driven-development-overview.png)

---

## Demo Workflow

1. Clone this template.
2. Add a sample repo under `repos/`.
3. Start IBM Bob.
4. Select Architecture Review mode.
5. Run this prompt:
   "Review security, maintainability, and 12-factor compliance for repos/example-app."
6. Expected output:
   - achieved / concerns / not achieved, per review area
   - prioritized findings, each with `path:line` evidence and a confidence label
     (`Verified`, `Inferred`, `Assumed`)
   - open questions for anything without evidence, and a scope & coverage note
   - GitHub issue candidates

---

## 💡 Usage Examples

Add the repository that you want to inspect under [`repos/`](./repos/). The
nested layout is required because the provided modes are configured at IBM Bob
project scope.

The outputs below are **illustrative**. They show the shape of a report, not
results from a real repository.

### Example 1: Pre-Production Review

```
User: "Review security, scalability, and 12-factor compliance of repos/shop-api before production"

Bob will:
1. Read the 3 relevant skill files (one subtask per skill in Architecture Review mode)
2. Apply each skill's review process and checklist
3. Cite evidence for every finding and label its confidence
4. Merge the summaries into one prioritized report

Output (illustrative):
| ID     | Finding                          | Severity | Confidence | Evidence                                  |
|--------|----------------------------------|----------|------------|-------------------------------------------|
| SEC-01 | Login endpoint has no rate limit | High     | Verified   | repos/shop-api/src/routes/auth.js:18      |
| SCA-02 | Sessions kept in process memory  | Medium   | Inferred   | repos/shop-api/src/session.js:5 (MemoryStore) |
| 12F-03 | Logs written to a local file     | Medium   | Verified   | repos/shop-api/config/logger.js:12        |
Open questions: production replica count and peak load (not in the repository)
Scope & coverage: src/ and config/ reviewed; infrastructure code not present
```

### Example 2: Technical Debt Assessment

```
User: "Analyze technical debt and maintainability of repos/shop-api"

Bob will:
1. Read sdd-maintainability-technical-debt/SKILL.md
2. Analyze complexity, coupling, duplication, and test coverage evidence
3. Rank debt items by impact and risk; size them only from evidence, or ask

Output: Prioritized technical-debt backlog with evidence per item. Effort
estimates appear only when you provide team velocity or sizing rules;
otherwise they are listed as open questions.
```

### Example 3: Security Audit

```
User: "Perform STRIDE threat modeling and check OWASP Top 10:2025 for repos/shop-api"

Bob will:
1. Read sdd-security-threat-modeling/SKILL.md
2. Build the STRIDE table for the components found in the code
3. Map findings to OWASP Top 10:2025 categories (alignment, not certification)
4. Provide risk ratings, evidence, confidence, and remediation steps

Output: Security assessment report with prioritized, evidence-backed fixes
```

### Example 4: Convert Todo List to GitHub Issues

```
User: "Convert my current todo list into GitHub issues"

Bob will:
1. Read the active todo list from current task
2. Analyze each task for context and requirements
3. Check for existing similar issues in GitHub
4. Create well-structured GitHub issues with:
   - Clear, action-oriented titles
   - Detailed descriptions with context
   - Acceptance criteria
   - Appropriate labels (type, priority, area)
5. Establish issue relationships and dependencies
6. Provide summary with issue links

Output: List of created GitHub issues with numbers and links
```

For tips on writing effective review requests (be specific, give context,
prioritize), see the
[Quick Start guide](./.bob/documentation/guides/QUICK-START.md).

---

## 🧠 Context Efficiency, Parallel Subtasks & Task Handoff

Large reviews and specifications can exceed what fits into one AI context
window. Every mode and every skill therefore follows the same working rules, so
Bob stays focused, works in parallel where possible, and can continue
unfinished work in a new task without repeating it.

| Rule | What Bob does | What you gain |
|---|---|---|
| **Resume from a handoff** | If `task-handoff.md` exists in the workspace root or in `repos/<name>/`, Bob reads it first, continues from its "Next steps", and skips everything listed under "Done" | Long tasks continue across sessions without repeated work |
| **Load only what is needed** | Reads each skill file once, searches before reading, reads only the relevant file ranges, and skips generated or vendored content (`dist/`, `node_modules/`, lock files, binaries, large logs) unless it is in scope | Lower token usage and fewer context overflows |
| **Compact evidence** | Cites findings as `path:line` with a one-line excerpt instead of quoting whole files or command output | Shorter reports that you can still verify |
| **Parallel subtasks** | Splits independent parts (components, repositories, features, review areas) into subtasks (`new_task`) with a self-contained brief: scope, skill file, output file, and return format. Only the returned summaries are merged. **Architecture Review** dispatches one subtask per selected review skill | Each area gets a fresh, focused context; the orchestrating task stays small |
| **Hand off instead of overflowing** | When the work is too large for one context, is split into subtasks, or ends unfinished, Bob creates or updates `task-handoff.md` (under ~60 lines) | The next task starts from a short summary instead of the full chat history |

Writing `task-handoff.md` is allowed in read-only reviews. Bob still never
edits the reviewed code.

### Task Handoff File Format

```markdown
# Task Handoff
- Goal and scope:
- SDLC phase, mode, skills:
- Done (output files, evidence refs):
- Open items and blockers:
- Decisions and assumptions:
- Next steps (ordered):
```

### Example Prompts

```
"Run a complete architecture review of repos/shop-api. Use one subtask per
 review area and write repos/shop-api/task-handoff.md if the review cannot be
 finished in one task."
```

```
"Continue the review from repos/shop-api/task-handoff.md."
```

### Where the Rules Are Defined

- Source: the fragments in
  [`bob_config_collection/shared/`](./bob_config_collection/shared/), listed in
  `shared/blocks.json`. Edit them there and run `npm run sync:template` in
  `bob_config_collection/code/`; `npm run sync:check` and `npm test` fail when
  a skill or mode drifts from its fragment.
- Skills: the generated `## Context Efficiency & Task Handoff` section in every
  `.bob/skills/<skill>/SKILL.md`, and `## Evidence & Confidence` in every review skill
- Modes: the generated `CONTEXT EFFICIENCY, PARALLEL SUBTASKS & TASK HANDOFF`
  block at the end of every mode's `customInstructions` and the
  `EVIDENCE, CONFIDENCE & READ-ONLY OUTPUT` block in every review mode; hard
  rule 4 in [`AGENTS.md`](./AGENTS.md) summarizes them

---

## 🔧 Customization

### Adding Organization-Specific Requirements

Make changes to shared modes and skills in `bob_config_collection/`, then run
`npm run sync:template` in `bob_config_collection/code/` to update `.bob/`.
If you edit an overlapping mode or skill only in `.bob/`, the next sync
overwrites it. See [Two Ways to Use This Repository](#two-ways-to-use-this-repository).

1. **Modify existing skills**

   Edit `bob_config_collection/skills/sdd-<name>/SKILL.md` to add:
   - Internal compliance requirements
   - Company-specific patterns
   - Custom quality attributes
   - Organization standards
   - License notice and content-provenance requirements

2. **Create new skills**

   ```bash
   # Start from the skill template (one folder per skill)
   mkdir -p bob_config_collection/skills/sdd-custom-compliance
   cp bob_config_collection/templates/SKILL.md \
      bob_config_collection/skills/sdd-custom-compliance/SKILL.md
   ```

   Then replace the placeholders (frontmatter, purpose, expertise areas, review
   process, output format, key questions). If the skill produces findings, add
   its path to the "Evidence & Confidence" `files` list in
   `bob_config_collection/shared/blocks.json`. Run `npm run sync:template`: it
   fills in the shared sections and updates `.bob/`.

3. **Update mode configuration**

   Update the mode file in `bob_config_collection/modes/<group>/<slug>-mode.yaml`
   so that it explicitly references the new skill as `SKILLS/<skill>/SKILL.md`
   when it should be part of a standard workflow. On install, these paths are
   rewritten to `.bob/skills/<skill>/SKILL.md`.
   For license notice or provenance checks, prefer extending the existing
   Documentation Review skill unless a dedicated legal/compliance workflow is
   required.

### Skill Structure Template

The template is
[`bob_config_collection/templates/SKILL.md`](./bob_config_collection/templates/SKILL.md).
Its sections, in order: frontmatter (`name`, `description`), Purpose, Expertise
Areas, Context Efficiency & Task Handoff (generated), Evidence & Confidence
(generated), Review Process, Output Format (Achieved, Concerns, Not Achieved,
Recommendations, Open Questions, Scope & Coverage), and Key Questions.

---

## 📖 Documentation

### Quick References

| Document | Purpose |
|----------|---------|
| **README.md** | Main documentation (this file) |
| **[AGENTS.md](./AGENTS.md)** | Agent routing rules and hard constraints for IBM Bob |
| **[bob_config_collection/code/docs/README.md](./bob_config_collection/code/docs/README.md)** | VS Code extension and template sync: usage, build, architecture |
| **[.bob/skills/README.md](./.bob/skills/README.md)** | Skills documentation |
| **[.bob/documentation/README-ARCHITECTURE-REVIEW.md](./.bob/documentation/README-ARCHITECTURE-REVIEW.md)** | Architecture review details |
| **[.bob/documentation/KNOWLEDGE_SOURCES.md](./.bob/documentation/KNOWLEDGE_SOURCES.md)** | Mode and skill knowledge-source map |
| **[.bob/documentation/RESOURCE_LICENSES.md](./.bob/documentation/RESOURCE_LICENSES.md)** | License and terms map for external mode resources |
| **[.bob/documentation/guides/QUICK-START.md](./.bob/documentation/guides/QUICK-START.md)** | Quick start guide |
| **[automations/README.md](./automations/README.md)** | CLI automation scripts for non-interactive reviews |
| **[.bob/documentation/guides/CREATING-AGENTS-MD.md](./.bob/documentation/guides/CREATING-AGENTS-MD.md)** | Guide for creating AGENTS.md files |
| **[.bob/documentation/SDD-README.md](./.bob/documentation/SDD-README.md)** | Spec-driven development |
| **[.bob/documentation/GITHUB-ISSUE-GENERATOR-MODE.md](./.bob/documentation/GITHUB-ISSUE-GENERATOR-MODE.md)** | GitHub issue generator mode |
| **[.bob/scripts/README.md](./.bob/scripts/README.md)** | GitHub issue-management scripts |
| **[GITHUB_MCP_SETUP.md](./.bob/documentation/GITHUB_MCP_SETUP.md)** | GitHub MCP server setup |

## AGENTS.md

The [`AGENTS.md`](./AGENTS.md) file is read by IBM Bob at task start. It contains only the
information the agent cannot infer from mode definitions or skill files:

- **Workspace constraint** — repositories to review must be placed under `repos/`
- **Mode routing table** — maps a user's intent to the correct mode slug
- **Hard rules** — four cross-cutting constraints that apply in every mode:
  1. Always read the skill file before producing findings; every finding
     carries `path:line` evidence and a confidence label
  2. Traceability runs through GitHub issues, Markdown, and code only
  3. Unknown domain → escalate to `config-gap-detector` before proceeding
  4. Small context, parallel subtasks, and task handoff (`task-handoff.md`)

Keep `AGENTS.md` short. Mode-specific behaviour belongs in `.bob/custom_modes.yaml`;
skill-specific methodology belongs in `.bob/skills/`. Do not duplicate that content here.

## Documentation Validation

After changing Markdown documentation, validate local links and heading anchors:

```bash
python3 .bob/scripts/check_markdown_links.py
```

After changing modes or skills in `bob_config_collection/`, verify that `.bob/`
matches the collection and that the extension tests pass:

```bash
cd bob_config_collection/code
npm run sync:check
npm test
```

## Limitations

This template does not replace architecture review boards, security review, legal review, or formal ALM tooling. It provides a Git-native, Markdown-based structure for improving consistency, traceability, and review preparation when working with IBM Bob.

## License and Third-Party Notices

This repository is distributed under the Apache License, Version 2.0. See
[LICENSE](./LICENSE) for the full license text.

- [License documentation](./LICENSE_DOCUMENTATION.md)
- [Third-party dependency notices](./THIRD_PARTY_NOTICES.md)
- [Content provenance register](./CONTENT_PROVENANCE.md)
- [Mode resource license map](./.bob/documentation/RESOURCE_LICENSES.md)
