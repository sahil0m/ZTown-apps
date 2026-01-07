import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { useThemeStore } from '../store/useThemeStore';
import { lightColors, darkColors } from '../theme';

export const PremiumCard = ({
  children,
  onPress,
  style,
  padding = 20,
  elevation = 'medium', // low, medium, high
}) => {
  const { isDark } = useThemeStore();
  const colors = isDark ? darkColors : lightColors;

  const elevationStyles = {
    low: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.03,
      shadowRadius: 8,
      elevation: 1,
    },
    medium: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.04,
      shadowRadius: 16,
      elevation: 2,
    },
    high: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.06,
      shadowRadius: 24,
      elevation: 4,
    },
  };

  const cardStyle = [
    styles.card,
    { backgroundColor: colors.surface, padding },
    elevationStyles[elevation],
    style,
  ];

  if (onPress) {
    return (
      <TouchableOpacity
        style={cardStyle}
        onPress={onPress}
        activeOpacity={0.95}
      >
        {children}
      </TouchableOpacity>
    );
  }

  return <View style={cardStyle}>{children}</View>;
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 22,
    marginBottom: 16,
  },
});
