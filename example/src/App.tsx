/**
 * react-native-versionkit — Example App
 * Pure React Native UI. No external UI dependencies.
 */

import React, { useState } from 'react';
import {
  Dimensions,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import {
  VersionBadge,
  VersionText,
  useAppVersion,
  getFormattedVersion,
} from 'react-native-versionkit';

// ─── Tokens ───────────────────────────────────────────────────────────────────

const COLORS = {
  bg: '#0D0D0D',
  surface: '#161616',
  surfaceRaised: '#1F1F1F',
  border: '#2A2A2A',
  accent: '#C8FF00',
  accentMuted: 'rgba(200,255,0,0.08)',
  text: '#F5F5F5',
  textSub: '#888888',
  textMuted: '#444444',
};

// ─── App ──────────────────────────────────────────────────────────────────────

export default function App() {
  const { version, formatted, major, minor, patch } = useAppVersion();
  const [activeTab, setActiveTab] = useState<'components' | 'utils'>('components');

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.bg} />

      {/* ── Top Bar ── */}
      <View style={styles.topBar}>
        <View>
          <Text style={styles.topBarTitle}>react-native-versionkit</Text>
          <Text style={styles.topBarSub}>SDK Demo</Text>
        </View>
        <View style={styles.topBarBadge}>
          <Text style={styles.topBarBadgeText}>{formatted}</Text>
        </View>
      </View>

      {/* ── Tab Bar ── */}
      <View style={styles.tabBar}>
        <Pressable
          style={[styles.tab, activeTab === 'components' && styles.tabActive]}
          onPress={() => setActiveTab('components')}
        >
          <Text style={[styles.tabText, activeTab === 'components' && styles.tabTextActive]}>
            Components
          </Text>
        </Pressable>
        <Pressable
          style={[styles.tab, activeTab === 'utils' && styles.tabActive]}
          onPress={() => setActiveTab('utils')}
        >
          <Text style={[styles.tabText, activeTab === 'utils' && styles.tabTextActive]}>
            Utilities
          </Text>
        </Pressable>
      </View>

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {activeTab === 'components' ? (
          <ComponentsTab version={version} />
        ) : (
          <UtilitiesTab
            version={version}
            formatted={formatted}
            major={major}
            minor={minor}
            patch={patch}
          />
        )}

        <View style={styles.footer}>
          <Text style={styles.footerText}>react-native-versionkit • MIT License</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

// ─── Components Tab ───────────────────────────────────────────────────────────

function ComponentsTab({ version }: { version: string }) {
  return (
    <>
      <SectionCard
        label="VersionBadge"
        tag="position='bottom'"
        description="Overlay badge anchored to the bottom of its container."
      >
        <MockScreen label="HomeScreen.tsx">
          <VersionBadge version={version} position="bottom" overlay />
        </MockScreen>
      </SectionCard>

      <SectionCard
        label="VersionBadge"
        tag="position='top'"
        description="Overlay badge anchored to the top of its container."
      >
        <MockScreen label="SplashScreen.tsx">
          <VersionBadge version={version} position="top" overlay />
        </MockScreen>
      </SectionCard>

      <SectionCard
        label="VersionBadge"
        tag="custom styles"
        description="Fully customisable via badgeStyle and textStyle props."
      >
        <MockScreen label="DarkScreen.tsx" dark>
          <VersionBadge
            version={version}
            position="bottom"
            overlay
            badgeStyle={{ backgroundColor: COLORS.accent, borderRadius: 4 }}
            textStyle={{ color: '#000', fontSize: 11, fontWeight: '800', letterSpacing: 0.8 }}
          />
        </MockScreen>
      </SectionCard>

      <SectionCard
        label="VersionBadge"
        tag="inline / no overlay"
        description="Used inside a settings row without absolute positioning."
      >
        <View style={styles.settingsRow}>
          <View style={styles.settingsRowLeft}>
            <View style={styles.settingsIcon}>
              <Text style={styles.settingsIconText}>📦</Text>
            </View>
            <Text style={styles.settingsRowLabel}>App Version</Text>
          </View>
          <VersionBadge version={version} position="bottom" overlay={false} />
        </View>
      </SectionCard>

      <SectionCard
        label="VersionText"
        tag="inline text"
        description="Lightweight text-only component for About / Settings screens."
      >
        <View style={styles.versionTextExamples}>
          <ExampleRow label="Default">
            <VersionText version={version} />
          </ExampleRow>
          <Divider />
          <ExampleRow label="Styled">
            <VersionText
              version={version}
              style={{ fontSize: 15, color: COLORS.accent, fontWeight: '700' }}
            />
          </ExampleRow>
          <Divider />
          <ExampleRow label="Custom prefix">
            <VersionText
              version={version}
              prefix="Version "
              style={{ color: COLORS.textSub, fontSize: 13 }}
            />
          </ExampleRow>
        </View>
      </SectionCard>
    </>
  );
}

// ─── Utilities Tab ────────────────────────────────────────────────────────────

function UtilitiesTab({
  version,
  formatted,
  major,
  minor,
  patch,
}: {
  version: string;
  formatted: string;
  major: number;
  minor: number;
  patch: number;
}) {
  return (
    <>
      <SectionCard
        label="useAppVersion()"
        tag="hook"
        description="Returns parsed semver parts alongside the formatted string."
      >
        <View style={styles.hookGrid}>
          <HookField label="version" value={version} />
          <HookField label="formatted" value={formatted} accent />
          <HookField label="major" value={String(major)} />
          <HookField label="minor" value={String(minor)} />
          <HookField label="patch" value={String(patch)} />
        </View>
        <CodeBlock>{`const { version, formatted, major, minor, patch } =\n  useAppVersion();\n\n// manual override:\nconst { formatted } = useAppVersion('2.1.0');`}</CodeBlock>
      </SectionCard>

      <SectionCard
        label="getFormattedVersion()"
        tag="utility"
        description="One-shot helper. No hook needed — call it anywhere."
      >
        <View style={styles.utilResult}>
          <Text style={styles.utilResultValue}>{getFormattedVersion()}</Text>
        </View>
        <CodeBlock>{`import { getFormattedVersion } from 'react-native-versionkit';\n\nconst v = getFormattedVersion(); // → "${formatted}"`}</CodeBlock>
      </SectionCard>

      <SectionCard
        label="formatVersion()"
        tag="utility"
        description="Format any raw string to vX.Y.Z. Handles existing prefixes."
      >
        <CodeBlock>{`import { formatVersion } from 'react-native-versionkit';\n\nformatVersion('1.2.3')        // → "v1.2.3"\nformatVersion('v1.2.3')       // → "v1.2.3"\nformatVersion('2.0.0', '#')   // → "#2.0.0"`}</CodeBlock>
      </SectionCard>

      <SectionCard
        label="parseVersion()"
        tag="utility"
        description="Splits a version string into numeric semver parts."
      >
        <CodeBlock>{`import { parseVersion } from 'react-native-versionkit';\n\nparseVersion('${version}')\n// → { major: ${major}, minor: ${minor}, patch: ${patch} }`}</CodeBlock>
      </SectionCard>

      <SectionCard
        label="Version Resolution"
        tag="strategy"
        description="How react-native-versionkit auto-detects your app version at runtime."
      >
        <View style={styles.resolutionList}>
          <ResolutionStep
            step="1"
            label="expo-constants"
            detail="Constants.expoConfig.version"
            recommended
          />
          <ResolutionStep
            step="2"
            label="react-native-device-info"
            detail="DeviceInfo.getVersion()"
          />
          <ResolutionStep
            step="3"
            label="Fallback"
            detail={`Returns "0.0.0" + console.warn`}
            fallback
          />
        </View>
      </SectionCard>
    </>
  );
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function SectionCard({
  label,
  tag,
  description,
  children,
}: {
  label: string;
  tag: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <View style={styles.cardTitleRow}>
          <Text style={styles.cardLabel}>{label}</Text>
          <View style={styles.cardTag}>
            <Text style={styles.cardTagText}>{tag}</Text>
          </View>
        </View>
        <Text style={styles.cardDescription}>{description}</Text>
      </View>
      <View style={styles.cardBody}>{children}</View>
    </View>
  );
}

function MockScreen({
  label,
  dark = false,
  children,
}: {
  label: string;
  dark?: boolean;
  children: React.ReactNode;
}) {
  return (
    <View style={styles.mockWrapper}>
      <View style={[styles.mockStatusBar, dark && styles.mockStatusBarDark]}>
        <Text style={[styles.mockStatusText, dark && styles.mockStatusTextDark]}>9:41</Text>
        <Text style={[styles.mockStatusText, dark && styles.mockStatusTextDark]}>●●●</Text>
      </View>
      <View style={[styles.mockScreen, dark && styles.mockScreenDark]}>
        <View style={styles.mockContent}>
          <View style={[styles.mockLine, { width: '60%' }, dark && styles.mockLineDark]} />
          <View style={[styles.mockLine, { width: '40%', marginTop: 6 }, dark && styles.mockLineDark]} />
        </View>
        {children}
      </View>
      <Text style={styles.mockFileLabel}>{label}</Text>
    </View>
  );
}

function HookField({
  label,
  value,
  accent = false,
}: {
  label: string;
  value: string;
  accent?: boolean;
}) {
  return (
    <View style={styles.hookField}>
      <Text style={styles.hookFieldLabel}>{label}</Text>
      <Text style={[styles.hookFieldValue, accent && styles.hookFieldValueAccent]}>
        {value}
      </Text>
    </View>
  );
}

function ExampleRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <View style={styles.exampleRow}>
      <Text style={styles.exampleRowLabel}>{label}</Text>
      {children}
    </View>
  );
}

