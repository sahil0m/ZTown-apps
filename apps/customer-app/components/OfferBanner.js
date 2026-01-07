import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import Animated, {
  FadeInDown,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withSequence,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { spacing, borderRadius, shadows, webShadows } from '../theme/spacing';
import { darkColors } from '../theme';

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

/**
 * Premium Offer Banner Component
 * Features:
 * - Gradient backgrounds
 * - Scale animation on press
 * - Premium shadows and depth
 * - Call-to-action button
 */
export const OfferBanner = ({
  title,
  subtitle,
  discount,
  color1 = '#8B5CF6',
  color2 = '#EC4899',
  icon = 'pricetag',
  onPress,
  index = 0,
}) => {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.96, { damping: 15 });
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 15 });
  };

  const handlePress = () => {
    scale.value = withSequence(
      withSpring(0.94, { damping: 10 }),
      withSpring(1, { damping: 10 })
    );
    onPress?.();
  };

  // Disable entering animation on web to avoid Reanimated layout issues
  const entering = Platform.OS === 'web' 
    ? undefined 
    : FadeInDown.delay(index * 100).duration(400);

  return (
    <AnimatedTouchable
      entering={entering}
      activeOpacity={1}
      onPress={handlePress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[styles.container, animatedStyle]}
    >
      <LinearGradient
        colors={[color1, color2]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      >
        <View style={styles.content}>
          <View style={styles.iconContainer}>
            <LinearGradient
              colors={['rgba(255,255,255,0.3)', 'rgba(255,255,255,0.1)']}
              style={styles.iconGradient}
            >
              <Ionicons name={icon} size={18} color="#FFFFFF" />
            </LinearGradient>
          </View>

          <View style={styles.textContainer}>
            {discount && (
              <View style={styles.discountBadge}>
                <Text style={styles.discountText}>{discount}</Text>
              </View>
            )}
            <Text style={styles.title}>{title}</Text>
            {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
          </View>

          <View style={styles.ctaContainer}>
            <Ionicons name="arrow-forward-circle" size={24} color="#FFFFFF" />
          </View>
        </View>
      </LinearGradient>
    </AnimatedTouchable>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    borderRadius: borderRadius.md,
    overflow: 'hidden',
    ...Platform.select({
      web: webShadows.lg,
      default: shadows.lg,
    }),
  },
  gradient: {
    padding: spacing.sm,
    minHeight: 80,
    justifyContent: 'center',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  iconContainer: {
    width: 36,
    height: 36,
    borderRadius: borderRadius.full,
    overflow: 'hidden',
  },
  iconGradient: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  textContainer: {
    flex: 1,
  },
  discountBadge: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
    marginBottom: spacing.sm,
  },
  discountText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 2,
    letterSpacing: -0.2,
    lineHeight: 20,
  },
  subtitle: {
    fontSize: 12,
    fontWeight: '400',
    color: '#FFFFFF',
    opacity: 0.9,
    lineHeight: 16,
  },
  ctaContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});

