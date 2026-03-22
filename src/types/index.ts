import type { StyleProp, TextStyle, ViewStyle } from 'react-native';

// ─── Position ────────────────────────────────────────────────────────────────

export type VersionBadgePosition = 'top' | 'bottom';

// ─── Version Source Strategy ─────────────────────────────────────────────────

export type VersionSource = 'expo-constants' | 'package-json' | 'manual';

// ─── Changelog Entry ─────────────────────────────────────────────────────────

export interface ChangelogEntry {
  version: string;
  date: string;
  notes: string[];
}

export interface ChangelogData {
  version: string;
  entries: ChangelogEntry[];
}

// ─── VersionBadge Props ───────────────────────────────────────────────────────

export interface VersionBadgeProps {
  /**
   * The app version string. Pass the result of getVersion() or any string.
   * Will be formatted as "v1.0.0" unless prefixed already.
   * @example "1.0.0" → displays "v1.0.0"
   */
  version: string;

  /**
   * Position the badge at the top or bottom of its container.
   * @default 'bottom'
   */
  position?: VersionBadgePosition;

  /**
   * Custom styles for the outer container View.
   */
  containerStyle?: StyleProp<ViewStyle>;

  /**
   * Custom styles for the badge pill View.
   */
  badgeStyle?: StyleProp<ViewStyle>;

  /**
   * Custom styles for the version text.
   */
  textStyle?: StyleProp<TextStyle>;

  /**
   * Whether to show the badge as an overlay (absolute positioned).
   * @default false
   */
  overlay?: boolean;

  /**
   * Test ID for testing.
   */
  testID?: string;
}

// ─── VersionText Props ────────────────────────────────────────────────────────

export interface VersionTextProps {
  /**
   * The app version string.
   */
  version: string;

  /**
   * Custom styles for the text.
   */
  style?: StyleProp<TextStyle>;

  /**
   * Prefix to use. Defaults to "v".
   * @default 'v'
   */
  prefix?: string;

  /**
   * Test ID for testing.
   */
  testID?: string;
}

// ─── useAppVersion Hook Return ────────────────────────────────────────────────

export interface UseAppVersionReturn {
  version: string;
  formatted: string; // e.g. "v1.0.0"
  major: number;
  minor: number;
  patch: number;
}