function CodeBlock({ children }: { children: string }) {
  return (
    <View style={styles.codeBlock}>
      <Text style={styles.codeText}>{children}</Text>
    </View>
  );
}

function ResolutionStep({
  step,
  label,
  detail,
  recommended = false,
  fallback = false,
}: {
  step: string;
  label: string;
  detail: string;
  recommended?: boolean;
  fallback?: boolean;
}) {
  return (
    <View style={styles.resolutionStep}>
      <View style={[
        styles.resolutionStepNum,
        recommended && styles.resolutionStepNumAccent,
        fallback && styles.resolutionStepNumMuted,
      ]}>
        <Text style={[
          styles.resolutionStepNumText,
          recommended && styles.resolutionStepNumTextAccent,
        ]}>{step}</Text>
      </View>
      <View style={styles.resolutionStepBody}>
        <View style={styles.resolutionStepTop}>
          <Text style={styles.resolutionStepLabel}>{label}</Text>
          {recommended && (
            <View style={styles.recommendedTag}>
              <Text style={styles.recommendedTagText}>recommended</Text>
            </View>
          )}
        </View>
        <Text style={styles.resolutionStepDetail}>{detail}</Text>
      </View>
    </View>
  );
}

function Divider() {
  return <View style={styles.divider} />;
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.bg },

  // Top Bar
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'android' ? 16 : 8,
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  topBarTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.text,
    letterSpacing: -0.3,
  },
  topBarSub: { fontSize: 11, color: COLORS.textSub, marginTop: 1, letterSpacing: 0.5 },
  topBarBadge: {
    backgroundColor: COLORS.accentMuted,
    borderWidth: 1,
    borderColor: COLORS.accent,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  topBarBadgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.accent,
    letterSpacing: 0.5,
    fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace',
  },

  // Tab Bar
  tabBar: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 4,
    gap: 4,
  },
  tab: {
    paddingHorizontal: 16,
    paddingVertical: 7,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  tabActive: { backgroundColor: COLORS.surfaceRaised, borderColor: COLORS.border },
  tabText: { fontSize: 13, fontWeight: '500', color: COLORS.textSub },
  tabTextActive: { color: COLORS.text, fontWeight: '600' },

  // Scroll
  scroll: { padding: 16, paddingBottom: 48, gap: 12 },

  // Card
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    overflow: 'hidden',
  },
  cardHeader: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    gap: 4,
  },
  cardTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  cardLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.text,
    fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace',
  },
  cardTag: {
    backgroundColor: COLORS.accentMuted,
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 5,
  },
  cardTagText: {
    fontSize: 10,
    fontWeight: '600',
    color: COLORS.accent,
    letterSpacing: 0.3,
    fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace',
  },
  cardDescription: { fontSize: 12, color: COLORS.textSub, lineHeight: 17 },
  cardBody: { padding: 16, gap: 12 },

  // Mock Screen
  mockWrapper: { gap: 6 },
  mockStatusBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#E8E4DC',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  },
  mockStatusBarDark: { backgroundColor: '#141414' },
  mockStatusText: { fontSize: 10, color: '#555', fontWeight: '600' },
  mockStatusTextDark: { color: '#444' },
  mockScreen: {
    height: 110,
    backgroundColor: '#F0EBE0',
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
    overflow: 'hidden',
    justifyContent: 'flex-end',
  },
  mockScreenDark: { backgroundColor: '#111111' },
  mockContent: { position: 'absolute', top: 16, left: 16 },
  mockLine: { height: 8, backgroundColor: 'rgba(0,0,0,0.12)', borderRadius: 4 },
  mockLineDark: { backgroundColor: 'rgba(255,255,255,0.08)' },
  mockFileLabel: {
    fontSize: 10,
    color: COLORS.textMuted,
    fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace',
    textAlign: 'right',
  },

  // Hook Grid
  hookGrid: {
    backgroundColor: COLORS.surfaceRaised,
    borderRadius: 10,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  hookField: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  hookFieldLabel: {
    fontSize: 12,
    color: COLORS.textSub,
    fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace',
  },
  hookFieldValue: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.text,
    fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace',
  },
  hookFieldValueAccent: { color: COLORS.accent },

  // Code Block
  codeBlock: {
    backgroundColor: '#0A0A0A',
    borderRadius: 10,
    padding: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  codeText: {
    fontSize: 11.5,
    color: '#A8B5C8',
    fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace',
    lineHeight: 18,
  },

  // Util result
  utilResult: { alignItems: 'center', paddingVertical: 12 },
  utilResultValue: {
    fontSize: 36,
    fontWeight: '800',
    color: COLORS.accent,
    fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace',
    letterSpacing: -1,
  },

  // VersionText examples
  versionTextExamples: {
    backgroundColor: COLORS.surfaceRaised,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
    overflow: 'hidden',
  },
  exampleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  exampleRowLabel: { fontSize: 12, color: COLORS.textSub },
  divider: { height: 1, backgroundColor: COLORS.border, marginHorizontal: 14 },

  // Settings row
  settingsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.surfaceRaised,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  settingsRowLeft: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  settingsIcon: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  settingsIconText: { fontSize: 15 },
  settingsRowLabel: { fontSize: 14, color: COLORS.text, fontWeight: '500' },

  // Resolution steps
  resolutionList: { gap: 10 },
  resolutionStep: { flexDirection: 'row', gap: 12, alignItems: 'flex-start' },
  resolutionStepNum: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: COLORS.surfaceRaised,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  resolutionStepNumAccent: {
    backgroundColor: COLORS.accentMuted,
    borderColor: COLORS.accent,
  },
  resolutionStepNumMuted: { opacity: 0.4 },
  resolutionStepNumText: { fontSize: 12, fontWeight: '700', color: COLORS.textSub },
  resolutionStepNumTextAccent: { color: COLORS.accent },
  resolutionStepBody: { flex: 1, paddingTop: 4, gap: 2 },
  resolutionStepTop: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  resolutionStepLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.text,
    fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace',
  },
  resolutionStepDetail: {
    fontSize: 11,
    color: COLORS.textSub,
    fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace',
  },
  recommendedTag: {
    backgroundColor: COLORS.accentMuted,
    paddingHorizontal: 6,
    paddingVertical: 1,
    borderRadius: 4,
  },
  recommendedTagText: {
    fontSize: 9,
    fontWeight: '700',
    color: COLORS.accent,
    letterSpacing: 0.5,
  },

  // Footer
  footer: { alignItems: 'center', paddingTop: 8 },
  footerText: { fontSize: 11, color: COLORS.textMuted, letterSpacing: 0.5 },
});