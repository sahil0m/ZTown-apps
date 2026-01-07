import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useThemeStore } from '../store/useThemeStore';
import { lightColors, darkColors } from '../theme';
import { spacing, borderRadius } from '../theme/spacing';

export const AppHeader = ({
  title,
  onBack,
  rightComponent,
  showBack = true,
  backgroundColor,
  borderBottom = true,
}) => {
  const { isDark } = useThemeStore();
  // Force dark theme for KnotNow-style design
  const colors = isDark ? darkColors : lightColors;

  return (
    <SafeAreaView edges={['top']} style={[styles.safeArea, { backgroundColor: backgroundColor || colors.background }]}>
      <View
        style={[
          styles.header,
          {
            backgroundColor: backgroundColor || colors.background,
            borderBottomColor: borderBottom ? colors.border : 'transparent',
          }
        ]}
      >
        <View style={styles.leftSection}>
          {showBack && onBack && (
            <TouchableOpacity
              activeOpacity={0.6}
              onPress={onBack}
              style={styles.backButton}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              <Ionicons name="arrow-back" size={24} color={colors.textPrimary} />
            </TouchableOpacity>
          )}
        </View>

        <View style={styles.centerSection}>
          <Text
            style={[styles.title, { color: colors.textPrimary }]}
            numberOfLines={1}
          >
            {title}
          </Text>
        </View>

        <View style={styles.rightSection}>
          {rightComponent || <View style={{ width: 40 }} />}
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    zIndex: 1000,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    minHeight: 56,
    borderBottomWidth: StyleSheet.hairlineWidth,
    ...Platform.select({
      web: {
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
      },
      default: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 2,
      },
    }),
  },
  leftSection: {
    width: 40,
    alignItems: 'flex-start',
  },
  centerSection: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: spacing.md,
  },
  rightSection: {
    width: 40,
    alignItems: 'flex-end',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: borderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: -0.3,
    lineHeight: 24,
    textAlign: 'center',
  },
});

