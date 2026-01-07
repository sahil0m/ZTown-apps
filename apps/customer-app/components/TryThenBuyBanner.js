import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useThemeStore } from '../store/useThemeStore';
import { lightColors, darkColors } from '../theme';
import { LinearGradient } from 'expo-linear-gradient';

export const TryThenBuyBanner = ({ enabled = true, onToggle }) => {
  const { isDark } = useThemeStore();
  const colors = isDark ? darkColors : lightColors;

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onToggle}
      style={styles.container}
    >
      <LinearGradient
        colors={[colors.primary + '20', colors.primary + '10']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={[styles.gradient, { borderColor: colors.primary }]}
      >
        <View style={styles.content}>
          <Ionicons name="shirt-outline" size={24} color={colors.primary} />
          <View style={styles.textContainer}>
            <Text style={[styles.title, { color: colors.text }]}>Try Then Buy</Text>
            <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
              Try before you purchase. Return if not satisfied!
            </Text>
          </View>
          <View
            style={[
              styles.toggle,
              {
                backgroundColor: enabled ? colors.primary : colors.border,
              },
            ]}
          >
            <View
              style={[
                styles.toggleCircle,
                {
                  transform: [{ translateX: enabled ? 20 : 0 }],
                },
              ]}
            />
          </View>
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 16,
  },
  gradient: {
    borderRadius: 12,
    borderWidth: 1,
    overflow: 'hidden',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  textContainer: {
    flex: 1,
    marginLeft: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 12,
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

