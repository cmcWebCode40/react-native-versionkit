/**
 * react-native-versionkit
 *
 * A lightweight React Native SDK for displaying app version badges,
 * inline version text, and (Phase 2) changelogs.
 *
 * Supports Expo and bare React Native out of the box.
 *
 * ─── Quick Start ─────────────────────────────────────────────────────────────
 *
 * Option A — Auto-detect version (Expo):
 *   import { VersionBadge, useAppVersion } from 'react-native-versionkit';
 *   const { version } = useAppVersion();
 *   <VersionBadge version={version} position="bottom" />
 *
 * Option B — Manual version (zero dependencies):
 *   import { VersionBadge } from 'react-native-versionkit';
 *   <VersionBadge version="1.2.3" position="top" />
 *
 * Option C — Inline text:
 *   import { VersionText, getFormattedVersion } from 'react-native-versionkit';
 *   <VersionText version={getFormattedVersion()} />
 *
 * ─────────────────────────────────────────────────────────────────────────────
 */

// Components
export { VersionBadge } from './components/VersionBadge';
export { VersionText } from './components/VersionText';

// Hook
export { useAppVersion } from './utils/useAppVersion';

// Utilities
export {
  getVersion,
  getFormattedVersion,
  formatVersion,
  parseVersion,
} from './utils/getVersion';

// Types
export type {
  VersionBadgeProps,
  VersionBadgePosition,
  VersionTextProps,
  VersionSource,
  ChangelogEntry,
  ChangelogData,
  UseAppVersionReturn,
} from './types';
