
import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { colors, commonStyles, buttonStyles } from '../styles/commonStyles';
import { mockReports, mockEnergyData } from '../data/mockData';

export default function ReportsScreen() {
  const [selectedPeriod, setSelectedPeriod] = useState<'week' | 'month'>('week');
  
  const weeklyData = mockEnergyData.slice(0, 7);
  const totalConsumption = weeklyData.reduce((sum, data) => sum + data.consumption, 0);
  const totalCost = weeklyData.reduce((sum, data) => sum + data.cost, 0);
  const totalCo2Saved = weeklyData.reduce((sum, data) => sum + data.co2Saved, 0);
  const avgEfficiency = 87; // Mock efficiency

  const chartData = weeklyData.map((data, index) => ({
    day: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][index],
    consumption: data.consumption,
    co2Saved: data.co2Saved,
  }));

  return (
    <ScrollView style={commonStyles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={commonStyles.title}>Sustainability Reports</Text>
        <Text style={commonStyles.textSecondary}>
          Detailed insights into your energy usage and environmental impact
        </Text>
      </View>

      {/* Period Selector */}
      <View style={styles.section}>
        <View style={styles.periodSelector}>
          <TouchableOpacity
            style={[
              styles.periodButton,
              selectedPeriod === 'week' && styles.periodButtonActive
            ]}
            onPress={() => setSelectedPeriod('week')}
          >
            <Text style={[
              styles.periodButtonText,
              selectedPeriod === 'week' && styles.periodButtonTextActive
            ]}>
              Weekly
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.periodButton,
              selectedPeriod === 'month' && styles.periodButtonActive
            ]}
            onPress={() => setSelectedPeriod('month')}
          >
            <Text style={[
              styles.periodButtonText,
              selectedPeriod === 'month' && styles.periodButtonTextActive
            ]}>
              Monthly
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Summary Cards */}
      <View style={styles.section}>
        <Text style={commonStyles.subtitle}>Report Summary</Text>
        <View style={styles.summaryGrid}>
          <View style={[commonStyles.card, styles.summaryCard]}>
            <Text style={styles.summaryValue}>{totalConsumption.toFixed(1)}</Text>
            <Text style={styles.summaryLabel}>kWh Consumed</Text>
            <Text style={styles.summaryChange}>-5% vs last week</Text>
          </View>
          <View style={[commonStyles.card, styles.summaryCard]}>
            <Text style={[styles.summaryValue, { color: colors.success }]}>
              {totalCo2Saved.toFixed(1)}
            </Text>
            <Text style={styles.summaryLabel}>kg CO₂ Saved</Text>
            <Text style={[styles.summaryChange, { color: colors.success }]}>
              +12% vs last week
            </Text>
          </View>
          <View style={[commonStyles.card, styles.summaryCard]}>
            <Text style={[styles.summaryValue, { color: colors.warning }]}>
              ${totalCost.toFixed(2)}
            </Text>
            <Text style={styles.summaryLabel}>Cost Saved</Text>
            <Text style={[styles.summaryChange, { color: colors.success }]}>
              +8% vs last week
            </Text>
          </View>
          <View style={[commonStyles.card, styles.summaryCard]}>
            <Text style={[styles.summaryValue, { color: colors.accent }]}>
              {avgEfficiency}%
            </Text>
            <Text style={styles.summaryLabel}>Efficiency</Text>
            <Text style={[styles.summaryChange, { color: colors.success }]}>
              +3% vs last week
            </Text>
          </View>
        </View>
      </View>

      {/* Simple Chart Visualization */}
      <View style={styles.section}>
        <Text style={commonStyles.subtitle}>Daily Consumption</Text>
        <View style={[commonStyles.card, styles.chartCard]}>
          <View style={styles.chartContainer}>
            {chartData.map((data, index) => (
              <View key={index} style={styles.chartBar}>
                <View
                  style={[
                    styles.bar,
                    {
                      height: (data.consumption / 35) * 100, // Scale to max 100px
                      backgroundColor: colors.primary,
                    }
                  ]}
                />
                <Text style={styles.barLabel}>{data.day}</Text>
                <Text style={styles.barValue}>{data.consumption.toFixed(1)}</Text>
              </View>
            ))}
          </View>
        </View>
      </View>

      {/* Energy Sources Breakdown */}
      <View style={styles.section}>
        <Text style={commonStyles.subtitle}>Energy Sources</Text>
        <View style={[commonStyles.card, styles.sourcesCard]}>
          <View style={styles.sourceBreakdown}>
            <View style={styles.sourceItem}>
              <View style={styles.sourceRow}>
                <View style={[styles.sourceIndicator, { backgroundColor: colors.warning }]} />
                <Text style={styles.sourceName}>Solar Energy</Text>
                <Text style={styles.sourcePercentage}>65%</Text>
              </View>
              <View style={styles.sourceBar}>
                <View style={[styles.sourceBarFill, { width: '65%', backgroundColor: colors.warning }]} />
              </View>
            </View>
            
            <View style={styles.sourceItem}>
              <View style={styles.sourceRow}>
                <View style={[styles.sourceIndicator, { backgroundColor: colors.accent }]} />
                <Text style={styles.sourceName}>Wind Energy</Text>
                <Text style={styles.sourcePercentage}>25%</Text>
              </View>
              <View style={styles.sourceBar}>
                <View style={[styles.sourceBarFill, { width: '25%', backgroundColor: colors.accent }]} />
              </View>
            </View>
            
            <View style={styles.sourceItem}>
              <View style={styles.sourceRow}>
                <View style={[styles.sourceIndicator, { backgroundColor: colors.success }]} />
                <Text style={styles.sourceName}>Battery Storage</Text>
                <Text style={styles.sourcePercentage}>10%</Text>
              </View>
              <View style={styles.sourceBar}>
                <View style={[styles.sourceBarFill, { width: '10%', backgroundColor: colors.success }]} />
              </View>
            </View>
          </View>
        </View>
      </View>

      {/* Recommendations */}
      <View style={styles.section}>
        <Text style={commonStyles.subtitle}>AI Recommendations</Text>
        <View style={commonStyles.card}>
          {mockReports[0].recommendations.map((recommendation, index) => (
            <View key={index} style={styles.recommendationItem}>
              <Text style={styles.recommendationIcon}>💡</Text>
              <Text style={styles.recommendationText}>{recommendation}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Export Options */}
      <View style={styles.section}>
        <Text style={commonStyles.subtitle}>Export Report</Text>
        <View style={styles.exportButtons}>
          <TouchableOpacity style={[buttonStyles.outline, styles.exportButton]}>
            <Text style={[styles.exportButtonText, { color: colors.primary }]}>
              📄 Export PDF
            </Text>
          </TouchableOpacity>
          <TouchableOpacity style={[buttonStyles.outline, styles.exportButton]}>
            <Text style={[styles.exportButtonText, { color: colors.primary }]}>
              📊 Export Excel
            </Text>
          </TouchableOpacity>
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
  periodSelector: {
    flexDirection: 'row',
    backgroundColor: colors.backgroundAlt,
    borderRadius: 12,
    padding: 4,
  },
  periodButton: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 8,
  },
  periodButtonActive: {
    backgroundColor: colors.background,
    boxShadow: `0px 2px 4px ${colors.shadow}`,
    elevation: 2,
  },
  periodButtonText: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.textSecondary,
  },
  periodButtonTextActive: {
    color: colors.text,
    fontWeight: '600',
  },
  summaryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -8,
  },
  summaryCard: {
    width: '48%',
    marginHorizontal: '1%',
    marginBottom: 16,
    alignItems: 'center',
    paddingVertical: 20,
  },
  summaryValue: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 4,
  },
  summaryLabel: {
    fontSize: 12,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: 4,
  },
  summaryChange: {
    fontSize: 12,
    fontWeight: '500',
    color: colors.textLight,
  },
  chartCard: {
    paddingVertical: 24,
  },
  chartContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'flex-end',
    height: 120,
  },
  chartBar: {
    alignItems: 'center',
    flex: 1,
  },
  bar: {
    width: 20,
    backgroundColor: colors.primary,
    borderRadius: 4,
    marginBottom: 8,
  },
  barLabel: {
    fontSize: 12,
    color: colors.textSecondary,
    marginBottom: 4,
  },
  barValue: {
    fontSize: 10,
    color: colors.textLight,
  },
  sourcesCard: {
    paddingVertical: 20,
  },
  sourceBreakdown: {
    width: '100%',
  },
  sourceItem: {
    marginBottom: 16,
  },
  sourceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  sourceIndicator: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 12,
  },
  sourceName: {
    flex: 1,
    fontSize: 14,
    color: colors.text,
  },
  sourcePercentage: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
  },
  sourceBar: {
    height: 6,
    backgroundColor: colors.border,
    borderRadius: 3,
    marginLeft: 24,
  },
  sourceBarFill: {
    height: '100%',
    borderRadius: 3,
  },
  recommendationItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  recommendationIcon: {
    fontSize: 16,
    marginRight: 12,
    marginTop: 2,
  },
  recommendationText: {
    flex: 1,
    fontSize: 14,
    color: colors.text,
    lineHeight: 20,
  },
  exportButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  exportButton: {
    flex: 1,
  },
  exportButtonText: {
    fontSize: 14,
    fontWeight: '600',
  },
});
