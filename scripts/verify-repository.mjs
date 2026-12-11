import {execFileSync} from 'node:child_process';
import {readFileSync, existsSync} from 'node:fs';
import assert from 'node:assert/strict';
const git = (...args) => execFileSync('git', args, {encoding:'utf8'}).trim();
const base = process.env.VERIFY_BASE || 'origin/main';
const required = ['AGENTS.md', 'CONTRIBUTING.md', 'docs/WORKFLOW.md', 'docs/CHECKPOINT.md', '.github/PULL_REQUEST_TEMPLATE.md', '.github/workflows/verify.yml'];
for (const file of required) assert(existsSync(file), `Missing required file: ${file}`);
const files = git('ls-files', '-z').split('\0').filter(Boolean);
for (const file of files) {
  assert(!/(^|\/)\.env($|\.)/.test(file) || /\.env\.(example|sample|template)$/.test(file), `Private environment file tracked: ${file}`);
  assert(!/\.(p12|pfx|jks|keystore|pem|key|sqlite|sqlite3)$/.test(file), `Private credential or database file tracked: ${file}`);
}
for (const file of required) {
  const content = readFileSync(file, 'utf8');
  assert(!/^(<{7}|={7}|>{7})( |$)/m.test(content), `Unresolved merge conflict: ${file}`);
}
if (existsSync('package.json')) JSON.parse(readFileSync('package.json', 'utf8'));
if (existsSync('package-lock.json')) JSON.parse(readFileSync('package-lock.json', 'utf8'));
git('diff', '--check', `${base}...HEAD`);
if (process.argv.includes('--require-governance-only')) {
  const changed = git('diff', '--name-only', `${base}...HEAD`).split('\n').filter(Boolean);
  const allowed = /^(AGENTS\.md|CONTRIBUTING\.md|README\.md|docs\/|\.github\/|scripts\/verify-repository\.mjs$)/;
  const product = changed.filter(file => !allowed.test(file));
  assert.equal(product.length, 0, `Product changes require scripts/verify-product.sh with offline tests/typecheck/build. Uncovered files: ${product.join(', ')}`);
}
console.log('Repository rules verified. This result alone does not certify product behavior or production parity.');
