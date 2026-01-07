import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { useThemeStore } from '../store/useThemeStore';
import { darkColors } from '../theme';
import { spacing, borderRadius, shadows, webShadows } from '../theme/spacing';

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

const offerGradients = [
  ['#8B5CF6', '#EC4899'], // Violet to Pink
  ['#6366F1', '#8B5CF6'], // Indigo to Violet
  ['#EC4899', '#F472B6'], // Pink to Light Pink
  ['#3B82F6', '#6366F1'], // Blue to Indigo
];

export const OffersCard = ({ offer, index, onPress }) => {
  const { isDark } = useThemeStore();
  const colors = isDark ? darkColors : lightColors;
  const gradient = offerGradients[index % offerGradients.length];

  return (
    <AnimatedTouchable
      entering={Platform.OS === 'web' ? undefined : FadeInDown.delay(index * 50).duration(300)}
      activeOpacity={0.9}
      onPress={onPress}
      style={styles.card}
    >
      <LinearGradient
        colors={gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      >
        <View style={styles.content}>
          <View style={styles.iconContainer}>
            <Ionicons name="pricetag" size={24} color="#FFFFFF" />
          </View>
          <View style={styles.textContainer}>
            <Text style={styles.title}>{offer.title}</Text>
            <Text style={styles.subtitle}>{offer.subtitle}</Text>
            {offer.cta && (
              <View style={styles.ctaContainer}>
                <Text style={styles.ctaText}>{offer.cta}</Text>
                <Ionicons name="arrow-forward" size={14} color="#FFFFFF" />
              </View>
            )}
          </View>
        </View>
      </LinearGradient>
    </AnimatedTouchable>
  );
};

const styles = StyleSheet.create({
  card: {
    width: 320,
    height: 140,
    borderRadius: borderRadius.xl,
    marginRight: spacing.md,
    overflow: 'hidden',
    ...Platform.select({
      web: webShadows.lg,
      default: shadows.lg,
    }),
  },
  gradient: {
    flex: 1,
    padding: spacing.lg,
    justifyContent: 'center',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: borderRadius.md,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: spacing.xs,
    letterSpacing: -0.3,
    lineHeight: 26,
    textShadow: '0 2px 8px rgba(0,0,0,0.2)',
  },
  subtitle: {
    fontSize: 13,
    fontWeight: '400',
    color: '#FFFFFF',
    opacity: 0.95,
    lineHeight: 18,
    marginBottom: spacing.sm,
    textShadow: '0 1px 4px rgba(0,0,0,0.15)',
  },
  ctaContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    alignSelf: 'flex-start',
    marginTop: spacing.xs,
  },
  ctaText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#FFFFFF',
    letterSpacing: 0.2,
  },
});

