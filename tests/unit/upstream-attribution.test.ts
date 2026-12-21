import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

// Weasley Podex is a fork of CLI-JAW (MIT). These checks keep the upstream
// copyright and permission notice, and the license metadata that goes with
// it, from being dropped again by a rename or a metadata rewrite.

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const read = (path: string): string => readFileSync(join(root, path), 'utf8').replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');

const UPSTREAM_URL = 'https://github.com/lidge-ai/cli-jaw';
const UPSTREAM_COPYRIGHT = 'Copyright (c) 2026 CLI-Jaw Contributors';
// sha256 of LICENSE at lidge-ai/cli-jaw tag v2.2.9 (cfecea60f2af7ba870a89c1fbd271aebc20eacd5), LF line endings.
const UPSTREAM_LICENSE_SHA256 = '92ecc936c28b4aea44cf73a0ffcf160f1a9d080ccba80b450f8c9bd72cd31315';

test('upstream MIT license text is kept verbatim', () => {
    const text = read('LICENSES/MIT-CLI-JAW.txt');
    assert.equal(createHash('sha256').update(text).digest('hex'), UPSTREAM_LICENSE_SHA256);
    assert.ok(text.includes(UPSTREAM_COPYRIGHT));
    assert.ok(text.includes('Permission is hereby granted, free of charge'));
});

test('NOTICE and the root LICENSE credit CLI-JAW and point at the upstream license', () => {
    const notice = read('NOTICE');
    assert.ok(notice.includes(UPSTREAM_URL));
    assert.ok(notice.includes(UPSTREAM_COPYRIGHT));
    assert.ok(notice.includes('LICENSES/MIT-CLI-JAW.txt'));
    assert.ok(notice.includes('cfecea60f2af7ba870a89c1fbd271aebc20eacd5'));

    // GitHub's License tab shows only the root LICENSE (Apache-2.0), so its
    // copyright line must also name the MIT-licensed CLI-JAW portion.
    const license = read('LICENSE');
    assert.ok(license.includes('Portions Copyright (c) 2026 CLI-Jaw Contributors'),
        'LICENSE copyright line must credit CLI-Jaw Contributors');
    assert.ok(license.includes('LICENSES/MIT-CLI-JAW.txt'), 'LICENSE must point at the upstream MIT text');
});

test('every README starts with the fork notice', () => {
    for (const path of ['README.md', 'README.ko.md', 'README.ja.md', 'README.zh-CN.md']) {
        const readme = read(path);
        assert.ok(readme.startsWith('> **Fork notice:**'), `${path} must start with the fork notice`);
        const banner = readme.slice(0, readme.indexOf('\n'));
        assert.ok(banner.includes(UPSTREAM_URL), `${path} fork notice must link the upstream`);
        assert.ok(banner.includes('LICENSES/MIT-CLI-JAW.txt'), `${path} fork notice must link the upstream license`);
    }
});

test('GitHub Pages footers credit CLI-JAW and state both licenses', () => {
    // docs/ is deployed as the public website by .github/workflows/pages.yml.
    for (const path of ['docs/index.html', 'docs/windows.html']) {
        const html = read(path);
        const footer = html.slice(html.lastIndexOf('<footer'), html.lastIndexOf('</footer>'));
        assert.ok(footer.length > 0, `${path} must have a footer`);
        assert.ok(footer.includes(`href="${UPSTREAM_URL}"`), `${path} footer must link the upstream`);
        assert.ok(footer.includes('Apache-2.0 AND MIT'), `${path} footer must state both licenses`);
        assert.ok(!/Apache-2\.0 License/.test(footer), `${path} footer must not claim Apache-2.0 alone`);
    }
    assert.ok(read('docs/windows.html').includes('Made with ❤️ by the CLI-JAW community'),
        'docs/windows.html must keep the upstream community credit');
});

test('package metadata declares the MIT upstream portion and ships its license', () => {
    const pkg = JSON.parse(read('package.json'));
    assert.equal(pkg.license, 'Apache-2.0 AND MIT');
    assert.ok(pkg.files.includes('LICENSES/'), 'npm package must include LICENSES/');
    assert.ok(pkg.files.includes('NOTICE'), 'npm package must include NOTICE');
    assert.ok(
        (pkg.contributors ?? []).some((entry: string) => entry.includes('CLI-Jaw Contributors') && entry.includes(UPSTREAM_URL)),
        'package.json contributors must credit CLI-Jaw Contributors',
    );

    const electronPkg = JSON.parse(read('electron/package.json'));
    assert.equal(electronPkg.license, 'Apache-2.0 AND MIT');
});

test('upstream-derived sub-packages keep their upstream MIT license field', () => {
    const jwc = JSON.parse(read('electron/sidecar/jawcode/packages/jwc/package.json'));
    assert.equal(jwc.license, 'MIT');
    assert.match(read('native/claude-e/Cargo.toml'), /^license = "MIT"$/m);
});

test('lockfiles keep per-package license metadata', () => {
    for (const path of ['package-lock.json', 'electron/package-lock.json']) {
        const lock = JSON.parse(read(path));
        const entries = Object.entries(lock.packages as Record<string, { license?: string }>);
        assert.equal(lock.packages[''].license, 'Apache-2.0 AND MIT', `${path} root license must match package.json`);
        const dependencyEntries = entries.filter(([key]) => key !== '');
        const licensed = dependencyEntries.filter(([, entry]) => typeof entry.license === 'string');
        // Upstream v2.2.9 lists a license for all but a handful of entries; a
        // bulk strip would drop this ratio to zero.
        assert.ok(licensed.length >= dependencyEntries.length * 0.9,
            `${path}: only ${licensed.length} of ${dependencyEntries.length} entries carry a license field`);
    }
});
