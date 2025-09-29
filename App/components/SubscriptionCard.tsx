
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { colors, commonStyles, buttonStyles } from '../styles/commonStyles';
import { SubscriptionPlan } from '../types';

interface SubscriptionCardProps {
  plan: SubscriptionPlan;
  onSelect: (planId: string) => void;
}

export default function SubscriptionCard({ plan, onSelect }: SubscriptionCardProps) {
  return (
    <View style={[commonStyles.card, styles.card, plan.isPopular && styles.popularCard]}>
      {plan.isPopular && (
        <View style={styles.popularBadge}>
          <Text style={styles.popularText}>Most Popular</Text>
        </View>
      )}
      
      <Text style={styles.planName}>{plan.name}</Text>
      
      <View style={styles.priceContainer}>
        <Text style={styles.price}>${plan.price}</Text>
        <Text style={styles.period}>/month</Text>
      </View>
      
      <View style={styles.featuresContainer}>
        {plan.features.map((feature, index) => (
          <View key={index} style={styles.featureRow}>
            <Text style={styles.checkmark}>✓</Text>
            <Text style={styles.feature}>{feature}</Text>
          </View>
        ))}
      </View>
      
      <TouchableOpacity
        style={[
          buttonStyles.primary,
          styles.selectButton,
          plan.isPopular && styles.popularButton
        ]}
        onPress={() => onSelect(plan.id)}
      >
        <Text style={[styles.buttonText, plan.isPopular && styles.popularButtonText]}>
          Choose {plan.name}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 16,
    position: 'relative',
  },
  popularCard: {
    borderColor: colors.primary,
    borderWidth: 2,
  },
  popularBadge: {
    position: 'absolute',
    top: -10,
    left: 20,
    backgroundColor: colors.primary,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  popularText: {
    color: colors.background,
    fontSize: 12,
    fontWeight: '600',
  },
  planName: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 8,
    textAlign: 'center',
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'center',
    marginBottom: 20,
  },
  price: {
    fontSize: 36,
    fontWeight: '800',
    color: colors.primary,
  },
  period: {
    fontSize: 16,
    color: colors.textSecondary,
    marginLeft: 4,
  },
  featuresContainer: {
    marginBottom: 24,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  checkmark: {
    color: colors.success,
    fontSize: 16,
    fontWeight: '600',
    marginRight: 12,
  },
  feature: {
    fontSize: 14,
    color: colors.text,
    flex: 1,
  },
  selectButton: {
    width: '100%',
  },
  popularButton: {
    backgroundColor: colors.primary,
  },
  buttonText: {
    color: colors.background,
    fontSize: 16,
    fontWeight: '600',
  },
  popularButtonText: {
    color: colors.background,
  },
});
