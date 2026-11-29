'use strict';

// Repeated skill sections and mode blocks are generated from
// bob_config_collection/shared/. Fix a failure with: npm run shared:apply

const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('path');
const { planSharedBlocks, applySkillSection, applyModeBlock } = require('../src/tools/shared-blocks');

const COLLECTION = path.resolve(__dirname, '..', '..');

test('collection skills and modes match bob_config_collection/shared/', () => {
  const results = planSharedBlocks(COLLECTION);
  assert.ok(results.length > 0);
  assert.deepEqual(results.filter((r) => r.missing.length).map((r) => `${r.file}: ${r.missing}`), []);
  assert.deepEqual(results.filter((r) => r.before !== r.after).map((r) => r.file), [], 'run `npm run shared:apply`');
});

test('applySkillSection replaces a section and inserts a missing one after its anchor', () => {
  const text = ['# S', '## A', 'old', '```', '## not a heading', '```', '', '## B', 'b', ''].join('\n');
  const replaced = applySkillSection(text, { heading: '## A', fragmentLines: ['## A', 'new'] });
  assert.equal(replaced.text, ['# S', '## A', 'new', '', '## B', 'b', ''].join('\n'));
  const inserted = applySkillSection(replaced.text, { heading: '## E', fragmentLines: ['## E', 'e'], insertAfter: '## A' });
  assert.equal(inserted.text, ['# S', '## A', 'new', '', '## E', 'e', '', '## B', 'b', ''].join('\n'));
  assert.equal(applySkillSection(text, { heading: '## X', fragmentLines: ['## X'] }).missing, true);
});

test('applyModeBlock replaces up to the next heading or the end of the scalar', () => {
  const text = [
    '    customInstructions: >-',
    '      FIRST:',
    '',
    '      1. old',
    '         - detail',
    '',
    '      SECOND:',
    '      2. keep',
    '# footer',
  ].join('\n');
  const out = applyModeBlock(text, { start: 'FIRST:', fragmentLines: ['FIRST:', '', '1. new'] });
  assert.equal(out.text, [
    '    customInstructions: >-',
    '      FIRST:',
    '',
    '      1. new',
    '',
    '      SECOND:',
    '      2. keep',
    '# footer',
  ].join('\n'));
  const inserted = applyModeBlock(out.text, { start: 'ZERO:', fragmentLines: ['ZERO:', '0. z'], insertBefore: 'MISSING:|SECOND:' });
  assert.match(inserted.text, /1\. new\n\n {6}ZERO:\n {6}0\. z\n\n {6}SECOND:/);
});
