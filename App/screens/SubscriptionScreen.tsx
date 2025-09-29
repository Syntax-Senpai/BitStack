
import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { colors, commonStyles } from '../styles/commonStyles';
import SubscriptionCard from '../components/SubscriptionCard';
import { subscriptionPlans } from '../data/mockData';

export default function SubscriptionScreen() {
  const [currentPlan, setCurrentPlan] = useState('plus'); // Mock current plan

  const handleSelectPlan = (planId: string) => {
    console.log('Selected plan:', planId);
    Alert.alert(
      'Upgrade Plan',
      `Would you like to upgrade to the ${subscriptionPlans.find(p => p.id === planId)?.name} plan?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Upgrade', 
          onPress: () => {
            Alert.alert('Success', 'Plan upgraded successfully! 🎉');
            setCurrentPlan(planId);
          }
        }
      ]
    );
  };

  const currentPlanData = subscriptionPlans.find(p => p.id === currentPlan);

  return (
    <ScrollView style={commonStyles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={commonStyles.title}>Subscription Plans</Text>
        <Text style={commonStyles.textSecondary}>
          Choose the perfect plan for your sustainability journey
        </Text>
      </View>

      {/* Current Plan Status */}
      <View style={styles.section}>
        <View style={[commonStyles.card, styles.currentPlanCard]}>
          <View style={styles.currentPlanHeader}>
            <Text style={styles.currentPlanTitle}>Current Plan</Text>
            <View style={styles.currentPlanBadge}>
              <Text style={styles.currentPlanBadgeText}>Active</Text>
            </View>
          </View>
          <Text style={styles.currentPlanName}>{currentPlanData?.name}</Text>
          <Text style={styles.currentPlanPrice}>
            ${currentPlanData?.price}/month
          </Text>
          <Text style={styles.currentPlanDescription}>
            Next billing date: February 15, 2024
          </Text>
        </View>
      </View>

      {/* Feature Comparison */}
      <View style={styles.section}>
        <Text style={commonStyles.subtitle}>Compare Plans</Text>
        <View style={[commonStyles.card, styles.comparisonCard]}>
          <View style={styles.comparisonHeader}>
            <Text style={styles.comparisonTitle}>Features</Text>
            <View style={styles.planHeaders}>
              <Text style={styles.planHeader}>Plus</Text>
              <Text style={styles.planHeader}>Premiere</Text>
              <Text style={styles.planHeader}>Enterprise</Text>
            </View>
          </View>
          
          {[
            { feature: 'Energy Sources', plus: '3', premiere: 'Unlimited', enterprise: 'Unlimited' },
            { feature: 'Reports', plus: 'Weekly', premiere: 'Daily', enterprise: 'Daily' },
            { feature: 'Anomaly Alerts', plus: '❌', premiere: '✅', enterprise: '✅' },
            { feature: 'ESG Reports', plus: '❌', premiere: '❌', enterprise: '✅' },
            { feature: 'API Access', plus: '❌', premiere: '❌', enterprise: '✅' },
            { feature: 'Support', plus: 'Email', premiere: 'Priority', enterprise: 'Dedicated' },
          ].map((row, index) => (
            <View key={index} style={styles.comparisonRow}>
              <Text style={styles.featureName}>{row.feature}</Text>
              <View style={styles.featureValues}>
                <Text style={styles.featureValue}>{row.plus}</Text>
                <Text style={styles.featureValue}>{row.premiere}</Text>
                <Text style={styles.featureValue}>{row.enterprise}</Text>
              </View>
            </View>
          ))}
        </View>
      </View>

      {/* Subscription Plans */}
      <View style={styles.section}>
        <Text style={commonStyles.subtitle}>Available Plans</Text>
        {subscriptionPlans.map((plan) => (
          <SubscriptionCard
            key={plan.id}
            plan={plan}
            onSelect={handleSelectPlan}
          />
        ))}
      </View>

      {/* Benefits Section */}
      <View style={styles.section}>
        <Text style={commonStyles.subtitle}>Why Upgrade?</Text>
        <View style={commonStyles.card}>
          <View style={styles.benefitItem}>
            <Text style={styles.benefitIcon}>📊</Text>
            <View style={styles.benefitContent}>
              <Text style={styles.benefitTitle}>Advanced Analytics</Text>
              <Text style={styles.benefitDescription}>
                Get detailed insights with daily reports and trend analysis
              </Text>
            </View>
          </View>
          
          <View style={styles.benefitItem}>
            <Text style={styles.benefitIcon}>🚨</Text>
            <View style={styles.benefitContent}>
              <Text style={styles.benefitTitle}>Smart Alerts</Text>
              <Text style={styles.benefitDescription}>
                Receive instant notifications for energy anomalies and optimization opportunities
              </Text>
            </View>
          </View>
          
          <View style={styles.benefitItem}>
            <Text style={styles.benefitIcon}>🏢</Text>
            <View style={styles.benefitContent}>
              <Text style={styles.benefitTitle}>Enterprise Ready</Text>
              <Text style={styles.benefitDescription}>
                BRSR compliance reports and Scope 1-3 emissions tracking for businesses
              </Text>
            </View>
          </View>
          
          <View style={styles.benefitItem}>
            <Text style={styles.benefitIcon}>🔗</Text>
            <View style={styles.benefitContent}>
              <Text style={styles.benefitTitle}>API Integration</Text>
              <Text style={styles.benefitDescription}>
                Connect with your existing systems and automate data collection
              </Text>
            </View>
          </View>
        </View>
      </View>

      {/* FAQ Section */}
      <View style={styles.section}>
        <Text style={commonStyles.subtitle}>Frequently Asked Questions</Text>
        <View style={commonStyles.card}>
          <View style={styles.faqItem}>
            <Text style={styles.faqQuestion}>Can I change my plan anytime?</Text>
            <Text style={styles.faqAnswer}>
              Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately.
            </Text>
          </View>
          
          <View style={styles.faqItem}>
            <Text style={styles.faqQuestion}>What payment methods do you accept?</Text>
            <Text style={styles.faqAnswer}>
              We accept all major credit cards, PayPal, and bank transfers for Enterprise plans.
            </Text>
          </View>
          
          <View style={styles.faqItem}>
            <Text style={styles.faqQuestion}>Is there a free trial?</Text>
            <Text style={styles.faqAnswer}>
              Yes! All plans come with a 14-day free trial. No credit card required to start.
            </Text>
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
  currentPlanCard: {
    borderLeftWidth: 4,
    borderLeftColor: colors.primary,
  },
  currentPlanHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  currentPlanTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.textSecondary,
  },
  currentPlanBadge: {
    backgroundColor: colors.success,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  currentPlanBadgeText: {
    color: colors.background,
    fontSize: 12,
    fontWeight: '600',
  },
  currentPlanName: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 4,
  },
  currentPlanPrice: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.primary,
    marginBottom: 8,
  },
  currentPlanDescription: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  comparisonCard: {
    paddingVertical: 20,
  },
  comparisonHeader: {
    flexDirection: 'row',
    marginBottom: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  comparisonTitle: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
  },
  planHeaders: {
    flexDirection: 'row',
    flex: 2,
  },
  planHeader: {
    flex: 1,
    fontSize: 12,
    fontWeight: '600',
    color: colors.primary,
    textAlign: 'center',
  },
  comparisonRow: {
    flexDirection: 'row',
    marginBottom: 12,
    alignItems: 'center',
  },
  featureName: {
    flex: 1,
    fontSize: 14,
    color: colors.text,
  },
  featureValues: {
    flexDirection: 'row',
    flex: 2,
  },
  featureValue: {
    flex: 1,
    fontSize: 12,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  benefitItem: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  benefitIcon: {
    fontSize: 24,
    marginRight: 16,
  },
  benefitContent: {
    flex: 1,
  },
  benefitTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 4,
  },
  benefitDescription: {
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 20,
  },
  faqItem: {
    marginBottom: 16,
  },
  faqQuestion: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 8,
  },
  faqAnswer: {
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 20,
  },
});
