
import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { colors, commonStyles } from '../styles/commonStyles';
import BadgeCard from '../components/BadgeCard';
import ProgressRing from '../components/ProgressRing';
import { mockUserProgress } from '../data/mockData';

export default function ProgressScreen() {
  const { badges, level, xp, currentStreak, longestStreak, totalCo2Saved, totalCostSaved } = mockUserProgress;
  const xpToNextLevel = 1500;
  const levelProgress = (xp / xpToNextLevel) * 100;

  return (
    <ScrollView style={commonStyles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={commonStyles.title}>Your Progress</Text>
        <Text style={commonStyles.textSecondary}>
          Track your sustainability journey and achievements
        </Text>
      </View>

      {/* Level Progress */}
      <View style={styles.section}>
        <Text style={commonStyles.subtitle}>Current Level</Text>
        <View style={[commonStyles.card, styles.levelCard]}>
          <View style={styles.levelHeader}>
            <ProgressRing progress={levelProgress} size={100} color={colors.primary}>
              <Text style={styles.levelNumber}>{level}</Text>
            </ProgressRing>
            <View style={styles.levelInfo}>
              <Text style={styles.levelTitle}>Eco Warrior</Text>
              <Text style={styles.xpText}>{xp} / {xpToNextLevel} XP</Text>
              <Text style={styles.xpToNext}>
                {xpToNextLevel - xp} XP to next level
              </Text>
            </View>
          </View>
        </View>
      </View>

      {/* Stats Overview */}
      <View style={styles.section}>
        <Text style={commonStyles.subtitle}>Lifetime Stats</Text>
        <View style={styles.statsGrid}>
          <View style={[commonStyles.card, styles.statCard]}>
            <Text style={styles.statIcon}>🔥</Text>
            <Text style={styles.statValue}>{currentStreak}</Text>
            <Text style={styles.statLabel}>Current Streak</Text>
          </View>
          <View style={[commonStyles.card, styles.statCard]}>
            <Text style={styles.statIcon}>🏆</Text>
            <Text style={styles.statValue}>{longestStreak}</Text>
            <Text style={styles.statLabel}>Longest Streak</Text>
          </View>
          <View style={[commonStyles.card, styles.statCard]}>
            <Text style={styles.statIcon}>🌱</Text>
            <Text style={styles.statValue}>{totalCo2Saved.toFixed(0)}</Text>
            <Text style={styles.statLabel}>kg CO₂ Saved</Text>
          </View>
          <View style={[commonStyles.card, styles.statCard]}>
            <Text style={styles.statIcon}>💰</Text>
            <Text style={styles.statValue}>${totalCostSaved.toFixed(0)}</Text>
            <Text style={styles.statLabel}>Money Saved</Text>
          </View>
        </View>
      </View>

      {/* Achievements */}
      <View style={styles.section}>
        <Text style={commonStyles.subtitle}>Achievements</Text>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.badgesContainer}
        >
          {badges.map((badge) => (
            <BadgeCard key={badge.id} badge={badge} />
          ))}
        </ScrollView>
      </View>

      {/* Weekly Challenge */}
      <View style={styles.section}>
        <Text style={commonStyles.subtitle}>Weekly Challenge</Text>
        <View style={[commonStyles.card, styles.challengeCard]}>
          <View style={styles.challengeHeader}>
            <Text style={styles.challengeTitle}>Reduce Peak Hour Usage</Text>
            <Text style={styles.challengeReward}>+200 XP</Text>
          </View>
          <Text style={styles.challengeDescription}>
            Use 20% less energy during peak hours (2-6 PM) this week
          </Text>
          <View style={styles.challengeProgress}>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: '60%' }]} />
            </View>
            <Text style={styles.progressText}>3/5 days completed</Text>
          </View>
        </View>
      </View>

      {/* Monthly Goals */}
      <View style={styles.section}>
        <Text style={commonStyles.subtitle}>Monthly Goals</Text>
        <View style={commonStyles.card}>
          <View style={styles.goalItem}>
            <View style={styles.goalHeader}>
              <Text style={styles.goalTitle}>Save 100kg CO₂</Text>
              <Text style={styles.goalProgress}>78/100 kg</Text>
            </View>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: '78%' }]} />
            </View>
          </View>
          
          <View style={styles.goalItem}>
            <View style={styles.goalHeader}>
              <Text style={styles.goalTitle}>Maintain 30-day streak</Text>
              <Text style={styles.goalProgress}>12/30 days</Text>
            </View>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: '40%' }]} />
            </View>
          </View>
          
          <View style={styles.goalItem}>
            <View style={styles.goalHeader}>
              <Text style={styles.goalTitle}>Use 80% renewable energy</Text>
              <Text style={styles.goalProgress}>90%</Text>
            </View>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: '90%' }]} />
            </View>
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
  levelCard: {
    paddingVertical: 24,
  },
  levelHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  levelNumber: {
    fontSize: 32,
    fontWeight: '800',
    color: colors.text,
  },
  levelInfo: {
    marginLeft: 24,
    flex: 1,
  },
  levelTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 4,
  },
  xpText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.primary,
    marginBottom: 4,
  },
  xpToNext: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -8,
  },
  statCard: {
    width: '48%',
    marginHorizontal: '1%',
    marginBottom: 16,
    alignItems: 'center',
    paddingVertical: 20,
  },
  statIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  statValue: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  badgesContainer: {
    paddingLeft: 20,
  },
  challengeCard: {
    borderLeftWidth: 4,
    borderLeftColor: colors.warning,
  },
  challengeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  challengeTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
  },
  challengeReward: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.warning,
  },
  challengeDescription: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: 16,
    lineHeight: 20,
  },
  challengeProgress: {
    alignItems: 'center',
  },
  progressBar: {
    width: '100%',
    height: 8,
    backgroundColor: colors.border,
    borderRadius: 4,
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: 4,
  },
  progressText: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  goalItem: {
    marginBottom: 20,
  },
  goalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  goalTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: colors.text,
  },
  goalProgress: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.primary,
  },
});
