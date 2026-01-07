import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { useSharedValue, useAnimatedStyle, withTiming, withSpring } from 'react-native-reanimated';
import { useThemeStore } from '../store/useThemeStore';
import { lightColors, darkColors } from '../theme';

const statusSteps = [
  { key: 'confirmed', label: 'Confirmed', icon: 'checkmark-circle' },
  { key: 'packed', label: 'Packed', icon: 'cube' },
  { key: 'out_for_delivery', label: 'Out for Delivery', icon: 'car' },
  { key: 'delivered', label: 'Delivered', icon: 'checkmark-done-circle' },
];

const AnimatedView = Animated.createAnimatedComponent(View);

const OrderStep = ({ step, index, isCompleted, isCurrent, colors, connectorWidth }) => {
  const scale = useSharedValue(isCompleted ? 1 : 0.8);
  const opacity = useSharedValue(isCompleted ? 1 : 0.6);

  useEffect(() => {
    if (isCompleted) {
      scale.value = withSpring(1, { damping: 10, stiffness: 100 });
      opacity.value = withTiming(1, { duration: 300 });
    }
  }, [isCompleted]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  const connectorStyle = useAnimatedStyle(() => ({
    width: `${connectorWidth.value * 100}%`,
  }));

  return (
    <>
      <AnimatedView style={[styles.stepContainer, animatedStyle]}>
        <AnimatedView
          style={[
            styles.iconContainer,
            {
              backgroundColor: isCompleted ? colors.primary : colors.surface,
              borderColor: isCompleted ? colors.primary : colors.border,
            },
            animatedStyle,
          ]}
        >
          <Ionicons
            name={isCompleted ? step.icon : step.icon + '-outline'}
            size={20}
            color={isCompleted ? '#FFFFFF' : colors.textSecondary}
          />
        </AnimatedView>
        <Text
          style={[
            styles.label,
            {
              color: isCurrent ? colors.text : colors.textSecondary,
              fontWeight: isCurrent ? '600' : '400',
            },
          ]}
        >
          {step.label}
        </Text>
      </AnimatedView>
      {index < statusSteps.length - 1 && (
        <View style={styles.connectorWrapper}>
          <AnimatedView
            style={[
              styles.connector,
              {
                backgroundColor: isCompleted ? colors.primary : colors.border,
              },
              connectorStyle,
            ]}
          />
        </View>
      )}
    </>
  );
};

export const OrderTracker = ({ status }) => {
  const { isDark } = useThemeStore();
  const colors = isDark ? darkColors : lightColors;

  const currentStepIndex = statusSteps.findIndex((step) => step.key === status);

  return (
    <View style={styles.container}>
      {statusSteps.map((step, index) => {
        const isCompleted = index <= currentStepIndex;
        const isCurrent = index === currentStepIndex;
        const connectorWidth = useSharedValue(isCompleted ? 1 : 0);

        useEffect(() => {
          connectorWidth.value = withTiming(isCompleted ? 1 : 0, { duration: 400 });
        }, [isCompleted]);

        return (
          <OrderStep
            key={step.key}
            step={step}
            index={index}
            isCompleted={isCompleted}
            isCurrent={isCurrent}
            colors={colors}
            connectorWidth={connectorWidth}
          />
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 20,
  },
  stepContainer: {
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    marginBottom: 8,
  },
  label: {
    fontSize: 11,
    textAlign: 'center',
    letterSpacing: 0.1,
  },
  connectorWrapper: {
    flex: 1,
    height: 2,
    marginHorizontal: -20,
    marginBottom: 28,
    backgroundColor: 'transparent',
    overflow: 'hidden',
  },
  connector: {
    height: 2,
    flex: 1,
  },
});
