import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = process.cwd();

function read(rel) {
  return readFileSync(join(ROOT, rel), 'utf8');
}

function exists(rel) {
  try {
    statSync(join(ROOT, rel));
    return true;
  } catch {
    return false;
  }
}

function wordCount(text) {
  return text.split(/\s+/).filter((w) => w.length > 0).length;
}

test('required files exist', () => {
  const required = [
    'idea.md',
    'README.md',
    'LICENSE',
    'package.json',
    'test/validate.mjs',
    'docs/01-applying.md',
    'docs/02-documents.md',
    'docs/03-status-appeals.md',
    'site/index.html',
    'site/applying.html',
    'site/documents.html',
    'site/status-appeals.html',
    'site/style.css'
  ];
  for (const rel of required) {
    assert.ok(exists(rel), `missing required file: ${rel}`);
  }
});

test('README has a Usage section with copy-paste commands', () => {
  const readme = read('README.md');
  assert.ok(/^## Usage/m.test(readme), 'README missing ## Usage section');
  assert.ok(/```bash/.test(readme), 'README missing bash code block with copy-paste commands');
  assert.ok(/python3 -m http.server/.test(readme) || /open site\/index\.html/.test(readme), 'README missing copy-paste commands');
});

test('LICENSE has exact copyright line', () => {
  const license = read('LICENSE');
  assert.ok(license.includes('Copyright (c) 2026 Asdale Dynamics, LLC'), 'LICENSE missing exact copyright line');
  assert.ok(/MIT License/.test(license), 'LICENSE missing MIT License');
});

test('README credits Asdale Dynamics, LLC', () => {
  const readme = read('README.md');
  assert.ok(/Asdale Dynamics, LLC/.test(readme), 'README does not credit Asdale Dynamics, LLC');
});

test('docs are substantive with 3000+ words total', () => {
  let total = 0;
  for (const rel of ['docs/01-applying.md', 'docs/02-documents.md', 'docs/03-status-appeals.md']) {
    total += wordCount(read(rel));
  }
  assert.ok(total >= 3000, `docs only have ${total} words, need 3000+`);
});

test('docs contain no stubs, TODOs, or placeholders', () => {
  const bad = /TODO|FIXME|placeholder|lorem ipsum|XXX|TBD/gi;
  for (const rel of ['docs/01-applying.md', 'docs/02-documents.md', 'docs/03-status-appeals.md', 'README.md', 'LICENSE', 'site/style.css']) {
    const text = read(rel);
    assert.ok(!bad.test(text), `stub or placeholder found in ${rel}`);
  }
});

test('docs contain working local links to each other', () => {
  const docs = ['docs/01-applying.md', 'docs/02-documents.md', 'docs/03-status-appeals.md'];
  for (const rel of docs) {
    const text = read(rel);
    const links = text.match(/\]\(([^)]+)\.md\)/g) || [];
    const base = join(ROOT, rel, '..');
    for (const link of links) {
      const target = join(base, link.match(/\]\(([^)]+)\.md\)/)[1] + '.md');
      assert.ok(exists(target.replace(ROOT + '/', '')), `broken local link in ${rel}: ${target}`);
    }
  }
});

test('site HTML files link to each other locally', () => {
  const pages = ['index.html', 'applying.html', 'documents.html', 'status-appeals.html'];
  for (const page of pages) {
    const rel = 'site/' + page;
    const text = read(rel);
    const links = text.match(/href="([^"]+)"/g) || [];
    for (const link of links) {
      const target = link.match(/href="([^"]+)"/)[1];
      if (target.startsWith('http') || target.startsWith('#')) continue;
      assert.ok(exists('site/' + target), `broken local link in ${rel}: ${target}`);
    }
  }
});

test('site HTML references the stylesheet', () => {
  const text = read('site/index.html');
  assert.ok(text.includes('href="style.css"'), 'site HTML missing stylesheet link');
  assert.ok(exists('site/style.css'), 'site stylesheet missing');
});

test('site HTML credits Asdale Dynamics, LLC', () => {
  for (const page of ['site/index.html', 'site/applying.html', 'site/documents.html', 'site/status-appeals.html']) {
    const text = read(page);
    assert.ok(/Asdale Dynamics, LLC/.test(text), `${page} missing Asdale Dynamics credit`);
  }
});

test('each doc has the not-legal-advice disclaimer', () => {
  for (const rel of ['docs/01-applying.md', 'docs/02-documents.md', 'docs/03-status-appeals.md']) {
    const text = read(rel);
    assert.ok(/not legal advice/i.test(text), `${rel} missing not-legal-advice disclaimer`);
    assert.ok(/education only/i.test(text), `${rel} missing education-only notice`);
  }
});

test('each doc includes the SSA phone number', () => {
  for (const rel of ['docs/01-applying.md', 'docs/02-documents.md', 'docs/03-status-appeals.md']) {
    const text = read(rel);
    assert.ok(/1-800-772-1213/.test(text), `${rel} missing SSA phone number`);
  }
});

test('documents guide has a printable checklist', () => {
  const text = read('docs/02-documents.md');
  assert.ok(/DOCUMENT CHECKLIST/.test(text), 'documents guide missing printable checklist');
  assert.ok(/☐/.test(text), 'documents guide missing checkbox items');
});

test('applying guide covers when to apply', () => {
  const text = read('docs/01-applying.md');
  assert.ok(/when to apply/i.test(text), 'applying guide missing when-to-apply section');
  assert.ok(/full retirement age/i.test(text), 'applying guide missing full retirement age');
});

test('status and appeals guide covers the 60-day deadline', () => {
  const text = read('docs/03-status-appeals.md');
  assert.ok(/60 days/.test(text), 'status and appeals guide missing 60-day deadline');
  assert.ok(/reconsideration/i.test(text), 'status and appeals guide missing reconsideration');
  assert.ok(/administrative law judge/i.test(text), 'status and appeals guide missing hearing level');
});
