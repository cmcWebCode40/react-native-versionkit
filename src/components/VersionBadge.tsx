import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  type ViewStyle,
  type TextStyle,
} from 'react-native';
import { formatVersion } from '../utils/getVersion';
import type { VersionBadgeProps } from '../types';

/**
 * VersionBadge
 *
 * Displays the app version as a styled pill badge.
 * Supports top/bottom positioning and full style customization.
 *
 * @example — Basic
 * <VersionBadge version="1.2.3" />
 *
 * @example — Bottom overlay
 * <VersionBadge version="1.2.3" position="bottom" overlay />
 *
 * @example — Custom styles
 * <VersionBadge
 *   version="1.2.3"
 *   position="top"
 *   badgeStyle={{ backgroundColor: '#1a1a2e' }}
 *   textStyle={{ color: '#00ff88', fontWeight: '700' }}
 * />
 *
 * @example — With hook (auto-detect)
 * import { VersionBadge, useAppVersion } from 'react-native-versionkit';
 * const { version } = useAppVersion();
 * <VersionBadge version={version} position="bottom" />
 */
export function VersionBadge({
  version,
  position = 'bottom',
  containerStyle,
  badgeStyle,
  textStyle,
  overlay = false,
  testID = 'react-native-versionkit-badge',
}: VersionBadgeProps) {
  const formatted = formatVersion(version);

  const containerStyles: ViewStyle[] = [
    styles.container,
    position === 'top' ? styles.positionTop : styles.positionBottom,
    overlay ? styles.overlay : styles.relative,
    ...(containerStyle ? [containerStyle as ViewStyle] : []),
  ];

  const badgeStyles: ViewStyle[] = [
    styles.badge,
    ...(badgeStyle ? [badgeStyle as ViewStyle] : []),
  ];

  const textStyles: TextStyle[] = [
    styles.text,
    ...(textStyle ? [textStyle as TextStyle] : []),
  ];

  return (
    <View style={containerStyles} testID={testID} pointerEvents="none">
      <View style={badgeStyles}>
        <Text style={textStyles} numberOfLines={1}>
          {formatted}
        </Text>
      </View>
    </View>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  // Positioning
  positionTop: {
    justifyContent: 'flex-start',
    paddingTop: 8,
  },
  positionBottom: {
    justifyContent: 'flex-end',
    paddingBottom: 8,
  },
  // Layout modes
  overlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    zIndex: 999,
    top: undefined,
    bottom: undefined,
  },
  relative: {
    position: 'relative',
  },
  // Badge pill
  badge: {
    backgroundColor: 'rgba(0, 0, 0, 0.55)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    alignSelf: 'center',
  },
  // Version text
  text: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
});
