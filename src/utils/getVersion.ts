/**
 * react-native-versionkit — getVersion utility
 *
 * Reads app version with graceful fallbacks:
 *   1. expo-constants  (Expo / Expo Go / EAS builds)
 *   2. react-native-device-info  (bare RN, if installed)
 *   3. Falls back to "0.0.0" with a console warning
 *
 * For zero-dependency usage, pass the version manually as a prop
 * and use formatVersion() directly.
 */

// ─── Format Helper ────────────────────────────────────────────────────────────

/**
 * Formats a raw version string to the "vX.Y.Z" format.
 * Handles cases where the "v" prefix is already present.
 *
 * @param version - Raw version string e.g. "1.2.3" or "v1.2.3"
 * @param prefix  - Prefix character. Defaults to "v"
 * @returns Formatted string e.g. "v1.2.3"
 *
 * @example
 * formatVersion("1.2.3")     // → "v1.2.3"
 * formatVersion("v1.2.3")    // → "v1.2.3"
 * formatVersion("2.0.0", "#") // → "#2.0.0"
 */
export function formatVersion(version: string, prefix: string = 'v'): string {
  if (!version || version === '0.0.0') return `${prefix}0.0.0`;
  const clean = version.startsWith(prefix)
    ? version
    : `${prefix}${version}`;
  return clean;
}

// ─── Parse Helper ─────────────────────────────────────────────────────────────

/**
 * Parses a version string into its numeric parts.
 *
 * @param version - Raw version string e.g. "1.2.3"
 * @returns Object with major, minor, patch as numbers
 *
 * @example
 * parseVersion("1.2.3") // → { major: 1, minor: 2, patch: 3 }
 */
export function parseVersion(version: string): {
  major: number;
  minor: number;
  patch: number;
} {
  const clean = version.replace(/^v/, '');
  const parts = clean.split('.').map((p) => parseInt(p, 10) || 0);
  return {
    major: parts[0] ?? 0,
    minor: parts[1] ?? 0,
    patch: parts[2] ?? 0,
  };
}

// ─── Core getVersion ─────────────────────────────────────────────────────────

/**
 * Attempts to auto-detect the app version using available environment tools.
 *
 * Resolution order:
 * 1. expo-constants  → best for Expo / EAS
 * 2. react-native-device-info → best for bare RN
 * 3. Falls back to "0.0.0"
 *
 * For Expo projects, ensure expo-constants is installed:
 *   npx expo install expo-constants
 *
 * For bare RN projects, install react-native-device-info:
 *   npm install react-native-device-info
 *
 * @returns Raw version string e.g. "1.2.3"
 */
export function getVersion(): string {
  // ── Strategy 1: expo-constants ─────────────────────────────────────────────
  try {
    // Dynamic require so this doesn't break in bare RN environments
    // where expo-constants is not installed
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const Constants = require('expo-constants').default;
    const expoVersion =
      Constants?.expoConfig?.version ?? Constants?.manifest?.version;
    if (expoVersion && typeof expoVersion === 'string') {
      return expoVersion;
    }
  } catch {
    // expo-constants not available, try next strategy
  }

  // ── Strategy 2: react-native-device-info ──────────────────────────────────
  try {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const DeviceInfo = require('react-native-device-info').default;
    const deviceVersion = DeviceInfo?.getVersion?.();
    if (deviceVersion && typeof deviceVersion === 'string') {
      return deviceVersion;
    }
  } catch {
    // react-native-device-info not available, fall through
  }

  // ── Fallback ───────────────────────────────────────────────────────────────
  if (__DEV__) {
    console.warn(
      '[react-native-versionkit] Could not auto-detect app version.\n' +
        'Install expo-constants (Expo) or react-native-device-info (bare RN),\n' +
        'or pass the version manually as a prop: <VersionBadge version="1.0.0" />'
    );
  }

  return '0.0.0';
}

// ─── Convenience: getFormattedVersion ────────────────────────────────────────

/**
 * Returns the app version pre-formatted as "vX.Y.Z".
 * Combines getVersion() + formatVersion() in one call.
 *
 * @example
 * const version = getFormattedVersion(); // → "v1.2.3"
 */
export function getFormattedVersion(): string {
  return formatVersion(getVersion());
}
