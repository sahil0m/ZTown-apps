import React from 'react';
import { View, Text, TouchableOpacity, Image, Platform, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useThemeStore } from '../store/useThemeStore';
import { lightColors, darkColors } from '../theme';
import { cardDimensions, cardTypography, animationPresets, getPlatformShadow } from '../theme/layout';
import { spacing } from '../theme/spacing';
import { categories } from '../data/mockData';

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

const createStyles = (colors) =>
  StyleSheet.create({
    container: {
      marginBottom: spacing.md,
    },
    row: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: spacing.md,
      paddingHorizontal: 0,
    },
    categoryCard: {
      width: cardDimensions.category.width,
      alignItems: 'center',
    },
    imageContainer: {
      width: cardDimensions.category.width,
      height: cardDimensions.category.height,
      borderRadius: cardDimensions.category.borderRadius,
      overflow: 'hidden',
      position: 'relative',
      marginBottom: spacing.sm,
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border,
      ...getPlatformShadow('card'),
      ...Platform.select({
        web: {
          boxShadow:
            colors === darkColors
              ? '0px 10px 26px rgba(0, 0, 0, 0.5)'
              : '0px 12px 24px rgba(17, 24, 39, 0.08)',
        },
      }),
    },
    categoryImage: {
      width: '100%',
      height: '100%',
    },
    imageOverlay: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      height: '60%',
    },
    categoryName: {
      textAlign: 'center',
      marginTop: spacing.xs,
      paddingHorizontal: spacing.xs,
      color: colors.text,
    },
  });

export const CategoryGrid = ({ onCategoryPress, categories: customCategories }) => {
  const { isDark } = useThemeStore();
  const colors = isDark ? darkColors : lightColors;
  const categoriesToShow = customCategories || categories;
  const styles = React.useMemo(() => createStyles(colors), [colors]);

  return (
    <View style={styles.container}>
      {/* First Row - 4 categories */}
      <View style={styles.row}>
        {categoriesToShow.slice(0, 4).map((category, index) => (
          <AnimatedTouchable
            key={category.id}
            entering={Platform.OS === 'web' ? undefined : FadeInDown.delay(index * animationPresets.cardEntrance.delay).duration(animationPresets.cardEntrance.duration)}
            activeOpacity={0.9}
            onPress={() => onCategoryPress?.(category)}
            style={styles.categoryCard}
          >
            <View style={styles.imageContainer}>
              <Image
                source={{ uri: category.image }}
                style={styles.categoryImage}
                resizeMode="cover"
              />
              <LinearGradient
                colors={['transparent', 'rgba(0,0,0,0.7)']}
                style={styles.imageOverlay}
              />
            </View>
            <Text style={[styles.categoryName, cardTypography.categoryTitle]} numberOfLines={2}>
              {category.name}
            </Text>
          </AnimatedTouchable>
        ))}
      </View>

      {/* Second Row - 4 categories */}
      <View style={styles.row}>
        {categoriesToShow.slice(4, 8).map((category, index) => (
          <AnimatedTouchable
            key={category.id}
            entering={Platform.OS === 'web' ? undefined : FadeInDown.delay((index + 4) * animationPresets.cardEntrance.delay).duration(animationPresets.cardEntrance.duration)}
            activeOpacity={0.9}
            onPress={() => onCategoryPress?.(category)}
            style={styles.categoryCard}
          >
            <View style={styles.imageContainer}>
              <Image
                source={{ uri: category.image }}
                style={styles.categoryImage}
                resizeMode="cover"
              />
              <LinearGradient
                colors={['transparent', 'rgba(0,0,0,0.7)']}
                style={styles.imageOverlay}
              />
            </View>
            <Text style={[styles.categoryName, cardTypography.categoryTitle]} numberOfLines={2}>
              {category.name}
            </Text>
          </AnimatedTouchable>
        ))}
      </View>
    </View>
  );
};

