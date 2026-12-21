import assert from 'node:assert/strict';
import { test } from 'node:test';
import { SITE, WINDOWS_INSTALLER_URL } from '../src/data/site.ts';
import { compareSemver, extractReleaseVersion, resolveWindowsRelease } from '../src/lib/release.ts';

test('ignores stale LICENSE_INSTALLER_URL env override older than shipped release', () => {
  const staleEnv = 'https://github.com/Firoj80/MacLattice/releases/download/windows-v0.1.13/ScanMyDisk-Setup-x64.exe';
  const resolved = resolveWindowsRelease(staleEnv, {
    url: WINDOWS_INSTALLER_URL,
    version: SITE.windowsVersion,
  });
  assert.equal(resolved.url, WINDOWS_INSTALLER_URL);
  assert.equal(resolved.version, SITE.windowsVersion);
});

test('allows LICENSE_INSTALLER_URL env override when version is newer than bundled build', () => {
  const newerEnv = 'https://github.com/Firoj80/MacLattice/releases/download/windows-v0.1.99/ScanMyDisk-Setup-x64.exe';
  const resolved = resolveWindowsRelease(newerEnv, {
    url: WINDOWS_INSTALLER_URL,
    version: SITE.windowsVersion,
  });
  assert.equal(resolved.url, newerEnv);
  assert.equal(resolved.version, '0.1.99');
});

test('prefers bundled SITE config if manifest parses older', () => {
  const resolved = resolveWindowsRelease('', {
    url: 'https://github.com/Firoj80/MacLattice/releases/download/windows-v0.1.12/ScanMyDisk-Setup-x64.exe',
    version: '0.1.12',
  });
  assert.equal(resolved.url, WINDOWS_INSTALLER_URL);
  assert.equal(resolved.version, SITE.windowsVersion);
});

test('parses and compares semantic release versions accurately', () => {
  assert.equal(
    extractReleaseVersion('https://github.com/Firoj80/MacLattice/releases/download/windows-v0.1.15/ScanMyDisk-Setup-x64.exe'),
    '0.1.15',
  );
  assert.equal(compareSemver('0.1.15', '0.1.13'), 1);
  assert.equal(compareSemver('0.1.13', '0.1.15'), -1);
  assert.equal(compareSemver('0.1.15', '0.1.15'), 0);
});
