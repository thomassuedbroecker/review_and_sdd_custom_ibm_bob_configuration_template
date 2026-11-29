# Architecture

## Components

```text
bob_config_collection/
├── modes/<group>/*-mode.yaml        leading mode definitions (one mode per file)
├── modes/<group>/references/...     supporting files of a mode group
├── skills/<skill>/SKILL.md          leading skills (+ README.md, references/)
├── hooks/hooks.json                 leading lifecycle hooks: manifest (id, file, events, registration)
├── hooks/*.mjs                      hook scripts
└── code/
    ├── src/extension.js             VS Code UI: activity bar webview panel, commands, pickers, confirmation
    ├── src/lib/catalog.js           scans a collection folder → modes, skills, hooks, support files
    ├── src/lib/install.js           plans file writes: path rewrite, mode upsert, MCP merge, hook-settings merge
    ├── src/lib/github.js            downloads a collection from a public GitHub repository
    ├── src/lib/docs.js              builds the Markdown documentation of a mode, skill, or hook (preview before install)
    ├── src/config/install-layout.json   collection path → workspace path mapping
    ├── src/tools/build.js           validates and bundles the collection for packaging
    └── src/tools/sync-workspace.js  CLI: updates a workspace .bob/ (template sync)
```

The extension and the CLI use the same `catalog` and `install` modules. A
template sync and an extension import therefore produce identical files.

### Sidebar webview panel

`extension.js` registers a `BobConfigWebviewProvider` against the
`bobConfigImporter.mainView` view declared in `package.json`
(`contributes.viewsContainers.activitybar` + `contributes.views`, `"type":"webview"`).

On first reveal (`resolveWebviewView`) the provider loads the catalog from the
configured source, reads the installed mode slugs from `.bob/custom_modes.yaml`,
and calls `buildWebviewHtml` to render the panel. The HTML contains:

- A **toolbar** of secondary buttons (Docs, Full Group, Other, Source, Refresh).
- A **summary bar** showing the total mode, skill, and hook counts.
- A collapsible **Modes** section: one nested `<details>` per group, each
  containing mode cards with a bold name, truncated description, coloured tag
  pills (group name + Installed/Custom Mode), and an **Install** / **Update**
  button.
- A collapsible **Skills** section with skill cards and Install buttons.
- A collapsible **Hooks** section (only when the collection declares hooks in
  `hooks/hooks.json`) with hook cards showing the events they run on.

Every button carries a `data-cmd` attribute. The inline script calls
`acquireVsCodeApi().postMessage({ command, slug? })` on click. The provider's
`onDidReceiveMessage` handler forwards the message to
`vscode.commands.executeCommand(msg.command, ...args)`. Mode Install buttons
also pass `data-slug` so that `importModes` pre-ticks the chosen mode in the
Quick Pick. After any import (`importModes`, `importSkills`, `importGroup`) the
provider calls `refresh()` to rebuild the panel with updated Installed badges.

```text
 source (GitHub | bundled | local) ──► catalog ──► install.plan* ──► confirm ──► applyPlan ──► <workspace>/.bob/
                                          ▲
                              install-layout.json
```

Every `plan*` function returns the list of files it would write, with a status
of `new`, `changed`, or `unchanged`, and touches nothing on disk. The extension
uses that list for its confirmation dialog, and `sync-workspace --check` uses it
to detect drift.

## Path mapping

Mode files in the collection use collection-relative paths. On install they
are rewritten to the workspace layout defined in `src/config/install-layout.json`
(longest match first):

| Collection path | Workspace path |
|---|---|
| `SKILLS/<skill>/…` | `.bob/skills/<skill>/…` |
| `Modes/SDD/references/scripts/…` | `.bob/scripts/…` |
| `Modes/SDD/references/mcp/mcp.json` | `.bob/mcp.json` (merged) |
| `Modes/SDD/references/guides/…` | `.bob/documentation/guides/…` |
| `Modes/SDD/references/diagramms/…` | `.bob/documentation/diagramms/…` |
| `Modes/SDD/references/images/…` | `.bob/images/…` |
| `Modes/SDD/knowledge-sources.md` | `.bob/documentation/KNOWLEDGE_SOURCES.md` |
| `Modes/SDD/resource-licenses.md` | `.bob/documentation/RESOURCE_LICENSES.md` |
| `Modes/SDD/<other>` | `.bob/documentation/review_sdd/<other>` |
| `Modes/SDD/` (bare) | `.bob/` |

The same table decides where **Import Other Configurations…** copies the
supporting files. Only mode definitions are rewritten; supporting files
(scripts, guides) are copied byte for byte.

`exampleSkills` lists skill names that mode text mentions only as examples
(for example `sdd-custom-compliance` in the gap detector). They are not
reported as missing.

A collection in another repository can ship its own
`code/src/config/install-layout.json`, which takes precedence over the bundled
one.

## Hook install

Hooks are collection-level (not part of a mode group). `hooks/hooks.json`
declares each hook: `id`, `file` (the script, copied byte for byte to the
layout's `hooks.target`, default `.bob/hooks/`), `events`, and `registration`.
`install.planHooks` copies the script and merges the registration into the
layout's `hooks.settingsFile` (default `.bob/settings.json`):
`install.mergeHookSettings` matches an existing entry per event by its
`command` and updates it in place (keys the user added, such as `env`, are
kept); everything else in the settings file stays untouched, so the merge is
idempotent. Layouts without a `hooks` entry get this default.

## custom_modes.yaml upsert

`install.upsertModes` edits the YAML as text so that formatting, comments, and
the folded (`>-`) blocks of other modes stay exactly as they are:

1. Split the file into the header (up to `customModes:`), the list items, and
   any following top-level keys.
2. Replace an item with the same `slug` in place; append new items.
3. Re-indent collection blocks if the target uses a different list indentation.

## Template sync rules

- **Leading side:** `bob_config_collection/`.
- **Scope (default):** modes that exist in both places, plus every skill those
  modes reference and every collection hook whose script already exists in
  `.bob/hooks/` (including its registration in `.bob/settings.json`), plus
  every support file (guides, diagrams, images, scripts, docs) whose
  destination already exists. Modes that exist only in `.bob/` are not touched.
- **Markdown support files** are installed with `install.installMarkdown`:
  `SKILLS/…` and `Modes/SDD/…` paths in the text become workspace paths
  (`Modes/SDD/*-mode.yaml` → `.bob/custom_modes.yaml`), and relative links are
  resolved in the collection, mapped through the layout, and re-relativized
  from the destination. A link to the group folder maps to the modes file;
  links outside the collection keep their position relative to the workspace
  root. The group layout's optional `renames` map gives single files a
  different destination name (for example `sdd-readme.md` →
  `.bob/documentation/SDD-README.md`).
- **Shared blocks:** sections repeated across skills and modes are generated
  from `bob_config_collection/shared/` by `src/tools/shared-blocks.js`
  (`npm run shared:apply`, `npm run shared:check`). `sync:template` runs the
  generator first; `test/shared-blocks.test.js` fails on drift.
- **Enforcement:** `test/template-sync.test.js` and `npm run sync:check` fail
  while `.bob/` differs from the collection.

## Known limitations

- Only public GitHub repositories are supported; there is no token setting.
- The importer only adds and replaces files. It never deletes modes, skills,
  or files.
- Global (user-level) Bob modes are not targeted. Everything is installed into
  the workspace `.bob/` folder.
