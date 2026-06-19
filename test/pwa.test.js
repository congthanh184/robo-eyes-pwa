import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

describe('manifest.json', () => {
    const manifest = JSON.parse(readFileSync(join(ROOT, 'public', 'manifest.json'), 'utf-8'));

    it('has name', () => assert.equal(typeof manifest.name, 'string'));
    it('has short_name', () => assert.equal(typeof manifest.short_name, 'string'));
    it('display is standalone', () => assert.equal(manifest.display, 'standalone'));
    it('has start_url', () => assert.equal(typeof manifest.start_url, 'string'));
    it('has icons', () => assert(Array.isArray(manifest.icons) && manifest.icons.length > 0));
});

describe('service-worker', () => {
    it('sw.js exists', () => assert(existsSync(join(ROOT, 'public', 'sw.js'))));
    it('index.html or main.jsx registers service worker', () => {
        const html = readFileSync(join(ROOT, 'index.html'), 'utf-8');
        const main = readFileSync(join(ROOT, 'src', 'main.jsx'), 'utf-8');
        assert(html.includes('/sw.js') || main.includes('/sw.js') || main.includes('serviceWorker'));
    });
    it('index.html links manifest', () => {
        const html = readFileSync(join(ROOT, 'index.html'), 'utf-8');
        assert(html.includes('/manifest.json') || html.includes('manifest'));
    });
});
