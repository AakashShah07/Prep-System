import React from 'react';
import { View, StyleSheet, ScrollView, Text, Switch, Alert } from 'react-native';
import { COLORS, FONTS, SPACING } from '../../src/constants/theme';
import { sf, s, hp } from '../../src/utils/responsive';
import { useGameStore } from '../../src/store/useGameStore';
import { SystemPanel } from '../../src/components/ui/SystemPanel';
import { NeonButton } from '../../src/components/ui/NeonButton';

export default function SettingsScreen() {
  const settings = useGameStore(s => s.settings);
  const updateSettings = useGameStore(s => s.updateSettings);
  const resetProgress = useGameStore(s => s.resetProgress);
  const player = useGameStore(s => s.player);

  const handleReset = () => {
    Alert.alert(
      'SYSTEM WARNING',
      'All progress, stats, and achievements will be permanently erased. This action cannot be reversed.',
      [
        { text: 'CANCEL', style: 'cancel' },
        { text: 'RESET', style: 'destructive', onPress: resetProgress },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.headerLabel}>SYSTEM CONFIG</Text>
          <View style={styles.headerLine} />
          <Text style={styles.headerTitle}>SETTINGS</Text>
        </View>

        <SystemPanel glowColor={COLORS.primary}>
          <Text style={styles.sectionLabel}>PREFERENCES</Text>

          <View style={styles.settingRow}>
            <View>
              <Text style={styles.settingLabel}>Sound Effects</Text>
              <Text style={styles.settingDesc}>Quest clear, level up, system sounds</Text>
            </View>
            <Switch
              value={settings.soundEnabled}
              onValueChange={(val) => updateSettings({ soundEnabled: val })}
              trackColor={{ false: COLORS.surfaceBorder, true: COLORS.primary + '50' }}
              thumbColor={settings.soundEnabled ? COLORS.primary : COLORS.textMuted}
            />
          </View>

          <View style={styles.divider} />

          <View style={styles.settingRow}>
            <View>
              <Text style={styles.settingLabel}>Haptic Feedback</Text>
              <Text style={styles.settingDesc}>Vibration on interactions</Text>
            </View>
            <Switch
              value={settings.hapticsEnabled}
              onValueChange={(val) => updateSettings({ hapticsEnabled: val })}
              trackColor={{ false: COLORS.surfaceBorder, true: COLORS.primary + '50' }}
              thumbColor={settings.hapticsEnabled ? COLORS.primary : COLORS.textMuted}
            />
          </View>
        </SystemPanel>

        <SystemPanel glowColor={COLORS.secondary}>
          <Text style={styles.sectionLabel}>HUNTER DATA</Text>
          <View style={styles.infoGrid}>
            <InfoItem label="LEVEL" value={String(player.level)} />
            <InfoItem label="RANK" value={player.rank} />
            <InfoItem label="STREAK" value={`${player.streak}d`} />
            <InfoItem label="BADGES" value={`${player.achievements.length}`} />
          </View>
        </SystemPanel>

        <SystemPanel glowColor={COLORS.danger}>
          <Text style={[styles.sectionLabel, { color: COLORS.danger }]}>DANGER ZONE</Text>
          <Text style={styles.dangerDesc}>
            Reset all progress, stats, and achievements. This action cannot be reversed.
          </Text>
          <NeonButton
            title="RESET ALL DATA"
            onPress={handleReset}
            color={COLORS.danger}
            style={styles.resetButton}
          />
        </SystemPanel>

        <SystemPanel glowColor={COLORS.textMuted} noBorder>
          <View style={styles.about}>
            <Text style={styles.aboutTitle}>PREP SYSTEM v1.0</Text>
            <View style={styles.aboutDivider} />
            <Text style={styles.aboutText}>Solo Leveling Inspired Prep Tracker</Text>
            <Text style={styles.aboutText}>Infosys Round 2 // May 9-22, 2026</Text>
          </View>
        </SystemPanel>
      </ScrollView>
    </View>
  );
}

function InfoItem({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.infoItem}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    padding: SPACING.lg,
    paddingTop: hp(7),
    paddingBottom: s(100),
  },
  header: {
    alignItems: 'center',
    marginBottom: SPACING.lg,
    gap: s(4),
  },
  headerLabel: {
    color: COLORS.textMuted,
    fontSize: sf(9),
    fontFamily: FONTS.heading,
    letterSpacing: 4,
  },
  headerLine: {
    width: s(30),
    height: 1,
    backgroundColor: COLORS.primary + '40',
    marginVertical: s(4),
  },
  headerTitle: {
    color: COLORS.primary,
    fontSize: sf(20),
    fontFamily: FONTS.headingExtra,
    letterSpacing: 3,
    textShadowColor: COLORS.primaryGlow,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10,
  },
  sectionLabel: {
    color: COLORS.textMuted,
    fontSize: sf(9),
    fontFamily: FONTS.heading,
    letterSpacing: 3,
    marginBottom: SPACING.md,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: SPACING.md,
  },
  settingLabel: {
    color: COLORS.textPrimary,
    fontSize: sf(14),
    fontFamily: FONTS.body,
  },
  settingDesc: {
    color: COLORS.textMuted,
    fontSize: sf(10),
    fontFamily: FONTS.bodyRegular,
    marginTop: s(2),
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.surfaceBorder,
  },
  infoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.lg,
  },
  infoItem: {
    width: '45%',
    gap: s(4),
  },
  infoLabel: {
    color: COLORS.textMuted,
    fontSize: sf(8),
    fontFamily: FONTS.heading,
    letterSpacing: 3,
  },
  infoValue: {
    color: COLORS.primary,
    fontSize: sf(22),
    fontFamily: FONTS.headingExtra,
    textShadowColor: COLORS.primaryGlow,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 8,
  },
  dangerDesc: {
    color: COLORS.textMuted,
    fontSize: sf(11),
    fontFamily: FONTS.bodyRegular,
    marginBottom: SPACING.lg,
    lineHeight: sf(17),
  },
  resetButton: {
    marginTop: SPACING.sm,
  },
  about: {
    alignItems: 'center',
    gap: s(6),
  },
  aboutTitle: {
    color: COLORS.textMuted,
    fontSize: sf(10),
    fontFamily: FONTS.heading,
    letterSpacing: 4,
  },
  aboutDivider: {
    width: s(20),
    height: 1,
    backgroundColor: COLORS.surfaceBorder,
  },
  aboutText: {
    color: COLORS.textMuted,
    fontSize: sf(10),
    fontFamily: FONTS.bodyRegular,
    opacity: 0.6,
  },
});
