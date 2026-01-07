import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useThemeStore } from '../../store/useThemeStore';
import { lightColors, darkColors } from '../../theme';

export const NotificationsScreen = () => {
  const { isDark } = useThemeStore();
  const colors = isDark ? darkColors : lightColors;
  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.text, { color: colors.text }]}>Notifications Screen</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  text: { fontSize: 18, fontWeight: '600' },
});
