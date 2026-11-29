#!/usr/bin/env node
'use strict';

// Expands the shared text blocks in bob_config_collection/shared/ into every
// skill and mode file that uses them (see shared/blocks.json).
//
//   node src/tools/shared-blocks.js [--check] [--collection <dir>]
//
// Skill sections are Markdown "## <heading>" sections, replaced up to the next
// "## " heading. Mode blocks are ALL-CAPS headings inside customInstructions,
// replaced up to the next ALL-CAPS heading or the end of the YAML scalar.
// Missing sections are inserted after/before the configured anchor.
// --check   write nothing; exit 1 and list the files that differ

const fs = require('fs');
const path = require('path');

const MODE_HEADING = /^[A-Z][A-Z0-9 ,&/()-]+:$/;

function trimTrailingBlank(lines) {
  const out = [...lines];
  while (out.length && out[out.length - 1].trim() === '') out.pop();
  return out;
}

function expandFiles(collectionDir, spec) {
  if (Array.isArray(spec)) return spec;
  // "dir/*/name" or "dir/*/*-suffix" glob with one or two levels.
  const parts = spec.split('/');
  let paths = [''];
  for (const part of parts) {
    const next = [];
    for (const base of paths) {
      const abs = path.join(collectionDir, base);
      if (!part.includes('*')) { next.push(base ? `${base}/${part}` : part); continue; }
      if (!fs.existsSync(abs)) continue;
      const re = new RegExp(`^${part.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*')}$`);
      for (const name of fs.readdirSync(abs).sort()) if (re.test(name)) next.push(base ? `${base}/${name}` : name);
    }
    paths = next;
  }
  return paths.filter((p) => fs.existsSync(path.join(collectionDir, p)));
}

// --- Markdown sections ----------------------------------------------------------

function sectionRange(lines, heading) {
  const start = lines.indexOf(heading);
  if (start === -1) return undefined;
  let fence = false;
  let end = lines.length;
  for (let i = start + 1; i < lines.length; i++) {
    if (/^\s*(```|~~~)/.test(lines[i])) fence = !fence;
    if (!fence && /^## /.test(lines[i])) { end = i; break; }
  }
  return { start, end };
}

function applySkillSection(text, { heading, fragmentLines, insertAfter }) {
  const lines = text.split('\n');
  let range = sectionRange(lines, heading);
  if (!range) {
    const anchor = insertAfter && sectionRange(lines, insertAfter);
    if (!anchor) return { text, missing: true };
    lines.splice(anchor.end, 0, heading, '');
    range = sectionRange(lines, heading);
  }
  const region = lines.slice(range.start, range.end);
  const trailing = region.length - trimTrailingBlank(region).length;
  const blanks = range.end < lines.length ? Math.max(trailing, 1) : trailing;
  lines.splice(range.start, range.end - range.start, ...fragmentLines, ...Array(blanks).fill(''));
  return { text: lines.join('\n') };
}

// --- YAML block-scalar blocks ---------------------------------------------------

function modeBlockRange(lines, start) {
  const s = lines.findIndex((l) => l.trim() === start);
  if (s === -1) return undefined;
  const indent = lines[s].length - lines[s].trimStart().length;
  let end = lines.length;
  for (let i = s + 1; i < lines.length; i++) {
    const l = lines[i];
    if (l.trim() === '') continue;
    const ind = l.length - l.trimStart().length;
    if (ind < indent || (ind === indent && MODE_HEADING.test(l.trim()))) { end = i; break; }
  }
  return { start: s, end, indent };
}

function applyModeBlock(text, { start, fragmentLines, insertBefore }) {
  const lines = text.split('\n');
  let range = modeBlockRange(lines, start);
  if (!range) {
    const anchors = (insertBefore || '').split('|').filter(Boolean);
    const anchor = anchors.map((a) => modeBlockRange(lines, a)).find(Boolean);
    if (!anchor) return { text, missing: true };
    lines.splice(anchor.start, 0, ' '.repeat(anchor.indent) + start, '');
    range = modeBlockRange(lines, start);
  }
  const pad = ' '.repeat(range.indent);
  const region = lines.slice(range.start, range.end);
  const trailing = region.length - trimTrailingBlank(region).length;
  const body = fragmentLines.map((l) => (l === '' ? '' : pad + l));
  lines.splice(range.start, range.end - range.start, ...body, ...Array(trailing).fill(''));
  return { text: lines.join('\n') };
}

// --- driver -----------------------------------------------------------------------

function readFragment(collectionDir, name) {
  return trimTrailingBlank(fs.readFileSync(path.join(collectionDir, 'shared', name), 'utf8').replace(/\r\n/g, '\n').split('\n'));
}

// Returns [{ file, before, after, missing: [names] }] for every touched file.
function planSharedBlocks(collectionDir) {
  const manifest = JSON.parse(fs.readFileSync(path.join(collectionDir, 'shared', 'blocks.json'), 'utf8'));
  const results = new Map();
  const get = (file) => {
    if (!results.has(file)) {
      const before = fs.readFileSync(path.join(collectionDir, file), 'utf8');
      results.set(file, { file, before, after: before, missing: [] });
    }
    return results.get(file);
  };
  for (const s of manifest.skillSections || []) {
    const fragmentLines = readFragment(collectionDir, s.fragment);
    for (const file of [...expandFiles(collectionDir, s.files), ...(s.alsoIn || [])]) {
      const r = get(file);
      const out = applySkillSection(r.after, { heading: s.heading, fragmentLines, insertAfter: s.insertAfter });
      if (out.missing) r.missing.push(s.heading); else r.after = out.text;
    }
  }
  for (const b of manifest.modeBlocks || []) {
    const fragmentLines = readFragment(collectionDir, b.fragment);
    for (const file of expandFiles(collectionDir, b.files)) {
      const r = get(file);
      const out = applyModeBlock(r.after, { start: b.start, fragmentLines, insertBefore: b.insertBefore });
      if (out.missing) r.missing.push(b.start); else r.after = out.text;
    }
  }
  return [...results.values()];
}

function main() {
  const argv = process.argv.slice(2);
  const check = argv.includes('--check');
  const ci = argv.indexOf('--collection');
  const collectionDir = path.resolve(ci === -1 ? path.join(__dirname, '..', '..', '..') : argv[ci + 1]);
  const results = planSharedBlocks(collectionDir);
  const missing = results.filter((r) => r.missing.length);
  const drift = results.filter((r) => r.before !== r.after);
  for (const r of missing) console.log(`  missing ${r.file}: ${r.missing.join(', ')} (no anchor to insert at)`);
  for (const r of drift) console.log(`  ${check ? 'differs' : 'updated'} ${r.file}`);
  if (check) {
    console.log(drift.length || missing.length ? `${drift.length} file(s) differ from shared/, ${missing.length} missing a block.` : `Shared blocks in sync (${results.length} files).`);
    process.exitCode = drift.length || missing.length ? 1 : 0;
    return;
  }
  for (const r of drift) fs.writeFileSync(path.join(collectionDir, r.file), r.after);
  console.log(`Wrote ${drift.length} file(s).`);
  if (missing.length) process.exitCode = 1;
}

if (require.main === module) {
  try {
    main();
  } catch (err) {
    console.error(err.message);
    process.exitCode = 2;
  }
}

module.exports = { planSharedBlocks, applySkillSection, applyModeBlock };
