import React, { useRef, useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions, Image, Platform, ScrollView } from 'react-native';
import Animated, {
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
  interpolate,
  Extrapolate,
  withSpring,
  withTiming,
  FadeInDown,
  useAnimatedRef,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { spacing, borderRadius, shadows, webShadows } from '../theme/spacing';
import { darkColors } from '../theme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CARD_WIDTH = Math.min(SCREEN_WIDTH - spacing.lg * 2, 380); // Max 380px width
const CARD_SPACING = spacing.md;
const CARD_TOTAL_WIDTH = CARD_WIDTH + CARD_SPACING;

const AnimatedScrollView = Animated.createAnimatedComponent(ScrollView);

// Hero Banner Card Component with Parallax
const HeroBannerCard = ({ banner, index, scrollX, cardTotalWidth, onBannerPress }) => {
  const inputRange = [
    (index - 1) * cardTotalWidth,
    index * cardTotalWidth,
    (index + 1) * cardTotalWidth,
  ];

  const cardStyle = useAnimatedStyle(() => {
    const scale = interpolate(
      scrollX.value,
      inputRange,
      [0.92, 1, 0.92],
      Extrapolate.CLAMP
    );

    const opacity = interpolate(
      scrollX.value,
      inputRange,
      [0.7, 1, 0.7],
      Extrapolate.CLAMP
    );

    return {
      transform: [{ scale: withSpring(scale, { damping: 15 }) }],
      opacity: withTiming(opacity, { duration: 200 }),
    };
  });

  const textStyle = useAnimatedStyle(() => {
    const translateY = interpolate(
      scrollX.value,
      inputRange,
      [20, 0, 20],
      Extrapolate.CLAMP
    );

    return {
      transform: [{ translateY: withSpring(translateY, { damping: 15 }) }],
    };
  });

  // Disable entering animation on web to avoid Reanimated layout issues
  // Card animations via useAnimatedStyle still work
  const entering = Platform.OS === 'web' 
    ? undefined 
    : FadeInDown.delay(index * 100).duration(400);

  return (
    <Animated.View
      entering={entering}
      style={[styles.cardWrapper, cardStyle]}
    >
      <TouchableOpacity
        activeOpacity={0.95}
        onPress={() => onBannerPress?.(banner)}
        style={[styles.card, { backgroundColor: banner.color || darkColors.primary }]}
      >
        <LinearGradient
          colors={[
            banner.color || darkColors.primary,
            (banner.color || darkColors.primary) + 'DD',
          ]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={StyleSheet.absoluteFill}
        />

        {banner.image && (
          <Animated.Image
            source={{ uri: banner.image }}
            style={styles.backgroundImage}
            resizeMode="cover"
          />
        )}

        <View style={styles.cardContent}>
          <Animated.View style={[styles.textContainer, textStyle]}>
            <Text style={styles.title}>{banner.title}</Text>
            {banner.subtitle && (
              <Text style={styles.subtitle}>{banner.subtitle}</Text>
            )}
            {banner.cta && (
              <Animated.View style={styles.ctaContainer}>
                <View style={styles.ctaButton}>
                  <Text style={styles.ctaText}>{banner.cta}</Text>
                  <Ionicons name="arrow-forward" size={16} color="#FFFFFF" />
                </View>
              </Animated.View>
            )}
          </Animated.View>
          {banner.icon && (
            <Animated.View style={styles.iconContainer}>
              <LinearGradient
                colors={['rgba(255,255,255,0.25)', 'rgba(255,255,255,0.1)']}
                style={styles.iconGradient}
              >
                <Ionicons name={banner.icon} size={40} color="#FFFFFF" />
              </LinearGradient>
            </Animated.View>
          )}
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
};

/**
 * Enhanced Hero Carousel with Parallax Effects
 * Features:
 * - Parallax image scrolling
 * - Smooth scale and opacity transitions
 * - Auto-play with pause on interaction
 * - Premium gradient overlays
 */
export const EnhancedHeroCarousel = ({
  banners = [],
  autoScrollInterval = 4000,
  onBannerPress,
}) => {
  const scrollX = useSharedValue(0);
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollViewRef = useRef(null);
  const autoPlayTimerRef = useRef(null);
  const isUserScrolling = useSharedValue(false);

  // Smooth scroll handler
  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollX.value = event.contentOffset.x;
    },
    onBeginDrag: () => {
      isUserScrolling.value = true;
    },
    onEndDrag: () => {
      isUserScrolling.value = false;
    },
  });

  // Auto-scroll functionality
  useEffect(() => {
    if (banners.length <= 1) return;

    const startAutoPlay = () => {
      autoPlayTimerRef.current = setInterval(() => {
        if (!isUserScrolling.value) {
          setCurrentIndex((prev) => {
            const next = (prev + 1) % banners.length;
            scrollViewRef.current?.scrollTo({
              x: next * CARD_TOTAL_WIDTH,
              animated: true,
            });
            return next;
          });
        }
      }, autoScrollInterval);
    };

    startAutoPlay();

    return () => {
      if (autoPlayTimerRef.current) {
        clearInterval(autoPlayTimerRef.current);
      }
    };
  }, [banners.length, autoScrollInterval]);

  // Handle scroll end
  const handleScrollEnd = (event) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    const index = Math.round(offsetX / CARD_TOTAL_WIDTH);
    setCurrentIndex(index);
  };

  if (banners.length === 0) return null;

  return (
    <View style={styles.container}>
      <AnimatedScrollView
        ref={scrollViewRef}
        horizontal
        pagingEnabled={false}
        showsHorizontalScrollIndicator={false}
        snapToInterval={CARD_TOTAL_WIDTH}
        decelerationRate="fast"
        snapToAlignment="start"
        onScroll={scrollHandler}
        onMomentumScrollEnd={handleScrollEnd}
        scrollEventThrottle={16}
        contentContainerStyle={styles.scrollContent}
        bounces={false}
      >
        {banners.map((banner, index) => (
          <HeroBannerCard
            key={banner.id}
            banner={banner}
            index={index}
            scrollX={scrollX}
            cardTotalWidth={CARD_TOTAL_WIDTH}
            onBannerPress={onBannerPress}
          />
        ))}
      </AnimatedScrollView>

      {/* Indicators */}
      {banners.length > 1 && (
        <View style={styles.indicatorsContainer}>
          {banners.map((_, index) => {
            const isActive = index === currentIndex;
            return (
              <Animated.View
                key={index}
                style={[
                  styles.indicator,
                  {
                    backgroundColor: isActive
                      ? '#FFFFFF'
                      : 'rgba(255,255,255,0.3)',
                    width: withSpring(isActive ? 24 : 8, { damping: 15 }),
                  },
                ]}
              />
            );
          })}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.lg,
    paddingHorizontal: 0,
  },
  scrollContent: {
    paddingLeft: spacing.lg,
    paddingRight: spacing.lg,
  },
  cardWrapper: {
    width: CARD_WIDTH,
    marginRight: CARD_SPACING,
  },
  card: {
    height: 180,
    borderRadius: 20,
    overflow: 'hidden',
  },
  backgroundImage: {
    ...StyleSheet.absoluteFillObject,
    opacity: 0.8,
  },
  cardContent: {
    flex: 1,
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.lg,
  },
  textContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: spacing.xs,
    letterSpacing: 1,
    lineHeight: 28,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
    opacity: 0.9,
    lineHeight: 18,
    marginBottom: spacing.sm,
    textAlign: 'center',
    letterSpacing: 0.5,
  },
  ctaContainer: {
    marginTop: spacing.sm,
  },
  ctaButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    backgroundColor: 'rgba(255,255,255,0.25)',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.lg,
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  ctaText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
  iconContainer: {
    width: 70,
    height: 70,
    borderRadius: borderRadius.full,
    marginLeft: spacing.lg,
  },
  iconGradient: {
    width: '100%',
    height: '100%',
    borderRadius: borderRadius.full,
    justifyContent: 'center',
    alignItems: 'center',
  },
  indicatorsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing.xs,
    marginTop: spacing.md,
  },
  indicator: {
    height: 8,
    borderRadius: borderRadius.full,
  },
});

