import test from 'node:test';
import assert from 'node:assert/strict';
import {
  classifyNavigationTarget,
  normalizeBasePath,
  resolveInstallAvailability,
  resolveOnlineGuardState,
  shouldNeverCacheUrl,
} from './pwaLogic.ts';

test('shouldNeverCacheUrl blocks sensitive paths and query params', () => {
  assert.equal(shouldNeverCacheUrl('https://example.org/api/cases'), true);
  assert.equal(shouldNeverCacheUrl('https://example.org/passport/verify'), true);
  assert.equal(shouldNeverCacheUrl('https://example.org/confidential/report'), true);
  assert.equal(shouldNeverCacheUrl('https://example.org/auth/login'), true);
  assert.equal(shouldNeverCacheUrl('https://example.org/?token=abc'), true);
  assert.equal(shouldNeverCacheUrl('https://example.org/?passport=123'), true);

  assert.equal(shouldNeverCacheUrl('https://example.org/-himoya-platform/'), false);
  assert.equal(
    shouldNeverCacheUrl('https://example.org/-himoya-platform/pwa-192x192.png'),
    false
  );
  assert.equal(
    shouldNeverCacheUrl('https://example.org/-himoya-platform/offline.html'),
    false
  );
});

test('normalizeBasePath preserves root and GitHub Pages subpath', () => {
  assert.equal(normalizeBasePath('/'), '/');
  assert.equal(normalizeBasePath('/-himoya-platform/'), '/-himoya-platform/');
  assert.equal(normalizeBasePath('-himoya-platform'), '/-himoya-platform/');
});

test('classifyNavigationTarget distinguishes SPA shell, offline page, and other paths', () => {
  assert.equal(classifyNavigationTarget('/-himoya-platform/', '/-himoya-platform/'), 'shell');
  assert.equal(
    classifyNavigationTarget('/-himoya-platform/index.html', '/-himoya-platform/'),
    'shell'
  );
  assert.equal(
    classifyNavigationTarget('/-himoya-platform/offline.html', '/-himoya-platform/'),
    'offline'
  );
  assert.equal(
    classifyNavigationTarget('/-himoya-platform/unknown-page', '/-himoya-platform/'),
    'other'
  );
  assert.equal(classifyNavigationTarget('/', '/'), 'shell');
  assert.equal(classifyNavigationTarget('/offline.html', '/'), 'offline');
  assert.equal(classifyNavigationTarget('/missing', '/'), 'other');
});

test('resolveInstallAvailability never promotes fake prompt when unavailable', () => {
  assert.equal(
    resolveInstallAvailability({
      isInstalled: true,
      hasDeferredPrompt: true,
      isIOS: false,
    }),
    'installed'
  );
  assert.equal(
    resolveInstallAvailability({
      isInstalled: false,
      hasDeferredPrompt: true,
      isIOS: false,
    }),
    'prompt-available'
  );
  assert.equal(
    resolveInstallAvailability({
      isInstalled: false,
      hasDeferredPrompt: false,
      isIOS: true,
    }),
    'ios-manual'
  );
  assert.equal(
    resolveInstallAvailability({
      isInstalled: false,
      hasDeferredPrompt: false,
      isIOS: false,
    }),
    'chrome-manual'
  );
});

test('resolveOnlineGuardState enforces online-only mode accurately', () => {
  assert.equal(resolveOnlineGuardState(true), true);
  assert.equal(resolveOnlineGuardState(false), false);
  assert.equal(resolveOnlineGuardState(undefined), true);
});
