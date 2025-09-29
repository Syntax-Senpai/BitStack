
import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated } from 'react-native';
import { colors } from '../styles/commonStyles';
import Icon from './Icon';

interface NotificationBannerProps {
  message: string;
  type: 'info' | 'warning' | 'success' | 'error';
  onDismiss?: () => void;
  autoHide?: boolean;
  duration?: number;
}

export default function NotificationBanner({
  message,
  type,
  onDismiss,
  autoHide = true,
  duration = 5000
}: NotificationBannerProps) {
  const [visible, setVisible] = useState(true);
  const slideAnim = new Animated.Value(-100);

  useEffect(() => {
    // Slide in animation
    Animated.timing(slideAnim, {
      toValue: 0,
      duration: 300,
      useNativeDriver: true,
    }).start();

    // Auto hide
    if (autoHide) {
      const timer = setTimeout(() => {
        handleDismiss();
      }, duration);

      return () => clearTimeout(timer);
    }
  }, []);

  const handleDismiss = () => {
    Animated.timing(slideAnim, {
      toValue: -100,
      duration: 300,
      useNativeDriver: true,
    }).start(() => {
      setVisible(false);
      onDismiss?.();
    });
  };

  const getBackgroundColor = () => {
    switch (type) {
      case 'warning': return colors.warning;
      case 'success': return colors.success;
      case 'error': return colors.danger;
      default: return colors.accent;
    }
  };

  const getIcon = () => {
    switch (type) {
      case 'warning': return 'warning';
      case 'success': return 'checkmark-circle';
      case 'error': return 'alert-circle';
      default: return 'information-circle';
    }
  };

  if (!visible) return null;

  return (
    <Animated.View
      style={[
        styles.container,
        { backgroundColor: getBackgroundColor(), transform: [{ translateY: slideAnim }] }
      ]}
    >
      <Icon name={getIcon()} size={20} color={colors.background} />
      <Text style={styles.message}>{message}</Text>
      <TouchableOpacity onPress={handleDismiss} style={styles.dismissButton}>
        <Icon name="close" size={18} color={colors.background} />
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginHorizontal: 16,
    marginTop: 8,
    borderRadius: 8,
    boxShadow: '0px 2px 8px rgba(0, 0, 0, 0.1)',
    elevation: 3,
  },
  message: {
    flex: 1,
    fontSize: 14,
    color: colors.background,
    marginLeft: 12,
    fontWeight: '500',
  },
  dismissButton: {
    padding: 4,
    marginLeft: 8,
  },
});
