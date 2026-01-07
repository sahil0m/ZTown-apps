import React, { forwardRef } from 'react';
import { ScrollView, StyleSheet, Platform } from 'react-native';
import Animated, {
  useAnimatedScrollHandler,
  useSharedValue,
} from 'react-native-reanimated';

const AnimatedScrollView = Animated.createAnimatedComponent(ScrollView);

/**
 * Smooth ScrollView Component
 * Features:
 * - Momentum scrolling with physics-based easing
 * - Optimized scroll performance
 * - Smooth scroll indicators
 * - Zero scroll jank
 */
export const SmoothScrollView = forwardRef(
  (
    {
      children,
      style,
      contentContainerStyle,
      showsVerticalScrollIndicator = false,
      showsHorizontalScrollIndicator = false,
      onScroll,
      ...props
    },
    ref
  ) => {
    const scrollY = useSharedValue(0);

    const scrollHandler = useAnimatedScrollHandler({
      onScroll: (event) => {
        scrollY.value = event.contentOffset.y;
        if (onScroll) {
          onScroll(event);
        }
      },
    });

    return (
      <AnimatedScrollView
        ref={ref}
        style={style}
        contentContainerStyle={contentContainerStyle}
        showsVerticalScrollIndicator={showsVerticalScrollIndicator}
        showsHorizontalScrollIndicator={showsHorizontalScrollIndicator}
        onScroll={scrollHandler}
        scrollEventThrottle={16}
        decelerationRate="normal"
        bounces={Platform.OS === 'ios'}
        alwaysBounceVertical={Platform.OS === 'ios'}
        {...props}
      >
        {children}
      </AnimatedScrollView>
    );
  }
);

SmoothScrollView.displayName = 'SmoothScrollView';

