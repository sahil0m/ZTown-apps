import React from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { useThemeStore } from '../store/useThemeStore';
import { lightColors, darkColors } from '../theme';

export const PullToRefresh = ({ refreshing, onRefresh, children }) => {
  const { isDark } = useThemeStore();
  const colors = isDark ? darkColors : lightColors;

  // For web, we'll handle this via ScrollView's refreshControl
  // This component is mainly for visual feedback
  return (
    <View style={styles.container}>
      {refreshing && (
        <View style={[styles.refreshIndicator, { backgroundColor: colors.card }]}>
          <ActivityIndicator size="small" color={colors.primary} />
          <Text style={[styles.refreshText, { color: colors.textSecondary }]}>Refreshing...</Text>
        </View>
      )}
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  refreshIndicator: {
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 8,
  },
  refreshText: {
    fontSize: 14,
    fontWeight: '500',
  },
});

