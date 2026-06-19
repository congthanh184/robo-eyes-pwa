import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

function readHtml() {
    return readFileSync(join(ROOT, 'index.html'), 'utf-8');
}

function readManifest() {
    return JSON.parse(readFileSync(join(ROOT, 'public', 'manifest.json'), 'utf-8'));
}

function readMain() {
    return readFileSync(join(ROOT, 'src', 'main.jsx'), 'utf-8');
}

function hasMeta(html, name, content) {
    const re = new RegExp(`<meta[^>]+name=["']${name}["'][^>]+content=["']${content}["']`);
    const re2 = new RegExp(`<meta[^>]+content=["']${content}["'][^>]+name=["']${name}["']`);
    return re.test(html) || re2.test(html);
}

function hasLink(html, rel, href) {
    const re = new RegExp(`<link[^>]+rel=["']${rel}["'][^>]+href=["']${href}["']`);
    const re2 = new RegExp(`<link[^>]+href=["']${href}["'][^>]+rel=["']${rel}["']`);
    return re.test(html) || re2.test(html);
}

describe('manifest.json — core', () => {
    const manifest = readManifest();

    it('has name (string)', () => assert.equal(typeof manifest.name, 'string'));
    it('has short_name (string)', () => assert.equal(typeof manifest.short_name, 'string'));
    it('display is standalone', () => assert.equal(manifest.display, 'standalone'));
    it('has start_url (string)', () => assert.equal(typeof manifest.start_url, 'string'));
    it('has background_color', () => assert.equal(typeof manifest.background_color, 'string'));
    it('has theme_color', () => assert.equal(typeof manifest.theme_color, 'string'));
    it('has id', () => assert.equal(typeof manifest.id, 'string'));
});

describe('manifest.json — icons', () => {
    const manifest = readManifest();

    it('icons is a non-empty array', () => assert(Array.isArray(manifest.icons) && manifest.icons.length > 0));

    it('has 192x192 icon', () => {
        const icon = manifest.icons.find(i => i.sizes === '192x192');
        assert(icon, 'missing 192x192 icon');
        assert.equal(icon.type, 'image/png');
    });

    it('has 512x512 icon', () => {
        const icon = manifest.icons.find(i => i.sizes === '512x512');
        assert(icon, 'missing 512x512 icon');
        assert.equal(icon.type, 'image/png');
    });

    it('all icons have purpose field for adaptive icon support', () => {
        for (const icon of manifest.icons) {
            assert(icon.purpose, `icon ${icon.src} missing purpose`);
            assert(icon.purpose.includes('any'), `icon ${icon.src} purpose must include "any"`);
        }
    });
});

describe('manifest.json — icon files on disk', () => {
    it('icon-192.png exists', () => assert(existsSync(join(ROOT, 'public', 'icon-192.png'))));
    it('icon-512.png exists', () => assert(existsSync(join(ROOT, 'public', 'icon-512.png'))));

    it('icon-192.png is a valid PNG', () => {
        const buf = readFileSync(join(ROOT, 'public', 'icon-192.png'));
        assert(buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4E && buf[3] === 0x47, 'not a PNG');
    });

    it('icon-512.png is a valid PNG', () => {
        const buf = readFileSync(join(ROOT, 'public', 'icon-512.png'));
        assert(buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4E && buf[3] === 0x47, 'not a PNG');
    });
});

describe('index.html — PWA meta tags', () => {
    const html = readHtml();

    it('links manifest.json', () => assert(hasLink(html, 'manifest', '/manifest.json')));
    it('has apple-mobile-web-app-capable', () => assert(hasMeta(html, 'apple-mobile-web-app-capable', 'yes')));
    it('has apple-mobile-web-app-status-bar-style', () => assert(html.includes('apple-mobile-web-app-status-bar-style')));
    it('has apple-mobile-web-app-title', () => assert(html.includes('apple-mobile-web-app-title')));
    it('has theme-color meta tag', () => assert(html.includes('name="theme-color"')));
    it('has viewport-fit=cover for notch handling', () => assert(html.includes('viewport-fit=cover')));
    it('links apple-touch-icon', () => assert(hasLink(html, 'apple-touch-icon', '/icon-192.png')));
    it('links favicon', () => assert(html.includes('favicon')));
});

describe('service worker', () => {
    it('sw.js exists in public/', () => assert(existsSync(join(ROOT, 'public', 'sw.js'))));

    it('sw.js has install handler', () => {
        const sw = readFileSync(join(ROOT, 'public', 'sw.js'), 'utf-8');
        assert(sw.includes('install'), 'sw.js missing install event');
    });

    it('sw.js has activate handler', () => {
        const sw = readFileSync(join(ROOT, 'public', 'sw.js'), 'utf-8');
        assert(sw.includes('activate'), 'sw.js missing activate event');
    });

    it('sw.js has fetch handler', () => {
        const sw = readFileSync(join(ROOT, 'public', 'sw.js'), 'utf-8');
        assert(sw.includes('fetch'), 'sw.js missing fetch event');
    });

    it('main.jsx registers the service worker', () => {
        const main = readMain();
        assert(main.includes('serviceWorker'), 'main.jsx missing serviceWorker check');
        assert(main.includes('/sw.js'), 'main.jsx missing sw.js registration');
    });
});
