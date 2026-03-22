import { Text, StyleSheet } from 'react-native';
import { formatVersion } from '../utils/getVersion';
import type { VersionTextProps } from '../types';

/**
 * VersionText
 *
 * A lightweight inline text component that renders the version string.
 * Use this when you want to embed the version inside your own UI
 * (e.g. Settings screen, About page, footer).
 *
 * @example — Settings screen
 * <VersionText version="1.2.3" />
 * // renders: "v1.2.3"
 *
 * @example — Custom prefix
 * <VersionText version="1.2.3" prefix="Version " />
 * // renders: "Version 1.2.3"
 *
 * @example — Custom style
 * <VersionText
 *   version="1.2.3"
 *   style={{ color: '#888', fontSize: 12 }}
 * />
 */
export function VersionText({
  version,
  style,
  prefix = 'v',
  testID = 'react-native-versionkit-text',
}: VersionTextProps) {
  const formatted = formatVersion(version, prefix);

  return (
    <Text style={[styles.text, style]} testID={testID} numberOfLines={1}>
      {formatted}
    </Text>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  text: {
    fontSize: 12,
    color: '#999999',
    fontWeight: '400',
  },
});
