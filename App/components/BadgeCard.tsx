
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, commonStyles } from '../styles/commonStyles';
import { Badge } from '../types';
import ProgressRing from './ProgressRing';

interface BadgeCardProps {
  badge: Badge;
}

export default function BadgeCard({ badge }: BadgeCardProps) {
  const isUnlocked = !!badge.unlockedAt;
  const hasProgress = badge.progress !== undefined && badge.target !== undefined;
  const progressPercentage = hasProgress ? (badge.progress! / badge.target!) * 100 : 0;

  return (
    <View style={[commonStyles.card, styles.card, !isUnlocked && styles.lockedCard]}>
      <View style={styles.iconContainer}>
        {hasProgress && !isUnlocked ? (
          <ProgressRing 
            progress={progressPercentage} 
            size={60} 
            strokeWidth={4}
            color={colors.primary}
          >
            <Text style={styles.icon}>{badge.icon}</Text>
          </ProgressRing>
        ) : (
          <Text style={[styles.icon, !isUnlocked && styles.lockedIcon]}>
            {badge.icon}
          </Text>
        )}
      </View>
      
      <Text style={[styles.name, !isUnlocked && styles.lockedText]}>
        {badge.name}
      </Text>
      
      <Text style={[styles.description, !isUnlocked && styles.lockedText]}>
        {badge.description}
      </Text>
      
      {hasProgress && !isUnlocked && (
        <Text style={styles.progress}>
          {badge.progress}/{badge.target}
        </Text>
      )}
      
      {isUnlocked && (
        <View style={styles.unlockedBadge}>
          <Text style={styles.unlockedText}>Unlocked!</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: 'center',
    minHeight: 160,
    width: 140,
    marginRight: 12,
  },
  lockedCard: {
    opacity: 0.6,
  },
  iconContainer: {
    marginBottom: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    fontSize: 32,
  },
  lockedIcon: {
    opacity: 0.5,
  },
  name: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
    textAlign: 'center',
    marginBottom: 4,
  },
  description: {
    fontSize: 12,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: 8,
  },
  lockedText: {
    color: colors.textLight,
  },
  progress: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.primary,
  },
  unlockedBadge: {
    backgroundColor: colors.success,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  unlockedText: {
    color: colors.background,
    fontSize: 10,
    fontWeight: '600',
  },
});
