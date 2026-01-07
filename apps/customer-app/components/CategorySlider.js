import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useThemeStore } from '../store/useThemeStore';
import { lightColors, darkColors } from '../theme';
import { spacing, borderRadius } from '../theme/spacing';

export const CategorySlider = ({ categories, selectedCategory, onSelect }) => {
  const { isDark } = useThemeStore();
  const colors = isDark ? darkColors : lightColors;

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
      decelerationRate="fast"
      snapToInterval={120}
      snapToAlignment="start"
    >
      {categories.map((category) => {
        const isSelected = selectedCategory === category.id;
        return (
          <TouchableOpacity
            key={category.id}
            onPress={() => onSelect(category.id)}
            style={[
              styles.categoryChip,
              {
                backgroundColor: isSelected
                  ? category.color + '15'
                  : colors.surface,
                borderColor: isSelected
                  ? category.color
                  : colors.border,
                borderWidth: isSelected ? 1.5 : StyleSheet.hairlineWidth,
              },
            ]}
          >
            <View style={[styles.iconContainer, { backgroundColor: category.color + '20' }]}>
              <Ionicons name={category.icon} size={18} color={category.color} />
            </View>
            <Text
              style={[
                styles.label,
                {
                  color: isSelected
                    ? category.color
                    : colors.text,
                  fontWeight: isSelected ? '700' : '600',
                },
              ]}
              numberOfLines={1}
            >
              {category.name}
            </Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    gap: spacing.sm,
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.full,
    marginRight: spacing.sm,
    borderWidth: StyleSheet.hairlineWidth,
    gap: spacing.xs,
    minHeight: 36,
    minWidth: 90,
  },
  iconContainer: {
    width: 22,
    height: 22,
    borderRadius: borderRadius.full,
    justifyContent: 'center',
    alignItems: 'center',
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.1,
    flex: 1,
  },
});

