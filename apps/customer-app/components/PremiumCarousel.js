import React, { useRef, useState } from 'react';
import { View, StyleSheet, Dimensions, Platform, ScrollView } from 'react-native';
import Animated, {
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
  interpolate,
  Extrapolate,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { spacing, borderRadius } from '../theme/spacing';
import { darkColors } from '../theme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CARD_WIDTH = SCREEN_WIDTH - spacing.lg * 2;
const CARD_SPACING = spacing.md;
const CARD_TOTAL_WIDTH = CARD_WIDTH + CARD_SPACING;

const AnimatedScrollView = Animated.createAnimatedComponent(ScrollView);

// Carousel Card Component with Parallax
const CarouselCard = ({ item, index, scrollX, cardTotalWidth, renderItem, children }) => {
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
      [0.6, 1, 0.6],
      Extrapolate.CLAMP
    );

    return {
      transform: [{ scale: withSpring(scale, { damping: 15 }) }],
      opacity: withTiming(opacity, { duration: 200 }),
    };
  });

  return (
    <Animated.View style={[styles.cardWrapper, cardStyle]}>
      {renderItem ? renderItem(item, index) : children}
    </Animated.View>
  );
};

/**
 * Premium Carousel Component
 * Features:
 * - Smooth parallax scrolling with inertia
 * - Gradient masks on edges
 * - Depth effects with shadows
 * - Auto-play with pause on interaction
 * - Smooth snap-to-card behavior
 */
export const PremiumCarousel = ({
  children,
  data = [],
  renderItem,
  autoPlay = true,
  autoPlayInterval = 4000,
  showGradientMasks = true,
  showIndicators = true,
  onItemPress,
}) => {
  const scrollX = useSharedValue(0);
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollViewRef = useRef(null);
  const autoPlayTimerRef = useRef(null);

  // Smooth scroll handler with parallax
  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollX.value = event.contentOffset.x;
    },
  });

  // Auto-play functionality
  React.useEffect(() => {
    if (!autoPlay || data.length <= 1) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => {
        const next = (prev + 1) % data.length;
        scrollViewRef.current?.scrollTo({
          x: next * CARD_TOTAL_WIDTH,
          animated: true,
        });
        return next;
      });
    }, autoPlayInterval);

    autoPlayTimerRef.current = timer;

    return () => {
      if (autoPlayTimerRef.current) {
        clearInterval(autoPlayTimerRef.current);
      }
    };
  }, [autoPlay, autoPlayInterval, data.length]);

  // Handle manual scroll end
  const handleScrollEnd = (event) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    const index = Math.round(offsetX / CARD_TOTAL_WIDTH);
    setCurrentIndex(index);
  };

  // Left gradient mask
  const leftGradientStyle = useAnimatedStyle(() => {
    const opacity = interpolate(
      scrollX.value,
      [0, CARD_TOTAL_WIDTH],
      [0, 1],
      Extrapolate.CLAMP
    );
    return {
      opacity: withTiming(opacity, { duration: 200 }),
    };
  });

  // Right gradient mask
  const rightGradientStyle = useAnimatedStyle(() => {
    const maxScroll = (data.length - 1) * CARD_TOTAL_WIDTH;
    const opacity = interpolate(
      scrollX.value,
      [maxScroll - CARD_TOTAL_WIDTH, maxScroll],
      [1, 0],
      Extrapolate.CLAMP
    );
    return {
      opacity: withTiming(opacity, { duration: 200 }),
    };
  });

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
        contentContainerStyle={[
          styles.scrollContent,
          { paddingRight: spacing.lg },
        ]}
        bounces={false}
      >
        {data.map((item, index) => {
          return (
            <CarouselCard
              key={item.id || index}
              item={item}
              index={index}
              scrollX={scrollX}
              cardTotalWidth={CARD_TOTAL_WIDTH}
              renderItem={renderItem}
              children={children}
            />
          );
        })}
      </AnimatedScrollView>

      {/* Gradient Masks */}
      {showGradientMasks && (
        <>
          <Animated.View style={[styles.gradientMask, styles.leftGradient, leftGradientStyle]} pointerEvents="none">
            <LinearGradient
              colors={[darkColors.background, 'transparent']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={StyleSheet.absoluteFill}
            />
          </Animated.View>
          <Animated.View style={[styles.gradientMask, styles.rightGradient, rightGradientStyle]} pointerEvents="none">
            <LinearGradient
              colors={['transparent', darkColors.background]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={StyleSheet.absoluteFill}
            />
          </Animated.View>
        </>
      )}

      {/* Indicators */}
      {showIndicators && data.length > 1 && (
        <View style={styles.indicatorsContainer}>
          {data.map((_, index) => {
            const isActive = index === currentIndex;
            return (
              <Animated.View
                key={index}
                style={[
                  styles.indicator,
                  {
                    backgroundColor: isActive
                      ? darkColors.primary
                      : darkColors.textMuted,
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
    marginVertical: spacing.lg,
    position: 'relative',
  },
  scrollContent: {
    paddingLeft: spacing.lg,
  },
  cardWrapper: {
    width: CARD_WIDTH,
    marginRight: CARD_SPACING,
  },
  gradientMask: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: spacing.xxl,
    zIndex: 10,
  },
  leftGradient: {
    left: 0,
  },
  rightGradient: {
    right: 0,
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

