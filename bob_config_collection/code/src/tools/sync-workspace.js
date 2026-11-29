#!/usr/bin/env node
'use strict';

// Updates a Bob workspace's .bob/ from the collection (the leading configuration).
//
//   node src/tools/sync-workspace.js --target <workspace> [--all] [--check] [--collection <dir>]
//
// Default: only modes whose slug already exists in <workspace>/.bob/custom_modes.yaml
// are replaced (overlap), together with the skills those modes reference,
// every collection skill that already exists in <workspace>/.bob/skills/, and
// every collection hook whose script already exists in <workspace>/.bob/hooks/,
// and every support file (guides, diagrams, scripts, docs) whose destination
// already exists. Relative links in Markdown support files are rewritten for
// their destination.
// --all     also add every other mode, skill, and hook of the collection
// --check   write nothing; exit 1 and list the files that differ

const path = require('path');
const { loadCatalog } = require('../lib/catalog');
const install = require('../lib/install');

function parseArgs(argv) {
  const args = { all: false, check: false, collection: path.resolve(__dirname, '..', '..', '..') };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--all') args.all = true;
    else if (a === '--check') args.check = true;
    else if (a === '--target') args.target = argv[++i];
    else if (a === '--collection') args.collection = argv[++i];
    else throw new Error(`unknown argument: ${a}`);
  }
  if (!args.target) throw new Error('missing --target <workspace>');
  return { ...args, target: path.resolve(args.target), collection: path.resolve(args.collection) };
}

function planSync({ target, collection, all }) {
  const catalog = loadCatalog(collection);
  const available = catalog.groups.flatMap((g) => g.modes.map((m) => m.slug));
  const existing = new Set(install.existingModeSlugs(catalog, target));
  const slugs = all ? available : available.filter((s) => existing.has(s));
  // Overlap: skills referenced by the overlapping modes, plus every collection
  // skill that already exists in the target, so no shared skill can drift.
  const shared = new Set([...install.skillsForModes(catalog, slugs), ...install.existingSkillIds(catalog, target)]);
  const skills = all ? catalog.skills.map((s) => s.id) : catalog.skills.map((s) => s.id).filter((id) => shared.has(id));
  const hooks = all ? catalog.hooks.map((h) => h.id) : install.existingHookIds(catalog, target);
  // Support files (guides, diagrams, scripts, docs): overlap means the
  // destination file already exists in the target.
  const support = catalog.groups
    .flatMap((g) => install.planSupport(catalog, target, g.id, install.supportEntries(catalog, g.id).map((e) => e.id)))
    .filter((p) => all || p.status !== 'new');
  return {
    slugs,
    skills,
    hooks,
    support: support.map((p) => p.dest),
    plan: [
      ...install.planModes(catalog, target, slugs),
      ...install.planSkills(catalog, target, skills),
      ...install.planHooks(catalog, target, hooks),
      ...support,
    ],
  };
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  const { slugs, skills, hooks, support, plan } = planSync(args);
  const drift = plan.filter((p) => p.status !== 'unchanged');
  console.log(`Collection: ${args.collection}\nTarget:     ${args.target}`);
  console.log(`Modes (${slugs.length}): ${slugs.join(', ') || '-'}`);
  console.log(`Skills (${skills.length}): ${skills.join(', ') || '-'}`);
  console.log(`Hooks (${hooks.length}): ${hooks.join(', ') || '-'}`);
  console.log(`Support files (${support.length})`);
  for (const p of drift) console.log(`  ${p.status.padEnd(7)} ${p.dest}`);
  if (args.check) {
    console.log(drift.length ? `${drift.length} file(s) differ from the collection.` : 'In sync with the collection.');
    process.exitCode = drift.length ? 1 : 0;
    return;
  }
  const written = install.applyPlan(args.target, plan);
  console.log(`Wrote ${written.length} file(s).`);
}

if (require.main === module) {
  try {
    main();
  } catch (err) {
    console.error(err.message);
    process.exitCode = 2;
  }
}

module.exports = { planSync };
