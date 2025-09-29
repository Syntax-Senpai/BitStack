
import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { colors } from '../styles/commonStyles';
import Icon from './Icon';

interface TabItem {
  key: string;
  title: string;
  icon: keyof typeof import('@expo/vector-icons').Ionicons.glyphMap;
}

interface BottomTabBarProps {
  activeTab: string;
  onTabPress: (tab: string) => void;
}

const tabs: TabItem[] = [
  { key: 'dashboard', title: 'Dashboard', icon: 'home' },
  { key: 'progress', title: 'Progress', icon: 'trophy' },
  { key: 'reports', title: 'Reports', icon: 'bar-chart' },
  { key: 'ai', title: 'AI Chat', icon: 'chatbubble' },
  { key: 'subscription', title: 'Plans', icon: 'card' },
];

export default function BottomTabBar({ activeTab, onTabPress }: BottomTabBarProps) {
  return (
    <View style={styles.container}>
      {tabs.map((tab) => (
        <TouchableOpacity
          key={tab.key}
          style={styles.tab}
          onPress={() => onTabPress(tab.key)}
        >
          <Icon
            name={tab.icon}
            size={24}
            color={activeTab === tab.key ? colors.primary : colors.text}
          />
          <Text style={[
            styles.tabText,
            { color: activeTab === tab.key ? colors.primary : colors.text }
          ]}>
            {tab.title}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: colors.background,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingBottom: 20,
    paddingTop: 8,
    paddingHorizontal: 8,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 8,
  },
  tabText: {
    fontSize: 10,
    fontWeight: '500',
    marginTop: 4,
  },
});
