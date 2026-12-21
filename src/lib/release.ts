import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { SITE, WINDOWS_INSTALLER_URL } from "../data/site.ts";

const ALLOWED_PREFIX = "https://github.com/Firoj80/MacLattice/releases/download/";
const VERSION_IN_URL = /\/windows-v(\d+\.\d+\.\d+)\//;

type UpdateManifestPayload = {
  version?: string;
  url?: string;
};

export type WindowsRelease = {
  url: string;
  version: string;
};

export function extractReleaseVersion(url: string): string | null {
  const match = url.match(VERSION_IN_URL);
  return match?.[1] ?? null;
}

export function compareSemver(a: string, b: string): number {
  const pa = a.split(".").map((n) => Number.parseInt(n, 10));
  const pb = b.split(".").map((n) => Number.parseInt(n, 10));
  if (pa.length !== 3 || pb.length !== 3 || pa.some(Number.isNaN) || pb.some(Number.isNaN)) {
    return 0;
  }
  for (let i = 0; i < 3; i++) {
    if (pa[i] !== pb[i]) return pa[i] > pb[i] ? 1 : -1;
  }
  return 0;
}

function pickNewerRelease(current: WindowsRelease, candidate: WindowsRelease): WindowsRelease {
  const cmp = compareSemver(candidate.version, current.version);
  return cmp > 0 ? candidate : current;
}

function readBundledManifest(): WindowsRelease | null {
  for (const relPath of ["public/update.json", ".vercel/output/static/update.json"]) {
    const fullPath = join(process.cwd(), relPath);
    if (!existsSync(fullPath)) continue;
    try {
      const raw = JSON.parse(readFileSync(fullPath, "utf8")) as { payload?: string };
      if (!raw.payload) continue;
      const decoded = JSON.parse(
        Buffer.from(raw.payload, "base64").toString("utf8"),
      ) as UpdateManifestPayload;
      if (decoded.url && decoded.url.startsWith(ALLOWED_PREFIX)) {
        const version =
          decoded.version?.trim() || extractReleaseVersion(decoded.url) || SITE.windowsVersion;
        return { url: decoded.url, version };
      }
    } catch {
      // Ignore unreadable/malformed manifest and fall back to configured release URL
    }
  }
  return null;
}

/**
 * Resolve latest Windows installer URL & version.
 * Picks the newest release across bundled public/update.json, bundled SITE config,
 * and optional LICENSE_INSTALLER_URL env override so a stale env var can never downgrade builds.
 */
export function resolveWindowsRelease(
  envOverride: string | undefined = process.env.LICENSE_INSTALLER_URL,
  manifestOverride?: WindowsRelease | null,
): WindowsRelease {
  let best: WindowsRelease = {
    url: WINDOWS_INSTALLER_URL,
    version: SITE.windowsVersion,
  };

  const manifest = manifestOverride === undefined ? readBundledManifest() : manifestOverride;
  if (manifest && manifest.url.startsWith(ALLOWED_PREFIX)) {
    // Prefer signed manifest when versions match since it carries the verified release feed.
    best = compareSemver(manifest.version, best.version) >= 0 ? manifest : best;
  }

  const envUrl = envOverride?.trim();
  if (envUrl && envUrl.startsWith(ALLOWED_PREFIX)) {
    const envVersion = extractReleaseVersion(envUrl);
    if (envVersion && compareSemver(envVersion, best.version) >= 0) {
      best = pickNewerRelease(best, { url: envUrl, version: envVersion });
    }
  }

  return best;
}
