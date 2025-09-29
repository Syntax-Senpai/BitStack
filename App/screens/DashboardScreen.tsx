
import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { colors, commonStyles } from '../styles/commonStyles';
import DashboardCard from '../components/DashboardCard';
import ProgressRing from '../components/ProgressRing';
import { mockEnergyData, mockUserProgress } from '../data/mockData';

export default function DashboardScreen() {
  const todayData = mockEnergyData[0];
  const weeklyConsumption = mockEnergyData.reduce((sum, data) => sum + data.consumption, 0);
  const weeklyCost = mockEnergyData.reduce((sum, data) => sum + data.cost, 0);
  const weeklyCo2 = mockEnergyData.reduce((sum, data) => sum + data.co2Saved, 0);

  return (
    <ScrollView style={commonStyles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={commonStyles.title}>Energy Dashboard</Text>
        <Text style={commonStyles.textSecondary}>
          Track your sustainability impact in real-time
        </Text>
      </View>

      {/* Today's Overview */}
      <View style={styles.section}>
        <Text style={commonStyles.subtitle}>Today's Impact</Text>
        <View style={styles.cardRow}>
          <DashboardCard
            title="Energy Used"
            value={`${todayData.consumption} kWh`}
            icon="⚡"
            color={colors.accent}
            trend="down"
            trendValue="5% vs yesterday"
          />
          <DashboardCard
            title="CO₂ Saved"
            value={`${todayData.co2Saved} kg`}
            icon="🌱"
            color={colors.success}
            trend="up"
            trendValue="12% vs yesterday"
          />
        </View>
        <View style={styles.cardRow}>
          <DashboardCard
            title="Cost Saved"
            value={`$${todayData.cost.toFixed(2)}`}
            icon="💰"
            color={colors.warning}
            trend="up"
            trendValue="8% vs yesterday"
          />
          <DashboardCard
            title="Efficiency"
            value="87%"
            icon="📊"
            color={colors.primary}
            trend="up"
            trendValue="3% vs yesterday"
          />
        </View>
      </View>

      {/* Weekly Progress Ring */}
      <View style={styles.section}>
        <Text style={commonStyles.subtitle}>Weekly Progress</Text>
        <View style={[commonStyles.card, styles.progressCard]}>
          <ProgressRing progress={75} size={150} color={colors.primary}>
            <Text style={styles.progressValue}>75%</Text>
            <Text style={styles.progressLabel}>of goal</Text>
          </ProgressRing>
          <View style={styles.progressStats}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{weeklyConsumption.toFixed(1)} kWh</Text>
              <Text style={styles.statLabel}>Total Consumption</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{weeklyCo2.toFixed(1)} kg</Text>
              <Text style={styles.statLabel}>CO₂ Saved</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>${weeklyCost.toFixed(2)}</Text>
              <Text style={styles.statLabel}>Cost Saved</Text>
            </View>
          </View>
        </View>
      </View>

      {/* Current Streak */}
      <View style={styles.section}>
        <Text style={commonStyles.subtitle}>Sustainability Streak</Text>
        <View style={[commonStyles.card, styles.streakCard]}>
          <View style={styles.streakHeader}>
            <Text style={styles.streakNumber}>{mockUserProgress.currentStreak}</Text>
            <Text style={styles.streakLabel}>days</Text>
          </View>
          <Text style={styles.streakDescription}>
            Keep it up! You're on a {mockUserProgress.currentStreak}-day streak of sustainable energy usage.
          </Text>
          <View style={styles.streakProgress}>
            <View style={styles.streakDots}>
              {Array.from({ length: 7 }, (_, i) => (
                <View
                  key={i}
                  style={[
                    styles.streakDot,
                    i < (mockUserProgress.currentStreak % 7) && styles.streakDotActive
                  ]}
                />
              ))}
            </View>
            <Text style={styles.streakGoal}>Goal: 7 days</Text>
          </View>
        </View>
      </View>

      {/* Energy Sources */}
      <View style={styles.section}>
        <Text style={commonStyles.subtitle}>Energy Sources Today</Text>
        <View style={[commonStyles.card, styles.sourcesCard]}>
          <View style={styles.sourceItem}>
            <View style={[styles.sourceIndicator, { backgroundColor: colors.warning }]} />
            <Text style={styles.sourceName}>Solar</Text>
            <Text style={styles.sourcePercentage}>65%</Text>
          </View>
          <View style={styles.sourceItem}>
            <View style={[styles.sourceIndicator, { backgroundColor: colors.accent }]} />
            <Text style={styles.sourceName}>Wind</Text>
            <Text style={styles.sourcePercentage}>25%</Text>
          </View>
          <View style={styles.sourceItem}>
            <View style={[styles.sourceIndicator, { backgroundColor: colors.success }]} />
            <Text style={styles.sourceName}>Battery</Text>
            <Text style={styles.sourcePercentage}>10%</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  cardRow: {
    flexDirection: 'row',
    marginHorizontal: -4,
    marginBottom: 8,
  },
  progressCard: {
    alignItems: 'center',
    paddingVertical: 32,
  },
  progressValue: {
    fontSize: 32,
    fontWeight: '800',
    color: colors.text,
  },
  progressLabel: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: 4,
  },
  progressStats: {
    flexDirection: 'row',
    marginTop: 24,
    width: '100%',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
  },
  statLabel: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 4,
    textAlign: 'center',
  },
  streakCard: {
    alignItems: 'center',
  },
  streakHeader: {
    alignItems: 'center',
    marginBottom: 12,
  },
  streakNumber: {
    fontSize: 48,
    fontWeight: '800',
    color: colors.primary,
  },
  streakLabel: {
    fontSize: 16,
    color: colors.textSecondary,
    marginTop: -8,
  },
  streakDescription: {
    fontSize: 16,
    color: colors.text,
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 24,
  },
  streakProgress: {
    alignItems: 'center',
  },
  streakDots: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  streakDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.border,
    marginHorizontal: 4,
  },
  streakDotActive: {
    backgroundColor: colors.primary,
  },
  streakGoal: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  sourcesCard: {
    paddingVertical: 16,
  },
  sourceItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  sourceIndicator: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 12,
  },
  sourceName: {
    flex: 1,
    fontSize: 16,
    color: colors.text,
  },
  sourcePercentage: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
  },
});
