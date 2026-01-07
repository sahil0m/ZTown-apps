import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useThemeStore } from '../store/useThemeStore';
import { darkColors } from '../theme';
import { spacing, borderRadius, shadows, webShadows } from '../theme/spacing';

export const SeeAllCategoriesButton = ({ onPress }) => {
  const { isDark } = useThemeStore();
  const colors = isDark ? darkColors : lightColors;

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      style={[styles.container, { backgroundColor: colors.surface }]}
    >
      <LinearGradient
        colors={[colors.primary + '15', colors.primary + '25']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      >
        <View style={styles.iconContainer}>
          <Ionicons name="grid" size={24} color={colors.primary} />
          <Ionicons name="grid" size={20} color={colors.primary} style={styles.overlayIcon} />
          <Ionicons name="grid" size={16} color={colors.primary} style={styles.overlayIcon2} />
        </View>
        <Text style={[styles.text, { color: colors.text }]}>See all Categories</Text>
        <Ionicons name="chevron-forward" size={20} color={colors.primary} />
      </LinearGradient>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    marginTop: spacing.lg,
    ...Platform.select({
      web: {
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
      },
      default: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 12,
        elevation: 6,
      },
    }),
  },
  gradient: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
    gap: spacing.md,
  },
  iconContainer: {
    position: 'relative',
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  overlayIcon: {
    position: 'absolute',
    top: 2,
    left: 2,
    opacity: 0.6,
  },
  overlayIcon2: {
    position: 'absolute',
    top: 4,
    left: 4,
    opacity: 0.3,
  },
  text: {
    flex: 1,
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
});