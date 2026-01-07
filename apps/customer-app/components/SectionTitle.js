import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useThemeStore } from '../store/useThemeStore';
import { lightColors, darkColors, premiumIcons } from '../theme';
import { cardTypography, getPlatformShadow } from '../theme/layout';
import { spacing, borderRadius } from '../theme/spacing';

export const SectionTitle = ({ 
  title, 
  subtitle, 
  icon, 
  rightAction, 
  rightActionLabel = 'See All',
  onRightActionPress,
  style,
  premium = false
}) => {
  const { isDark } = useThemeStore();
  const colors = isDark ? darkColors : lightColors;

  return (
    <View style={[styles.container, style]}>
      <View style={styles.leftSection}>
        {icon && (
          <View style={styles.iconWrapper}>
            <LinearGradient
              colors={premium ? [colors.secondary, colors.accent] : [colors.primary + '20', colors.primary + '10']}
              style={styles.iconContainer}
            >
              <Ionicons 
                name={premiumIcons[icon] || icon} 
                size={20} 
                color={premium ? colors.background : colors.primary} 
              />
            </LinearGradient>
          </View>
        )}
        <View style={styles.textContainer}>
          <Text style={[styles.title, cardTypography.sectionTitle, { color: colors.text }]}>
            {title}
          </Text>
          {subtitle && (
            <Text style={[styles.subtitle, cardTypography.sectionSubtitle, { color: colors.textSecondary }]}>
              {subtitle}
            </Text>
          )}
        </View>
      </View>
      {rightAction && onRightActionPress && (
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={onRightActionPress}
          style={[styles.rightAction, { backgroundColor: colors.surface }]}
        >
          <Text style={[styles.rightActionText, cardTypography.brandName, { color: colors.primary }]}>
            {rightActionLabel}
          </Text>
          <Ionicons name="chevron-forward" size={16} color={colors.primary} />
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: spacing.lg,
    paddingHorizontal: 0,
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    flex: 1,
    gap: spacing.md,
  },
  iconWrapper: {
    marginTop: spacing.tiny,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: borderRadius.lg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textContainer: {
    flex: 1,
    paddingTop: spacing.tiny,
  },
  title: {
    marginBottom: spacing.xs,
  },
  subtitle: {
    opacity: 0.7,
  },
  rightAction: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.full,
    marginTop: spacing.xs,
    ...getPlatformShadow('card'),
  },
  rightActionText: {
    // Typography handled by component
  },
});

