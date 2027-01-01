import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';

const siteDataPath = path.resolve(import.meta.dirname, 'site.ts');
const source = fs.readFileSync(siteDataPath, 'utf8');

test('every local image import in src/data/site.ts exists on disk', () => {
  const importRegex = /from\s+['"](\.\.\/assets\/[^'"]+)['"]/g;
  const imports = Array.from(source.matchAll(importRegex), (match) => match[1]);
  assert.ok(imports.length >= 8, `Expected at least 8 project image imports, found ${imports.length}`);

  for (const relPath of imports) {
    const resolved = path.resolve(import.meta.dirname, relPath);
    assert.ok(fs.existsSync(resolved), `Missing referenced project asset: ${relPath}`);
  }
});

test('all external URLs in src/data/site.ts use https and parse cleanly', () => {
  const urlRegex = /https?:\/\/[^\s'"`,]+/g;
  const urls = Array.from(source.matchAll(urlRegex), (match) => match[0]);
  assert.ok(urls.length >= 12, `Expected at least 12 external URLs, found ${urls.length}`);

  for (const rawUrl of urls) {
    const parsed = new URL(rawUrl);
    assert.equal(parsed.protocol, 'https:', `Expected https URL, got ${rawUrl}`);
  }
});
