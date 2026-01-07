import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useThemeStore } from '../store/useThemeStore';
import { lightColors, darkColors } from '../theme';

export const ThemeSwitch = () => {
  const { isDark, toggleTheme } = useThemeStore();
  const colors = isDark ? darkColors : lightColors;

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={toggleTheme}
      style={[styles.container, { backgroundColor: colors.surface }]}
    >
      <View style={styles.content}>
        <Ionicons
          name={isDark ? 'moon' : 'sunny'}
          size={24}
          color={colors.primary}
        />
        <Text style={[styles.label, { color: colors.text }]}>
          {isDark ? 'Dark Mode' : 'Light Mode'}
        </Text>
      </View>
      <View
        style={[
          styles.toggle,
          {
            backgroundColor: isDark ? colors.primary : colors.border,
          },
        ]}
      >
        <View
          style={[
            styles.toggleCircle,
            {
              transform: [{ translateX: isDark ? 20 : 0 }],
            },
          ]}
        />
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderRadius: 12,
    marginVertical: 8,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 12,
  },
  toggle: {
    width: 44,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    paddingHorizontal: 2,
  },
  toggleCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
  },
});

