import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useThemeStore } from '../store/useThemeStore';
import { lightColors, darkColors } from '../theme';

export const StatsCard = ({ 
  title, 
  value, 
  subtitle, 
  icon, 
  iconColor, 
  trend, 
  onPress,
  backgroundColor 
}) => {
  const { isDark } = useThemeStore();
  const colors = isDark ? darkColors : lightColors;

  const CardComponent = onPress ? TouchableOpacity : View;

  return (
    <CardComponent
      activeOpacity={0.7}
      onPress={onPress}
      style={[
        styles.card,
        {
          backgroundColor: backgroundColor || colors.card,
          borderColor: colors.border,
        },
      ]}
    >
      <View style={styles.header}>
        <View style={[styles.iconContainer, { backgroundColor: iconColor + '15' }]}>
          <Ionicons name={icon} size={24} color={iconColor} />
        </View>
        {trend && (
          <View style={[
            styles.trendContainer,
            { backgroundColor: trend > 0 ? colors.success + '20' : colors.error + '20' }
          ]}>
            <Ionicons 
              name={trend > 0 ? 'trending-up' : 'trending-down'} 
              size={14} 
              color={trend > 0 ? colors.success : colors.error} 
            />
            <Text style={[
              styles.trendText,
              { color: trend > 0 ? colors.success : colors.error }
            ]}>
              {Math.abs(trend)}%
            </Text>
          </View>
        )}
      </View>
      <Text style={[styles.value, { color: colors.text }]}>
        {typeof value === 'number' ? `₹${value.toLocaleString()}` : value}
      </Text>
      <Text style={[styles.title, { color: colors.textSecondary }]}>
        {title}
      </Text>
      {subtitle && (
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          {subtitle}
        </Text>
      )}
    </CardComponent>
  );
};

const styles = StyleSheet.create({
  card: {
    padding: 18,
    borderRadius: 14,
    borderWidth: StyleSheet.hairlineWidth,
    minWidth: 160,
    flex: 1,
    maxWidth: '48%',
    ...(Platform.select({
      web: {
        boxShadow: '0px 1px 3px rgba(0, 0, 0, 0.08)',
      },
      default: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.08,
        shadowRadius: 3,
        elevation: 2,
      },
    })),
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  trendContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 7,
    paddingVertical: 4,
    borderRadius: 10,
    gap: 4,
  },
  trendText: {
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 0.1,
  },
  value: {
    fontSize: 26,
    fontWeight: '700',
    marginBottom: 6,
    letterSpacing: 0.3,
  },
  title: {
    fontSize: 13,
    fontWeight: '500',
    letterSpacing: 0.1,
    lineHeight: 18,
  },
  subtitle: {
    fontSize: 12,
    marginTop: 6,
    letterSpacing: 0.1,
    lineHeight: 16,
  },
});

