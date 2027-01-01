import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';

const distDir = path.resolve(import.meta.dirname, '..', 'dist');

function readDist(relPath) {
  const fullPath = path.join(distDir, relPath);
  assert.ok(fs.existsSync(fullPath), `Expected built file to exist: ${relPath}`);
  return fs.readFileSync(fullPath, 'utf8');
}

test('core pages, new writing posts, SEO files, and legacy URL are emitted', () => {
  const indexHtml = readDist('index.html');
  const postHtml = readDist('2021/03/07/getting-started.html');
  const coderPostHtml = readDist('writing/scaling-coder-and-upstream-prs.html');
  const keenrulePostHtml = readDist('writing/zero-token-guardrails-for-ai-agents.html');
  const notFoundHtml = readDist('404.html');
  const robotsTxt = readDist('robots.txt');
  const sitemapXml = readDist('sitemap.xml');

  assert.match(indexHtml, /<title>Michael Brewer/);
  assert.match(indexHtml, /property="og:image" content="https:\/\/michaelbrewer\.github\.io\/og-card\.png"/);
  assert.match(indexHtml, /application\/ld\+json/);
  assert.match(indexHtml, /"@type":"Person"/);
  assert.match(postHtml, /Building AWS Lambdas in Python/);
  assert.match(coderPostHtml, /Scaling Coder to 3,500\+ Enterprise Developers/);
  assert.match(coderPostHtml, /class="astro-code/);
  assert.match(keenrulePostHtml, /Zero-Token Guardrails for AI Coding Agents/);
  assert.match(keenrulePostHtml, /class="astro-code/);
  assert.match(notFoundHtml, /Page not found/);
  assert.match(robotsTxt, /Sitemap: https:\/\/michaelbrewer\.github\.io\/sitemap\.xml/);
  assert.match(sitemapXml, /scaling-coder-and-upstream-prs\.html/);
  assert.match(sitemapXml, /zero-token-guardrails-for-ai-agents\.html/);
  assert.ok(fs.existsSync(path.join(distDir, 'og-card.png')), 'Expected dist/og-card.png to exist');
});

test('deprecated analytics removed and required links present', () => {
  const indexHtml = readDist('index.html');

  assert.doesNotMatch(indexHtml, /UA-191564964-2/);
  assert.doesNotMatch(indexHtml, /google-analytics\.com/);
  assert.doesNotMatch(indexHtml, /michaelbrewer\.github\.io\/hawk\b/);
  assert.doesNotMatch(indexHtml, /github\.com\/michaelbrewer\/hawk\b/);
  assert.doesNotMatch(readDist('404.html'), /\bHawk\b/);

  const requiredLinks = [
    'https://github.com/michaelbrewer',
    'https://www.linkedin.com/in/brewermike/',
    'https://x.com/mikepb78',
    'https://askclara.com',
    'https://www.fiserv.com',
    'https://github.com/coder/coder/pulls?q=is%3Apr+author%3Amichaelbrewer',
    'https://github.com/coder/modules/pulls?q=is%3Apr+author%3Amichaelbrewer',
    'https://github.com/coder/envbuilder/pull/106',
    '3,500+ Coder Users',
    '36 Merged PRs',
    'Founding Engineering',
    'Solutions Consulting',
    'VP / Architecture Fellow',
    'Expert Engineer',
    'Jay Moran',
    'Jacques Ophoff',
    'Bertus Dispa',
    'Gideon Snyman',
    'Gyft',
    'Casemaster (zDX)',
    'PIMS',
    'CPA Direct',
    'https://michaelbrewer.github.io/keenrule/',
    'https://github.com/michaelbrewer/keenrule',
    'KEEN001',
    'Work With Me',
    '/writing/scaling-coder-and-upstream-prs.html',
    '/writing/zero-token-guardrails-for-ai-agents.html',
    'https://github.com/michaelbrewer/md-previewer',
    'https://github.com/michaelbrewer/md-previewer-windows',
    'https://github.com/michaelbrewer/elsewhen-mac',
    'https://github.com/michaelbrewer/trippy-visualizer',
    'https://github.com/michaelbrewer/tracktap',
    'https://github.com/michaelbrewer/multi-clip',
    'https://michaelbrewer.github.io/aws-lambda-events/',
    '/2021/03/07/getting-started.html',
  ];

  for (const href of requiredLinks) {
    assert.ok(indexHtml.includes(href), `Expected index.html to include link: ${href}`);
  }
});

test('migrated 2021 Powertools post renders syntax-highlighted code and all gist links', () => {
  const postHtml = readDist('2021/03/07/getting-started.html');
  assert.doesNotMatch(postHtml, /\{%\s*gist/);
  assert.match(postHtml, /class="astro-code/);
  assert.match(postHtml, /18e17fc5a73a7fba05099acd6b8523d5/);
  assert.match(postHtml, /baac722f6827a7176f669cf784a7bb26/);
  assert.match(postHtml, /app-idempotent\.py/);
  assert.match(postHtml, /schemas\.py/);
});

test('all root-relative internal assets and links resolve inside dist/', () => {
  const htmlFiles = [
    'index.html',
    'writing/scaling-coder-and-upstream-prs.html',
    'writing/zero-token-guardrails-for-ai-agents.html',
    '2021/03/07/getting-started.html',
    '404.html',
  ];
  const attrPattern = /\b(?:href|src)="(\/[^"#?]*)"/g;

  for (const file of htmlFiles) {
    const html = readDist(file);
    for (const match of html.matchAll(attrPattern)) {
      const rawTarget = match[1];
      const normalized = rawTarget === '/' ? 'index.html' : rawTarget.replace(/^\/+/, '');
      const candidate = path.join(distDir, normalized);
      assert.ok(
        fs.existsSync(candidate),
        `Broken internal reference "${rawTarget}" in ${file} (missing ${normalized})`,
      );
    }
  }
});
