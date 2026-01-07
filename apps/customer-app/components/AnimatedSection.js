import React from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import Animated, {
  FadeInDown,
  FadeInUp,
} from 'react-native-reanimated';
import { spacing } from '../theme/spacing';

/**
 * Animated Section Wrapper
 * Provides smooth entrance animations for sections
 * Web-compatible: Disables animations on web to avoid Reanimated layout issues
 */
export const AnimatedSection = ({
  children,
  delay = 0,
  direction = 'down',
  style,
}) => {
  // On web, disable layout animations entirely to avoid errors
  if (Platform.OS === 'web') {
    return (
      <View style={[styles.container, style]}>
        {children}
      </View>
    );
  }

  // On native, use proper layout animations
  const entering = direction === 'down' 
    ? FadeInDown.delay(delay).duration(500)
    : FadeInUp.delay(delay).duration(500);

  return (
    <Animated.View
      entering={entering}
      style={[styles.container, style]}
    >
      {children}
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: spacing.md,
  },
});

